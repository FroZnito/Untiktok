import { describe, expect, it } from 'vitest';
import { backoffMs, CleanEngine, CleanError, defaultPacing, MAX_FAILURES_IN_A_ROW, READ_AHEAD, type Pacing } from '../src/core/engine';
import type { Action, Category, Item, Source } from '../src/core/types';
import { item, makeSleep, plan, setup, src, tick } from './helpers';

describe('preview', () => {
  it('finds everything, and changes nothing', async () => {
    const s = await setup();
    const out = await s.engine.run(plan('preview', ['reposts', 'sounds', 'following']));
    expect(out.halt).toBeNull();
    expect(s.matched).toHaveLength(70 + 35 + 70);
    expect(out.stats.scanned).toBe(175);
    expect(s.fake.requests.filter(r => r.method === 'POST')).toEqual([]);
    expect(s.logs.filter(l => l.endsWith('log.foundIn'))).toHaveLength(3);
  });

  it('goes on with the other lists when one cannot be read, and says it', async () => {
    const s = await setup();
    const get = s.fake.http.get;
    s.fake.http.get = async (...a) => (a[0].includes('repost') ? { statusCode: 5 } : get(...a));
    const out = await s.engine.run(plan('preview', ['reposts', 'sounds']));
    expect(out.stats.unread).toBe(1);
    expect(s.matched).toHaveLength(35);
    expect(s.logs).toContain('error:log.scanFailed');
  });
});

describe('automatic', () => {
  it('empties every list, whatever the way its pages are counted', async () => {
    const all: Category[] = ['reposts', 'favorites', 'likes', 'sounds', 'comments', 'posts', 'drafts', 'following', 'followers'];
    const s = await setup();
    const out = await s.engine.run(plan('auto', all));
    expect(out.halt).toBeNull();
    for (const c of all) expect(s.fake.left(c), c).toEqual([]);
    expect(out.stats.failed).toBe(0);
    expect(out.stats.removed).toBe(out.stats.matched);
    expect(s.fake.actions.filter(a => a.result !== 'ok')).toEqual([]);
  });

  it('empties a list read by position even when TikTok is slow to update it', async () => {
    const s = await setup({ lag: 3, size: 200 });
    const out = await s.engine.run(plan('auto', ['reposts', 'comments']));
    expect(s.fake.left('reposts')).toEqual([]);
    expect(s.fake.left('comments')).toEqual([]);
    // Each one was asked for once.
    expect(s.fake.actions.filter(a => a.result === 'missing')).toEqual([]);
    expect(out.stats.removed).toBe(400);
  });

  it('reads a list once when it did not move, and stops when removals never show', async () => {
    const reads = (s: Awaited<ReturnType<typeof setup>>) => s.fake.requests.filter(r => r.url.includes('repost')).length;
    const still = await setup();
    await still.engine.run(plan('preview', ['reposts']));
    expect(reads(still)).toBe(3);
    // TikTok says yes, but goes on showing everything: two more readings, and that is it.
    const stuck = await setup({ lag: 1000 });
    const out = await stuck.engine.run(plan('auto', ['reposts']));
    expect(out.stats.removed).toBe(70);
    expect(reads(stuck)).toBeLessThan(20);
  });

  it('follows the filters', async () => {
    const s = await setup();
    await s.engine.run(plan('auto', ['following'], { notMutual: true, keepNewest: 10 }));
    const left = s.fake.left('following');
    const first = s.fake.persons.slice(0, 10).map(p => p.id);
    expect(left.slice(0, 10)).toEqual(first);
    expect(left).toHaveLength(10 + 20);
  });

  it('keeps the latest posts, even when others are pinned above them', async () => {
    const s = await setup({ pinned: 3 });
    const all = s.fake.left('posts');
    const out = await s.engine.run(plan('auto', ['posts'], { keepNewest: 5 }));
    expect(s.fake.left('posts')).toEqual(all.slice(0, 3 + 5));
    expect(out.stats.removed).toBe(all.length - 8);
  });

  it('leaves what was added during the cleanup when the latest are to be kept', async () => {
    const s = await setup();
    const kept = s.fake.left('reposts').slice(0, 4);
    const added: string[] = [];
    const post = s.fake.http.post;
    s.fake.http.post = async (...a) => {
      if (s.fake.actions.length === 10) added.push(s.fake.add('reposts'));
      return post(...a);
    };
    await s.engine.run(plan('auto', ['reposts'], { keepNewest: 4 }));
    expect(added.length).toBeGreaterThan(0);
    expect(s.fake.left('reposts')).toEqual(expect.arrayContaining([...added, ...kept.slice(0, 4 - added.length)]));
  });

  it('leaves it too when failed tries send the reading back to the top of the list', async () => {
    const s = await setup({ failEvery: 3 });
    let added = '';
    const post = s.fake.http.post;
    s.fake.http.post = async (...a) => {
      if (s.fake.actions.length === 12) added = s.fake.add('reposts');
      return post(...a);
    };
    await s.engine.run(plan('auto', ['reposts'], { keepNewest: 5 }));
    expect(added).not.toBe('');
    expect(s.fake.left('reposts')).toContain(added);
  });

  it('counts each removal once although TikTok goes on showing it', async () => {
    const s = await setup({ lag: 6 });
    const out = await s.engine.run(plan('auto', ['reposts', 'favorites']));
    expect(out.stats.removed).toBe(70 + 112);
    expect(out.stats.processed).toBe(out.stats.matched);
    expect(new Set(s.results.map(r => r.item.key)).size).toBe(s.results.length);
  });

  it('empties the drafts, even when TikTok counts them by position', async () => {
    const s = await setup({ size: 5, drafts: 50 });
    await s.engine.run(plan('auto', ['drafts']));
    expect(s.fake.left('drafts')).toEqual([]);
    // A date or an id is left as it is.
    const get = s.fake.http.get;
    const asked: unknown[] = [];
    const t = await setup({ size: 5, drafts: 0 });
    t.fake.http.get = async (url, o) => {
      if (!url.includes('draft/list')) return get(url, o);
      asked.push(o!.query!.cursor);
      return { status_code: 0, drafts: [{ draft_id: String(Math.min(asked.length, 3)) }], has_more: asked.length < 3, cursor: '7300000000000000001' + asked.length };
    };
    await t.engine.run(plan('auto', ['drafts']));
    expect(asked.slice(0, 3)).toEqual(['0', '73000000000000000011', '73000000000000000012']);
  });

  it('takes back what it said was removed when it is still there', async () => {
    const s = await setup({ size: 60 }, { maxAttempts: 1 });
    const post = s.fake.http.post;
    let sent = 0;
    // Works three times, then says yes without doing anything.
    s.fake.http.post = async (url, o) => (url.includes('/music/') && ++sent > 3 ? { statusCode: 0 } : post(url, o));
    const running = s.engine.run(plan('auto', ['sounds']));
    while (s.engine.status !== 'paused') await tick(1);
    expect(s.engine.stats).toMatchObject({ removed: 3, processed: 19, failed: 16 });
    expect(s.logs).toContain('error:log.takenBack');
    expect(s.takenBack.map(i => i.id)).toEqual(s.matched.length ? [] : s.results.slice(3, 13).map(r => r.item.id));
    s.engine.stop();
    expect((await running).stats.removed).toBe(3);
  });

  it('names each list it takes items back from', async () => {
    const s = await setup({ size: 40 });
    const items: Item[] = [];
    for (const [c, n] of [['sounds', 6], ['followers', 7]] as const) {
      const all: Item[] = [];
      await s.bridge.scan(src(c), page => void all.push(...page), async () => {}, new AbortController().signal);
      items.push(...all.slice(0, n));
    }
    const works = [...items.slice(0, 3), ...items.slice(6, 9)].map(i => i.id);
    const post = s.fake.http.post;
    s.fake.http.post = async (url, o) => (works.includes(String(o!.query!.musicId ?? o!.query!.user_id)) ? post(url, o) : { statusCode: 0 });
    const told: unknown[] = [];
    const engine = new CleanEngine(s.bridge, { ...defaultPacing(), cooldownEvery: 0 },
      { stats: () => {}, log: (_l, key, p) => void (key === 'log.takenBack' && told.push([p!.category, p!.n])) }, { sleep: makeSleep().sleep });
    const { stats } = await engine.run({ ...plan('selection', []), items: items.map(item => ({ item, action: 'remove' })) });
    expect(stats).toMatchObject({ processed: 13, removed: 6, failed: 7 });
    expect(told).toEqual([['sounds', 3], ['followers', 4]]);
  });

  it('counts as removed what a try without an answer did, when TikTok then says it is gone', async () => {
    const s = await setup();
    const items: Item[] = [];
    await s.bridge.scan(src('sounds'), page => void items.push(...page), async () => {}, new AbortController().signal);
    const post = s.fake.http.post;
    let sent = 0;
    s.fake.http.post = async (url, o) => (sent++ ? { statusCode: 10204 } : (await post(url, o), ''));
    const { stats } = await s.engine.run({ ...plan('selection', []), items: [{ item: items[0], action: 'remove' }] });
    expect(stats).toMatchObject({ removed: 1, gone: 0 });
  });

  it('looks for the last ones at the end of the run, and says so when it cannot', async () => {
    for (const readable of [true, false]) {
      const s = await setup({ size: 12 }, { maxAttempts: 1 });
      const { post, get } = s.fake.http;
      let sent = 0;
      s.fake.http.post = async (url, o) => (++sent > 4 ? { statusCode: 0 } : post(url, o));
      s.fake.http.get = async (...a) => (!readable && sent > 5 ? { statusCode: 2150 } : get(...a));
      const { stats } = await s.engine.run(plan('auto', ['sounds']));
      expect(stats).toMatchObject(readable ? { removed: 4, failed: 2, processed: 6 } : { removed: 6, failed: 0 });
      expect(s.logs.includes('warn:log.unchecked')).toBe(!readable);
    }
  });

  it('waits and tries again when TikTok finds it too fast, then slows down', async () => {
    const s = await setup({ failEvery: 4 });
    const out = await s.engine.run(plan('auto', ['likes']));
    expect(out.stats.failed).toBe(0);
    expect(s.fake.left('likes')).toEqual([]);
    expect(s.logs).toContain('warn:log.retrying');
    expect(s.sleeps).toContain(backoffMs(1));
    expect(out.stats.actionDelay).toBeGreaterThan(defaultPacing().actionDelay);
  });

  it('pauses by itself after a few failures in a row', async () => {
    const s = await setup({ failEvery: 1, failStatus: 5 });
    const run = s.engine.run(plan('auto', ['likes']));
    for (let i = 0; i < 100 && s.engine.status !== 'paused'; i++) await tick();
    expect(s.engine.status).toBe('paused');
    expect(s.logs).toContain('error:log.tooManyErrors');
    expect(s.engine.stats.failed).toBe(MAX_FAILURES_IN_A_ROW);
    s.engine.stop();
    expect((await run).halt).toBe('stopped');
  });

  it('stops everything when the session is gone', async () => {
    const s = await setup({ sessionAfter: 5 });
    const out = await s.engine.run(plan('auto', ['likes', 'reposts']));
    expect(out.halt).toBe('session');
    expect(out.stats.removed).toBe(5);
  });

  it('takes a break every N actions', async () => {
    const s = await setup({}, { cooldownEvery: 20, cooldownMs: 60_000 });
    await s.engine.run(plan('auto', ['likes']));
    expect(s.sleeps.filter(ms => ms === 60_000).length).toBeGreaterThanOrEqual(3);
    expect(s.logs).toContain('info:log.cooldown');
  });

  it('cleans a conversation, saying what was really removed for everyone', async () => {
    const s = await setup({ size: 24, recallWithin: 240 });
    s.bridge.options.recallOrForMe = true;
    s.fake.openConversation(s.fake.conversations[0].id);
    const source = (await s.bridge.messages.openSource()) as Source;
    const out = await s.engine.run(plan('auto', [source]));
    const mine = s.results.length;
    expect(mine).toBeGreaterThan(10);
    expect(out.stats.recalled).toBe(s.fake.messageActions.filter(a => a.how === 'recall' && a.result === 'ok').length);
    expect(out.stats.recalled).toBeGreaterThan(0);
    expect(out.stats.removed + out.stats.recalled).toBe(mine);
    expect(out.stats.forMeOnly).toBe(out.stats.removed);
    expect(s.logs.filter(l => l === 'warn:log.forMeOnly')).toHaveLength(out.stats.forMeOnly);
    expect(s.fake.messagesOf(s.fake.conversations[0].id).filter(m => m.isFromMe && !m.isRecalled && m.type !== 1)).toEqual([]);
  });

  it('pauses, saying why, when messages are too old to be removed for everyone', async () => {
    const s = await setup({ size: 24, recallWithin: 0 });
    s.fake.openConversation(s.fake.conversations[0].id);
    const run = s.engine.run(plan('auto', [(await s.bridge.messages.openSource()) as Source]));
    for (let i = 0; i < 200 && s.engine.status !== 'paused'; i++) await tick();
    expect(s.engine.status).toBe('paused');
    expect(s.logs).toContain('error:log.recallsRefused');
    expect(s.fake.messageActions.some(a => a.how === 'delete')).toBe(false);
    s.engine.stop();
    await run;
  });

  it('waits, without giving up, while a verification is on screen', async () => {
    let captcha = false;
    const s = await setup({ size: 3 }, { actionTimeout: 20 }, { blocked: () => captcha });
    const solve = s.fake.askCaptcha();
    captcha = true;
    const run = s.engine.run({ mode: 'selection', sources: [], decide: () => null, items: [{ item: item(1, { category: 'likes', id: s.fake.left('likes')[0] }), action: 'remove' }] });
    await tick(120);
    expect(s.results).toEqual([]);
    captcha = false;
    solve();
    expect((await run).stats).toMatchObject({ removed: 1, failed: 0 });
  });
});

describe('what the user adds while other lists are being cleaned', () => {
  /** Adds one as soon as something was removed. */
  const once = (s: Awaited<ReturnType<typeof setup>>, add: () => string) => {
    let id = '';
    s.fake.onChange(() => {
      if (id) return;
      id = '…';
      id = add();
    });
    return () => id;
  };

  it('is left alone when nobody could put it back', async () => {
    for (const list of ['comments', 'posts'] as const) {
      const s = await setup({ size: 20, pinned: 2 });
      const mine = once(s, () => s.fake.add(list));
      await s.engine.run(plan('auto', ['reposts', list]));
      expect(s.fake.left('reposts')).toEqual([]);
      expect(s.fake.left(list), list).toEqual([mine()]);
    }
    const s = await setup({ size: 20, recallWithin: 1e6 });
    s.fake.openConversation(s.fake.conversations[0].id);
    const talk = (await s.bridge.messages.openSource())!;
    const mine = once(s, () => s.fake.say(s.fake.conversations[0].id));
    const { stats } = await s.engine.run(plan('auto', ['reposts', talk]));
    expect(stats.recalled).toBeGreaterThan(0);
    expect(s.fake.messageActions.filter(a => a.id === mine())).toEqual([]);
  });

  it('is left alone even when the list was empty at the start', async () => {
    const s = await setup({ size: 20 });
    s.fake.entries('comments').forEach(e => (e.removed = true));
    const mine = once(s, () => s.fake.add('comments'));
    await s.engine.run(plan('auto', ['reposts', 'comments']));
    expect(s.fake.left('comments')).toEqual([mine()]);
  });

  const HOUR = 3_600_000;
  const draft = (id: string, at: number) => ({ id, at, raw: () => ({ draft_id: id, title: id, caption: '', cover_url: 'https://cdn.test/x.jpg', draft_type: 1, update_time: Math.floor(at / 1000), expire_time: Date.now() + 2e9 }) });
  const post = (id: string, at: number) => ({ id, at, raw: () => ({ id, desc: id, createTime: Math.floor(at / 1000), author: { id: '1', uniqueId: 'me' } }) });

  it('is left alone among drafts, whatever their order, and none of the others is', async () => {
    const now = Date.now();
    for (const ages of [[1, 2, 3], [10, 1, 30], Array.from({ length: 25 }, (_, i) => (i === 22 ? 1 : i + 10))]) {
      const s = await setup({ size: 3 });
      s.fake.lists.drafts = ages.map((h, i) => draft(`d${i}`, now - h * HOUR));
      const mine = once(s, () => (s.fake.lists.drafts.unshift(draft('mine', Date.now() + 5000)), 'mine'));
      const { stats } = await s.engine.run(plan('auto', ['reposts', 'drafts']));
      expect(s.fake.left('drafts')).toEqual([mine()]);
      expect(stats.removed).toBe(3 + ages.length);
    }
  });

  it('is left alone among posts, one of them being scheduled for later', async () => {
    const s = await setup({ size: 3 });
    const now = Date.now();
    s.fake.lists.posts = [post('scheduled', now + 48 * HOUR), post('p1', now - 24 * HOUR), post('p2', now - 48 * HOUR)];
    const mine = once(s, () => (s.fake.lists.posts.splice(1, 0, post('mine', Date.now() + 5000)), 'mine'));
    const { stats } = await s.engine.run(plan('auto', ['reposts', 'posts']));
    expect(s.fake.left('posts')).toEqual([mine()]);
    expect(stats.removed).toBe(6);
  });

  it('is told apart even when the clock of this computer is wrong', async () => {
    const now = Date.now();
    const old = [post('pinned', now - 900 * HOUR), post('p1', now - 24 * HOUR), post('p2', now - 48 * HOUR)];
    // An hour ahead of TikTok's: what is added now is dated an hour ago.
    for (const posts of [[], old]) {
      const s = await setup({ size: 3 });
      s.fake.lists.posts = [...posts];
      const mine = once(s, () => (s.fake.lists.posts.splice(posts.length && 1, 0, post('mine', now - HOUR)), 'mine'));
      await s.engine.run(plan('auto', ['reposts', 'posts']));
      expect(s.fake.left('posts')).toEqual([mine()]);
    }
    // An hour late: what is already there can be dated later than now.
    const s = await setup({ size: 3 });
    s.fake.lists.drafts = Array.from({ length: 25 }, (_, i) => draft(`d${i}`, now + (i === 3 ? 0.8 : i === 22 ? 0.7 : -i - 10) * HOUR));
    const mine = once(s, () => (s.fake.lists.drafts.unshift(draft('mine', now + 0.9 * HOUR)), 'mine'));
    await s.engine.run(plan('auto', ['reposts', 'drafts']));
    expect(s.fake.left('drafts')).toEqual([mine()]);
  });

  it('leaves nothing behind when a list is in an order of its own', async () => {
    const s = await setup({ size: 45 });
    const { comments } = s.fake.lists;
    comments.splice(30, 0, ...comments.splice(0, 1));
    comments.splice(10, 0, ...comments.splice(0, 1));
    const mine = once(s, () => s.fake.add('comments'));
    await s.engine.run(plan('auto', ['reposts', 'comments']));
    expect(s.fake.left('comments')).toEqual([mine()]);
  });

  it('is not shown in a review either', async () => {
    const s = await setup({ size: 4 });
    const before = s.fake.left('comments');
    const get = s.fake.http.get;
    s.fake.http.get = async (url, o) => {
      if (url.includes('repost')) s.fake.add('comments');
      return get(url, o);
    };
    const running = s.engine.run(plan('manual', ['reposts', 'comments']));
    while (s.matched.length < 8) await tick();
    s.matched.forEach(m => s.engine.decide(m.item, 'keep'));
    await running;
    expect(s.fake.left('comments')).toHaveLength(5);
    expect(s.matched.filter(m => m.item.category === 'comments').map(m => m.item.id)).toEqual(before);
  });

  it('is not risked: a list whose latest item is not known is left for later, and said', async () => {
    const s = await setup({ size: 10 });
    const get = s.fake.http.get;
    let refuse = true;
    s.fake.http.get = async (url, o) => {
      if (refuse && url.includes('comment')) return { statusCode: 5 };
      return get(url, o);
    };
    s.fake.onChange(() => (refuse = false));
    const { stats } = await s.engine.run(plan('auto', ['reposts', 'comments']));
    expect(stats).toMatchObject({ removed: 10, unread: 1, sourcesDone: 2 });
    expect(s.fake.left('comments')).toHaveLength(10);
    expect(s.logs).toContain('error:log.scanFailed');
  });

  it('asks nothing more of TikTok for a preview, or for one list', async () => {
    for (const [mode, lists, asked] of [['preview', ['reposts', 'comments'], []], ['auto', ['comments'], []], ['auto', ['reposts', 'comments', 'posts'], ['comments', 'posts']]] as const) {
      const s = await setup({ size: 4 });
      const mark = s.bridge.mark.bind(s.bridge);
      const calls: string[] = [];
      s.bridge.mark = (source, signal) => (calls.push(source.id), mark(source, signal));
      await s.engine.run(plan(mode, [...lists]));
      expect(calls).toEqual(asked);
    }
  });
});

describe('manual', () => {
  it('shows each item while reading, and does what was chosen', async () => {
    const s = await setup();
    const run = s.engine.run(plan('manual', ['reposts', 'comments']));
    let decided = 0;
    while (s.engine.status === 'running' || s.engine.status === 'idle') {
      const next = s.matched[decided];
      if (next) {
        s.engine.decide(next.item, decided % 3 === 0 ? 'keep' : next.action);
        decided++;
      } else await tick();
      if (decided > 2000) throw new Error('runaway');
    }
    const out = await run;
    expect(out.halt).toBeNull();
    // Nothing skipped although the lists got shorter while they were read.
    expect(decided).toBe(140);
    expect(out.stats.kept).toBe(47);
    expect(out.stats.removed).toBe(93);
    expect(s.fake.left('reposts').length + s.fake.left('comments').length).toBe(47);
  });

  it('does not read thousands of items ahead of the user', async () => {
    const s = await setup({ size: 1000 });
    const run = s.engine.run(plan('manual', ['favorites']));
    for (let i = 0; i < 40; i++) await tick();
    expect(s.matched.length).toBeGreaterThanOrEqual(READ_AHEAD);
    expect(s.matched.length).toBeLessThan(READ_AHEAD + 31);
    for (const m of s.matched.slice(0, 40)) s.engine.decide(m.item, 'keep');
    for (let i = 0; i < 40; i++) await tick();
    expect(s.matched.length).toBeGreaterThan(READ_AHEAD + 30);
    s.engine.stop();
    expect((await run).halt).toBe('stopped');
  });

  it('can review a list found by a preview', async () => {
    const s = await setup();
    await s.engine.run(plan('preview', ['likes']));
    const found = s.matched.splice(0).slice(0, 5);
    const review = new CleanEngine(s.bridge, { ...defaultPacing(), cooldownEvery: 0 }, {
      log: () => {}, stats: () => {}, match: (i, action) => s.matched.push({ item: i, action }),
    }, { sleep: makeSleep().sleep });
    const run = review.run({ mode: 'manual', sources: [src('likes')], decide: () => null, items: found });
    expect(s.matched).toHaveLength(5);
    for (const m of s.matched) review.decide(m.item, m.action);
    expect((await run).stats.removed).toBe(5);
  });

  it('lets the user choose again for what TikTok refused', async () => {
    const answers: (() => Promise<Action>)[] = [
      () => Promise.reject(new CleanError('denied', 'RECALL_REFUSED too old', 'RECALL_REFUSED')),
      async () => 'remove',
      async () => 'remove',
    ];
    const asked: Action[] = [];
    const results: string[] = [];
    const items = [1, 2].map(n => ({ item: item(n, { category: 'messages' }), action: 'recall' as Action }));
    const engine: CleanEngine = new CleanEngine({ scan: async () => {}, act: (_i, a) => (asked.push(a), answers.shift()!()) }, { ...defaultPacing(), cooldownEvery: 0 }, {
      log: () => {}, stats: () => {}, result: (i, d, outcome) => results.push(`${i.id} ${d} ${outcome}`),
    }, { sleep: makeSleep().sleep });
    const run = engine.run({ mode: 'manual', sources: [], decide: () => null, items });
    engine.decide(items[0].item, 'recall');
    for (let i = 0; i < 20; i++) await tick();
    expect(engine.stats).toMatchObject({ failed: 1, processed: 1 });
    engine.decide(items[0].item, 'remove');
    // Only once: a decision being carried out cannot be changed.
    engine.decide(items[0].item, 'remove');
    engine.decide(items[1].item, 'remove');
    expect((await run).stats).toMatchObject({ failed: 0, removed: 2, processed: 2, matched: 2 });
    expect(asked).toEqual(['recall', 'remove', 'remove']);
    expect(results).toEqual(['1 recall failed', '1 remove done', '2 remove done']);
  });

  it('says when lists are being read, and when they no longer are', async () => {
    const s = await setup();
    const stats: { phase: string; reading: boolean }[] = [];
    const engine: CleanEngine = new CleanEngine(s.bridge, { ...defaultPacing(), cooldownEvery: 0 }, {
      log: () => {}, stats: x => stats.push({ phase: x.phase, reading: x.reading }), match: i => engine.decide(i, 'keep'),
    }, { sleep: makeSleep().sleep });
    await engine.run(plan('manual', ['drafts']));
    expect(stats.some(x => x.reading)).toBe(true);
    expect(stats.at(-1)).toEqual({ phase: 'done', reading: false });
    const given: boolean[] = [];
    const review: CleanEngine = new CleanEngine(s.bridge, { ...defaultPacing(), cooldownEvery: 0 }, {
      log: () => {}, stats: x => given.push(x.reading), match: i => setTimeout(() => review.decide(i, 'remove')),
    }, { sleep: makeSleep().sleep });
    await review.run({ mode: 'manual', sources: [src('likes')], decide: () => null, items: [{ item: item(1, { category: 'likes', id: s.fake.left('likes')[0] }), action: 'remove' }] });
    expect(given).not.toContain(true);
  });

  /** Gives one item per list, then waits (as a long list would) until told to stop. */
  const slowApi = (scanned: string[], actMs: number) => ({
    async scan(source: Source, onPage: (items: Item[]) => Promise<void> | void, _between: () => Promise<void>, signal: AbortSignal) {
      scanned.push(source.id);
      await onPage([item(scanned.length)]);
      await new Promise<void>(resolve => (signal.aborted ? resolve() : signal.addEventListener('abort', () => resolve())));
    },
    act: (_i: Item, a: Action) => new Promise<Action>(resolve => setTimeout(() => resolve(a), actMs)),
  });

  it('waits for the action on its way when stopped, before reporting', async () => {
    const results: string[] = [];
    const engine: CleanEngine = new CleanEngine(slowApi([], 60), { ...defaultPacing(), cooldownEvery: 0, actionDelay: 0 }, {
      log: () => {}, stats: () => {}, match: (i, a) => engine.decide(i, a), result: (_i, _d, outcome) => results.push(outcome),
    }, { sleep: makeSleep().sleep });
    const running = engine.run(plan('manual', ['reposts', 'likes']));
    await tick(15);
    engine.stop();
    expect((await running).stats.removed).toBe(1);
    expect(results).toEqual(['done']);
  });

  it('stops reading once the rest is to be kept, and finishes what was decided', async () => {
    const scanned: string[] = [];
    const engine: CleanEngine = new CleanEngine(slowApi(scanned, 5), { ...defaultPacing(), cooldownEvery: 0, actionDelay: 0 }, {
      log: () => {}, stats: () => {},
      match: (i, a) => {
        engine.decide(i, a);
        engine.stopReading();
      },
    }, { sleep: makeSleep().sleep });
    const out = await engine.run(plan('manual', ['reposts', 'likes']));
    expect(scanned).toEqual(['reposts']);
    expect(out.halt).toBeNull();
    expect(out.stats.removed).toBe(1);
  });
});

describe('answers that come late', () => {
  const run = async (act: () => Promise<Action>, pacing: Partial<Pacing> = {}) => {
    const results: { outcome: string; uncertain?: boolean }[] = [];
    const engine = new CleanEngine({ scan: async () => {}, act }, { ...defaultPacing(), cooldownEvery: 0, actionTimeout: 20, ...pacing }, {
      log: () => {}, stats: () => {}, result: (_i, _d, outcome, _e, uncertain) => results.push({ outcome, uncertain }),
    }, { sleep: makeSleep().sleep, random: () => 0.5 });
    const out = await engine.run({ mode: 'selection', sources: [], decide: () => null, items: [{ item: item(1), action: 'remove' }] });
    return { out, results };
  };

  it('count as done when the next try finds the item gone', async () => {
    let calls = 0;
    const { out, results } = await run(() => ++calls === 1
      ? new Promise(resolve => setTimeout(() => resolve('remove'), 60))
      : Promise.reject(new CleanError('gone', 'x', 'x')));
    expect(results).toEqual([{ outcome: 'done', uncertain: undefined }]);
    expect(out.stats).toMatchObject({ removed: 1, gone: 0 });
  });

  it('are told even when the run is stopped between two tries', async () => {
    for (const how of ['stop', 'session'] as const) {
      const results: string[] = [];
      const before: string[] = [];
      let tries = 0;
      const engine: CleanEngine = new CleanEngine({
        scan: async () => {},
        act: () => Promise.reject(++tries === 1 ? new CleanError('retry', 'TOO_OFTEN') : new CleanError('session', 'SESSION')),
      }, { ...defaultPacing(), cooldownEvery: 0 }, {
        log: (_l, key) => { if (key === 'log.retrying' && how === 'stop') engine.stop(); },
        stats: () => {}, before: i => before.push(i.id), result: (i, _d, outcome, _e, uncertain) => results.push(`${i.id} ${outcome} ${uncertain}`),
      }, { sleep: makeSleep().sleep });
      const out = await engine.run({ mode: 'selection', sources: [], decide: () => null, items: [1, 2].map(n => ({ item: item(n), action: 'remove' })) });
      expect(out.halt).toBe(how === 'stop' ? 'stopped' : 'session');
      expect(before).toEqual(['1']);
      expect(results, how).toEqual(['1 failed false']);
    }
  });

  it('leave a doubt whenever TikTok may have done it all the same', async () => {
    const after = async (status: string) => (await run(() => Promise.reject(new CleanError('denied', status, status)))).results[0].uncertain;
    for (const status of ['NETWORK', 'EMPTY', 'NO_STATUS', 'NOT_REMOVED', 'MAYBE_BLOCKED', 'HTTP 200', 'HTTP 502']) expect(await after(status), status).toBe(true);
    for (const status of ['INVALID', 'HTTP 403', 'STILL_BLOCKED', 'RECALL_REFUSED']) expect(await after(status), status).toBe(false);
    // Refused now, but accepted before: the error says so itself.
    const accepted = Object.assign(new CleanError('denied', 'INVALID', 'INVALID'), { unsure: true });
    expect((await run(() => Promise.reject(accepted))).results).toEqual([{ outcome: 'failed', uncertain: true }]);
  });

  it('leave a doubt when nothing ever came back, none when TikTok refused', async () => {
    expect((await run(() => new Promise(() => {}), { maxAttempts: 2 })).results).toEqual([{ outcome: 'failed', uncertain: true }]);
    expect((await run(() => Promise.reject(new CleanError('denied', 'x', 'x')))).results).toEqual([{ outcome: 'failed', uncertain: false }]);
  });
});
