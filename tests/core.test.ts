import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { archiveToCsv, archiveToHtml, archiveToJson, toRecord } from '../src/core/archive';
import { BAD_DAY, BAD_NUMBER, badAccounts, defaultFilter, defaultOptions, IRREVERSIBLE, isBadDay, leftOut, makeDecider, makeMatcher, misread, parseAccounts, possibleActions, unused, type ItemFilter } from '../src/core/filters';
import { CATEGORIES, type Category, type Item } from '../src/core/types';
import { uid } from '../src/core/util';
import { en } from '../src/i18n/en';
import { currentLang, t } from '../src/i18n';
import { fr } from '../src/i18n/fr';
import { activeFilterCount, settings } from '../src/ui/state';
import { badAccountsText, clock, errorText, logText } from '../src/ui/format';
import { item } from './helpers';

const match = (f: Partial<ItemFilter>, i: Item, chosen: Category[] = [i.category]) => makeMatcher({ ...defaultFilter(), ...f }, chosen)(i);

describe('filters', () => {
  it('lets everything through by default, except messages of the others', () => {
    for (const category of CATEGORIES) expect(match({}, item(1, { category }))).toBe(true);
    const theirs = item(1, { category: 'messages', mine: false });
    expect(match({}, theirs)).toBe(false);
    expect(match({ whose: 'all' }, theirs)).toBe(true);
  });

  it('finds one of several words, without case or accents, in the text, the title or the account', () => {
    const i = item(1, { text: 'Recette de CRÊPES #cuisine', title: '' });
    expect(match({ content: 'crepes' }, i)).toBe(true);
    expect(match({ content: 'voyage, Cuisine' }, i)).toBe(true);
    expect(match({ content: 'voyage' }, i)).toBe(false);
    expect(match({ content: 'léa' }, i)).toBe(true);
    expect(match({ content: ' , ' }, i)).toBe(true);
    // My own name is on all my posts: it says nothing about them.
    for (const category of ['posts', 'drafts', 'messages'] as const) expect(match({ content: 'léa' }, item(1, { category })), category).toBe(false);
  });

  it('reads accounts however they are written', () => {
    expect(parseAccounts('@Lea, https://www.tiktok.com/@Tom?x=1  max;LEA')).toEqual(['lea', 'tom', 'max']);
    for (const bob of ['tiktok.com/@bob', 'www.tiktok.com/@bob/', 'https://m.tiktok.com/@bob?lang=fr', '@bob/video/12', 'https://www.tiktok.com/@bob/video/7300000000000000000']) {
      expect(parseAccounts(bob), bob).toEqual(['bob']);
    }
    expect(badAccounts('@a.b_1, tom.tiktok bob')).toEqual([]);
    expect(badAccounts(' , ')).toEqual([]);
  });

  it('says which accounts it cannot make out, and touches nothing meanwhile', () => {
    const none = ['@bob@lea', 'https://www.tiktok.com/@bobhttps://www.tiktok.com/@lea', '@bob/video/12@lea', 'tiktok.com/@bob?x=1@lea', 'Léa', '@', 'https://vm.tiktok.com/ZMabc/', 'vt.tiktok.com/ZSabc', 'https://www.tiktok.com/t/ZT8abc/', 'tiktok.com', 'https://www.tiktok.com/', 'https://example.com/@bob', 'bob.'];
    expect(badAccounts(none.join(' '))).toEqual(none);
    expect(parseAccounts(none.join(' '))).toEqual([]);
    for (const typed of none) for (const field of ['keepAccounts', 'onlyAccounts']) expect(match({ [field]: typed }, item(1)), `${field} ${typed}`).toBe(false);
    // Lists without an author have nothing to do with it.
    expect(match({ keepAccounts: 'Léa' }, item(1, { category: 'posts' }))).toBe(true);
  });

  it('never touches the accounts to keep, nor what may be theirs', () => {
    const i = item(1);
    expect(match({ keepAccounts: '@LEA' }, i)).toBe(false);
    expect(match({ keepAccounts: 'tom' }, i)).toBe(true);
    expect(match({ onlyAccounts: 'tom' }, i)).toBe(false);
    expect(match({ onlyAccounts: 'lea' }, i)).toBe(true);
    const unknown = item(1, { author: null });
    expect(match({ keepAccounts: 'tom' }, unknown)).toBe(false);
    expect(match({ onlyAccounts: 'tom' }, unknown)).toBe(false);
  });

  it('compares days in local time, and leaves undated items alone', () => {
    const at = (h: number, m: number) => new Date(2026, 5, 10, h, m).getTime();
    const day = { afterDate: '2026-06-10', beforeDate: '2026-06-10' };
    expect(match(day, item(1, { createdAt: at(0, 0) }))).toBe(true);
    expect(match(day, item(1, { createdAt: at(23, 59) }))).toBe(true);
    expect(match(day, item(1, { createdAt: new Date(2026, 5, 11, 0, 0).getTime() }))).toBe(false);
    expect(match(day, item(1, { createdAt: new Date(2026, 5, 9, 23, 59).getTime() }))).toBe(false);
    expect(match(day, item(1, { createdAt: 0 }))).toBe(false);
  });

  it('lets nothing through a day it cannot read', () => {
    // A year typed with two digits comes as 0024, and what the browser cannot read as nothing at all.
    for (const day of ['999999-01-01', '20260-13', 'x', '0024-06-10', '0202-06-10', BAD_DAY]) {
      expect(isBadDay(day), day).toBe(true);
      for (const field of ['afterDate', 'beforeDate']) {
        expect(match({ [field]: day }, item(1)), `${field} ${day}`).toBe(false);
        expect(misread({ ...defaultFilter(), [field]: day }, ['likes'])).toEqual({ accounts: [], day: true, number: false });
        // Lists without a date have nothing to do with it.
        expect(misread({ ...defaultFilter(), [field]: day }, ['sounds']).day).toBe(false);
      }
    }
    expect([isBadDay(null), isBadDay('2026-06-10')]).toEqual([false, false]);
    // Far away, but a day all the same.
    expect(match({ beforeDate: '20260-01-01' }, item(1))).toBe(true);
    expect(match({ afterDate: '20260-01-01' }, item(1))).toBe(false);
  });

  it('ignores a filter that means nothing for any of the lists chosen', () => {
    const f = { afterDate: '2030-01-01', format: 'photo' as const, notMutual: true };
    expect(match(f, item(1, { category: 'sounds', createdAt: 0 }))).toBe(true);
    expect(match({ notMutual: true }, item(1))).toBe(true);
    expect(activeFilterCount({ ...defaultFilter(), ...f }, ['sounds'])).toBe(0);
    expect(activeFilterCount({ ...defaultFilter(), ...f }, ['reposts', 'following'])).toBe(3);
  });

  it('never empties a list that a filter in use can tell nothing about', () => {
    const out = (f: Partial<ItemFilter>, chosen: Category[]) => leftOut({ ...defaultFilter(), ...f }, chosen);
    expect(out({ beforeDate: '2020-01-01' }, ['reposts', 'sounds', 'following', 'comments'])).toEqual(['sounds', 'following']);
    expect(out({ onlyAccounts: '@x' }, ['reposts', 'posts', 'messages'])).toEqual(['posts', 'messages']);
    expect(out({ format: 'photo' }, ['likes', 'comments'])).toEqual(['comments']);
    // Protecting accounts, or sorting people, takes nothing away from the other lists.
    expect(out({ keepAccounts: '@x', notMutual: true, content: 'a', keepNewest: 3 }, ['reposts', 'posts', 'following'])).toEqual([]);
    expect(out({ beforeDate: '2020-01-01' }, ['sounds', 'following'])).toEqual([]);
    const person = item(1, { category: 'following', kind: 'person', createdAt: 0 });
    expect(match({ beforeDate: '2020-01-01' }, person, ['reposts', 'following'])).toBe(false);
    expect(match({ beforeDate: '2020-01-01' }, person, ['following'])).toBe(true);
    expect(match({ onlyAccounts: '@x' }, item(1, { category: 'posts' }), ['reposts', 'posts'])).toBe(false);
  });

  it('leaves out the conversation with an account never to be touched', () => {
    const talk = (username?: string | null) => ({ id: 'messages:1', category: 'messages' as const, name: 'Léa', username });
    const out = (keepAccounts: string, username?: string | null, chosen: Category[] = ['messages', 'reposts']) =>
      leftOut({ ...defaultFilter(), keepAccounts }, chosen, talk(username));
    expect(out('@LEA', 'Lea')).toEqual(['messages']);
    expect(out('tom, https://www.tiktok.com/@lea', 'lea', ['messages'])).toEqual(['messages']);
    expect(out('tom', 'lea')).toEqual([]);
    // Nobody knows who it is: it may be them. A group is with nobody in particular.
    expect(out('tom', null)).toEqual(['messages']);
    expect(out('tom', undefined)).toEqual([]);
    expect(out(' , ', null)).toEqual([]);
    const mine = item(1, { category: 'messages', author: null });
    for (const [username, action] of [['lea', null], ['tom', 'recall']] as const) {
      expect(makeDecider({ ...defaultFilter(), keepAccounts: 'lea' }, { ...defaultOptions(), recall: true }, ['messages'], talk(username))(mine)).toBe(action);
    }
    // In a group: what they said stays, and what nobody knows who said. My own messages are mine.
    const said = (over: Partial<Item>) => match({ keepAccounts: 'lea', whose: 'all' }, item(1, { category: 'messages', ...over }));
    const tom = { id: '2', name: 'Tom', username: 'tom', avatar: null, verified: false };
    expect([said({ mine: false }), said({ mine: false, author: null }), said({ mine: false, author: tom }), said({ mine: true, author: null })]).toEqual([false, false, true, true]);
  });

  it('keeps the newest of the list, mutual follows and verified accounts', () => {
    expect(match({ keepNewest: 3 }, item(1, { rank: 2 }))).toBe(false);
    expect(match({ keepNewest: 3 }, item(1, { rank: 3 }))).toBe(true);
    // How recent a pinned post is can't be told from its place.
    expect(match({ keepNewest: 3 }, item(1, { category: 'posts', rank: 3, pinned: true }))).toBe(false);
    expect(match({}, item(1, { category: 'posts', rank: 0, pinned: true }))).toBe(true);
    // Typed, but not a number: everything is kept.
    expect(match({ keepNewest: BAD_NUMBER }, item(1, { rank: 9999 }))).toBe(false);
    expect(misread({ ...defaultFilter(), keepNewest: BAD_NUMBER }, ['likes']).number).toBe(true);
    const person = (over: Partial<Item>) => item(1, { category: 'following', kind: 'person', ...over });
    expect(match({ notMutual: true }, person({ relation: 'mutual' }))).toBe(false);
    expect(match({ notMutual: true }, person({ relation: null }))).toBe(false);
    expect(match({ notMutual: true }, person({ relation: 'iFollow' }))).toBe(true);
    expect(match({ skipVerified: true }, person({ author: { id: '1', name: '', username: 'x', avatar: null, verified: true } }))).toBe(false);
  });

  it('asks to remove for everyone only for my own messages', () => {
    const decide = (i: Item, recall = true) => makeDecider({ ...defaultFilter(), whose: 'all' }, { ...defaultOptions(), recall }, ['messages', 'reposts'])(i);
    const mine = item(1, { category: 'messages', author: null });
    const theirs = item(2, { category: 'messages', mine: false });
    expect([decide(mine), decide(theirs), decide(item(3)), decide(mine, false)]).toEqual(['recall', 'remove', 'remove', 'remove']);
    expect([possibleActions(mine), possibleActions(theirs), possibleActions(item(3))]).toEqual([['recall', 'remove'], ['remove'], ['remove']]);
  });
});

describe('filters that mean nothing for what is chosen', () => {
  const dates = { ...defaultFilter(), beforeDate: '2020-01-01' };
  it('are told, when no list chosen can use them', () => {
    expect(unused(dates, ['sounds', 'following'])).toEqual(['dates']);
    expect(unused({ ...dates, onlyAccounts: '@lea', format: 'photo' }, ['drafts', 'posts'])).toEqual(['onlyAccounts']);
    expect(unused({ ...dates, onlyAccounts: '@lea', format: 'photo' }, ['sounds'])).toEqual(['format', 'dates']);
  });
  it('are not, when one of the lists can, or nothing is chosen', () => {
    expect(unused(dates, ['sounds', 'reposts'])).toEqual([]);
    expect(unused(dates, [])).toEqual([]);
    expect(unused({ ...defaultFilter(), onlyAccounts: ' , ', keepAccounts: '@lea', notMutual: true, keepNewest: 3 }, ['posts'])).toEqual([]);
  });
});

describe('archive', () => {
  const nasty = item(1, { text: '=1+1 "x", <script>alert(1)</script>\nsuite', title: '<b>t</b>', link: 'https://www.tiktok.com/@lea/video/1' });
  const records = [toRecord(nasty, 'remove', 0, 'me'), toRecord(item(2, { link: 'javascript:alert(1)', category: 'messages' }), 'recall', 0, 'me', 'Nassim <3')];

  const labels = { title: 'A <x>', categories: { reposts: 'Reposts' }, open: 'Ouvrir', maybe: 'Peut-être', blocked: 'Bloqué', maybeBlocked: 'Bloqué ?' };

  it('says in every format who stayed blocked, or may have', () => {
    const some = [{ ...records[0], blocked: 'yes' as const }, { ...records[0], uncertain: true as const, blocked: 'maybe' as const }];
    expect(archiveToHtml(some, labels).match(/Bloqué( \?)?|Peut-être/g)).toEqual(['Bloqué ?', 'Bloqué']);
    expect(archiveToCsv(some).match(/"[a-z ,]*blocked"/g)).toEqual(['"removed, still blocked"', '"maybe, maybe blocked"']);
    expect(JSON.parse(archiveToJson(some)).items.map((r: { blocked?: string }) => r.blocked)).toEqual(['yes', 'maybe']);
  });

  it('exports safely to every format', () => {
    expect(JSON.parse(archiveToJson(records)).items).toHaveLength(2);
    const csv = archiveToCsv(records);
    expect(csv).toContain(`"'=1+1 ""x"", <script>`);
    // Every cell is between quotes, whatever the separator.
    expect(csv.split('\n')[1]).toMatch(/^"[^"]*",/);
    const french = archiveToCsv([toRecord(item(1, { text: 'a;=1+1\n=2;b,=3' }), 'remove', 0, 'me')], ';');
    expect(french).toContain(`"a;'=1+1\n'=2;b,'=3"`);
    expect(archiveToCsv([toRecord(item(1, { text: 'a;+1;-1,@x\n+2 - 3' }), 'remove', 0, 'me')])).toContain(`"a;'+1;'-1,'@x\n'+2 - 3"`);
    expect(french.split('\n')[0].split(';').length).toBe(csv.split('\n')[0].split(',').length);
    const html = archiveToHtml(records, labels);
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<b>t</b>');
    expect(html).not.toContain('javascript:');
    expect(html).toContain('href="https://www.tiktok.com/@lea/video/1"');
    expect(html).toContain('Nassim &lt;3');
    // What may still be there says so everywhere.
    const unsure = [{ ...records[0], uncertain: true as const }, records[1]];
    expect(html).not.toContain('Peut-être');
    expect(archiveToHtml(unsure, labels).match(/Peut-être/g)).toHaveLength(1);
    expect(archiveToCsv(unsure).match(/"(maybe|removed)"/g)).toEqual(['"maybe"', '"removed"']);
    expect(JSON.parse(archiveToJson(unsure)).items.map((r: { uncertain?: true }) => r.uncertain)).toEqual([true, undefined]);
  });

  it('exports tens of thousands of entries at once', () => {
    const many = Array.from({ length: 40_000 }, (_, n) => toRecord(item(n), 'remove', 0, 'me'));
    const start = performance.now();
    const html = archiveToHtml(many, labels);
    expect(performance.now() - start).toBeLessThan(3000);
    expect(html.length).toBeGreaterThan(1e6);
  });
});

describe('archive entries', () => {
  it('have their own number, in the order they were made', () => {
    const ids = [...Array.from({ length: 500 }, () => uid(1_000)), uid(1_001), uid(Date.now())];
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(ids);
  });
});

describe('texts', () => {
  const sources = (dir: string): string => readdirSync(dir, { withFileTypes: true }).map(f =>
    f.isDirectory() ? (f.name === 'i18n' ? '' : sources(`${dir}/${f.name}`)) : /\.tsx?$/.test(f.name) ? readFileSync(`${dir}/${f.name}`, 'utf8') : '').join('\n');
  const code = sources('src');

  it('are the same keys, with the same parameters, in both languages', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(fr).sort());
    const params = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
    for (const k of Object.keys(fr) as (keyof typeof fr)[]) expect(params(en[k]), k).toEqual(params(fr[k]));
  });

  it('never let a colon or a quotation mark start or end a line alone, in French', () => {
    expect(Object.entries(fr).filter(([, v]) => / [:;!?»%]|« /.test(v)).map(([k]) => k)).toEqual([]);
  });

  it('count in the singular and the plural', () => {
    const several = (n: string) => [t('count.sounds', { n }), t('archive.count', { n })];
    expect([several('1'), several('0'), several('30+')]).toEqual([['1 son', '1 élément'], ['0 son', '0 élément'], ['30+ sons', '30+ éléments']]);
    currentLang.value = 'en';
    expect([several('1'), several('0'), several('1,200')]).toEqual([['1 sound', '1 item'], ['0 sounds', '0 items'], ['1,200 sounds', '1,200 items']]);
    currentLang.value = 'fr';
    for (const dict of [fr, en]) for (const [k, v] of Object.entries(dict)) if (/\[\w+\]/.test(v)) expect(v, k).toContain('{n}');
  });

  it('exist for every key the code uses, and none is left unused', () => {
    const used = new Set([...code.matchAll(/['"`]([a-zA-Z]+\.[a-zA-Z]+(?:\.[a-zA-Z0-9]+)?)['"`]/g)].map(m => m[1]));
    const families = [...new Set([...code.matchAll(/`([a-zA-Z]+\.)\$\{/g)].map(m => m[1])), 'log.start.', 'run.over.', 'archive.'];
    const missing = [...code.matchAll(/\bt\(['"]([\w.]+)['"]/g)].map(m => m[1]).filter(k => !(k in fr));
    expect(missing).toEqual([]);
    const unused = Object.keys(fr).filter(k => !used.has(k) && !families.some(f => k.startsWith(f)));
    expect(unused).toEqual([]);
  });

  it('name every list, action and error', () => {
    for (const c of CATEGORIES) for (const k of [`cat.${c}`, `cat.${c}Desc`, `remove.${c}`, `done.${c}`]) expect(fr, k).toHaveProperty([k]);
    expect(IRREVERSIBLE.every(c => CATEGORIES.includes(c))).toBe(true);
    expect(errorText('TOO_OFTEN')).toBe(fr['error.tooOften']);
    expect(errorText('RECALL_REFUSED message too old (7196)')).toContain('message too old (7196)');
    expect(logText({ key: 'log.scanFailed', params: { category: 'messages', name: 'Nassim', error: 'TIMEOUT' } })).toBe(`Messages privés · Nassim\u00a0: lecture impossible (${fr['error.timeout']}).`);
    // In discreet mode, names stay hidden there too.
    expect(badAccountsText(['Léa'])).toContain('Léa');
    settings.value = { ...settings.peek(), privacy: true };
    expect(badAccountsText(['Léa'])).not.toContain('Léa');
    settings.value = { ...settings.peek(), privacy: false };
    expect([clock(0), clock(75.9), clock(3700), clock(null)]).toEqual(['0:00', '1:15', '1:01:40', '0:00']);
  });
});
