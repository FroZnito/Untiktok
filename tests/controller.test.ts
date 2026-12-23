import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CleanError } from '../src/core/engine';
import { BAD_DAY, BAD_NUMBER, defaultFilter, type ItemFilter } from '../src/core/filters';
import type { Category } from '../src/core/types';
import * as C from '../src/ui/controller';
import { forgetMedia } from '../src/ui/media';
import { percentDone } from '../src/ui/pages/CleanPage';
import * as S from '../src/ui/state';
import { t } from '../src/i18n';
import { item, setup, tick } from './helpers';

/** What the window does, on a fake TikTok: the controller and the state, without drawing anything. */
async function open(categories: Category[], over: Parameters<typeof setup>[0] = {}, deps: Parameters<typeof setup>[2] = {}) {
  const s = await setup({ size: 20, ...over }, {}, deps);
  C.useBridge(s.bridge);
  S.form.categories.value = categories;
  return s;
}
const until = async (ok: () => boolean, what = 'nothing happened') => {
  for (let i = 0; i < 2000; i++) {
    if (ok()) return;
    await tick(1);
  }
  throw new Error(what);
};
const over = () => until(() => !S.isActive.peek(), 'the run never ended');
const archived = () => S.archive.items.map(r => `${r.key} ${r.action}`);
/** Decides on the item on screen once it is there. */
const choose = async (d: 'keep' | 'remove' | 'recall') => {
  await until(() => !!C.currentReview() && C.canDecide());
  C.decide(d);
};

beforeEach(() => {
  S.settings.value = { ...S.settings.peek(), actionDelay: 0, pageDelay: 0, cooldownEvery: 0, confirm: false, archive: true, sound: false, notify: false };
  S.form.filter.value = defaultFilter();
  S.form.options.value = { ...S.form.options.peek(), recall: false, recallOrForMe: false, blockFollowers: false };
  S.archive.clear();
  S.logs.clear();
  S.toasts.value = [];
});
afterEach(async () => {
  S.confirmDialog.peek()?.resolve(false);
  C.stop();
  await over();
  forgetMedia();
});

describe('the conversation open in TikTok', () => {
  /** What TikTok shows: its address, and whether a conversation is on screen. */
  const page = (pathname: string, chat: boolean) => {
    vi.stubGlobal('location', { pathname });
    vi.stubGlobal('document', { querySelector: (s: string) => (chat && s.includes('dm-new-message-list') ? {} : null) });
  };
  const followed = async () => {
    await C.followConversation();
    return S.tiktok.conversation.peek()?.id ?? null;
  };
  afterEach(() => {
    vi.unstubAllGlobals();
    S.tiktok.conversation.value = null;
  });

  it('is found in the panel TikTok opens over its other pages', async () => {
    const s = await open(['messages']);
    const [first, second] = s.fake.conversations;
    page('/explore', false);
    expect(await followed()).toBeNull();
    page('/explore', true);
    s.fake.openConversation(first.id);
    expect(await followed()).toBe(`messages:${first.id}`);
    s.fake.openConversation(second.id);
    expect(await followed()).toBe(`messages:${second.id}`);
  });

  it('is no longer there once that panel is closed, even if TikTok still calls it open', async () => {
    const s = await open(['messages']);
    const { id } = s.fake.conversations[0];
    s.fake.openConversation(id);
    page('/@someone', true);
    expect(await followed()).toBe(`messages:${id}`);
    page('/@someone', false);
    expect(await followed()).toBeNull();
  });

  it('is found on the Messages page, however TikTok draws it', async () => {
    const s = await open(['messages']);
    const { id } = s.fake.conversations[0];
    page('/messages', false);
    expect(await followed()).toBeNull();
    s.fake.openConversation(id);
    expect(await followed()).toBe(`messages:${id}`);
  });
});

describe('after a preview', () => {
  it('what was kept in the review is not removed by "remove all"', async () => {
    const s = await open(['likes']);
    await C.start('preview');
    expect(S.run.found.items).toHaveLength(20);
    const [first, second, third] = S.run.found.items.map(f => f.item.key);
    C.tickAll(false);
    [first, second, third].forEach(C.toggleTick);
    const review = C.reviewSelection();
    await choose('keep');
    await choose('remove');
    await choose('keep');
    await review;
    // The preview is still there, without the one removed, and with the ones kept left out.
    expect(S.run.found.items).toHaveLength(19);
    expect([first, third].every(k => S.run.unticked.has(k))).toBe(true);
    await C.runSelection();
    expect(s.fake.left('likes')).toHaveLength(19);
  });

  it('it stays after a selection was stopped, with its ticks', async () => {
    const s = await open(['likes']);
    await C.start('preview');
    C.tickAll(false, S.run.found.items.slice(5).map(f => f.item.key));
    const post = s.fake.http.post;
    s.fake.http.post = (...a) => {
      if (s.fake.left('likes').length === 18) C.stop();
      return post(...a);
    };
    await C.runSelection();
    expect(S.run.halt.value).toBe('stopped');
    expect(S.run.found.items.length).toBe(s.fake.left('likes').length);
    expect(S.run.unticked.size).toBe(15);
    // Stopped: neither "100 %" nor "done".
    expect(percentDone()).toBeLessThan(100);
    expect(percentDone()).toBeGreaterThan(0);
  });

  it('keeps thousands of items at once without freezing', async () => {
    await open(['likes']);
    const items = Array.from({ length: 17_500 }, (_, n) => ({ item: item(n, { category: 'likes', source: 'likes', key: `likes:${n}` }), action: 'remove' as const }));
    S.run.sources.value = [{ id: 'likes', category: 'likes', name: null }];
    S.run.found.set(items);
    S.run.unticked.clear();
    const review = C.reviewSelection();
    await until(() => S.run.review.items.length === items.length && C.canDecide());
    const start = performance.now();
    await C.decideRest('keep');
    await review;
    expect(performance.now() - start).toBeLessThan(3000);
    expect(S.run.stats.value).toMatchObject({ kept: 17_500, removed: 0 });
    expect(S.run.unticked.size).toBe(17_500);
  });
});

describe('going back to a preview', () => {
  const conversation = async (options: Partial<S.FormOptions>, over: Parameters<typeof setup>[0] = {}) => {
    const s = await open(['messages'], { size: 0, recallWithin: 1e6, ...over });
    S.form.options.value = { ...S.form.options.peek(), ...options };
    s.fake.openConversation(s.fake.conversations[0].id);
    S.tiktok.conversation.value = await s.bridge.messages.openSource();
    return s;
  };
  /** Answers the question once it is there, and gives it back. */
  const confirm = async (running: Promise<unknown>) => {
    await until(() => !!S.confirmDialog.peek());
    const asked = S.confirmDialog.peek()!;
    asked.resolve(true);
    await running;
    return asked;
  };
  afterEach(() => void (S.tiktok.conversation.value = null));

  it('does with messages what the options say now, as the confirmation does', async () => {
    S.settings.value = { ...S.settings.peek(), confirm: true };
    for (const recall of [true, false]) {
      const s = await conversation({ recall: !recall });
      await C.start('preview');
      S.updateOptions({ recall });
      C.openPreview();
      expect((await confirm(C.runSelection())).messages).toBe(recall ? 'recall' : 'forMe');
      expect(new Set(s.fake.messageActions.map(a => a.how))).toEqual(new Set([recall ? 'recall' : 'delete']));
    }
  });

  it('says that the messages received only go on my side', async () => {
    S.settings.value = { ...S.settings.peek(), confirm: true };
    const s = await conversation({ recall: true });
    S.updateFilter({ whose: 'all' });
    await C.start('preview');
    expect((await confirm(C.runSelection())).messages).toBe('both');
    expect(new Set(s.fake.messageActions.map(a => a.how))).toEqual(new Set(['recall', 'delete']));
    const auto = C.start('auto');
    await until(() => !!S.confirmDialog.peek());
    expect(S.confirmDialog.peek()!.messages).toBe('both');
    S.confirmDialog.peek()!.resolve(false);
    await auto;
  });

  it('asks about each selection, not only the first', async () => {
    S.settings.value = { ...S.settings.peek(), confirm: true };
    const s = await open(['likes', 'posts']);
    await C.start('preview');
    const of = (c: Category) => S.run.found.items.filter(f => f.item.category === c).map(f => f.item.key);
    const posts = of('posts');
    C.tickAll(false, posts);
    expect((await confirm(C.runSelection())).lists).toMatchObject([{ source: { id: 'likes' }, count: 20 }]);
    C.tickAll(true, posts);
    expect((await confirm(C.runSelection())).lists).toMatchObject([{ source: { id: 'posts' }, count: posts.length }]);
    expect(s.fake.left('posts')).toEqual([]);
  });

  it('unticks what the filters now leave alone, once, and says so', async () => {
    const s = await open(['following']);
    await C.start('preview');
    const [first, second] = S.run.found.items.map(f => f.item);
    C.openPreview();
    expect(S.run.preview.value).toMatchObject({ changed: false });
    S.ui.view.value = 'form';
    S.updateFilter({ keepAccounts: 'https://vm.tiktok.com/ZMabc/' });
    C.openPreview();
    expect(S.ui.view.value).toBe('form');
    expect(S.toasts.value.at(-1)?.text).toContain('vm.tiktok.com');
    S.updateFilter({ keepAccounts: `@${first.author!.username}` });
    C.openPreview();
    expect([S.ui.view.value, S.run.unticked.has(first.key), S.run.unticked.has(second.key), S.run.preview.value?.changed]).toEqual(['results', true, false, true]);
    // Ticked again by the user: it stays so.
    C.toggleTick(first.key);
    C.openPreview();
    expect(S.run.unticked.has(first.key)).toBe(false);
    C.toggleTick(first.key);
    await C.runSelection();
    expect(s.fake.left('following')).toEqual([first.id]);
  });
});

describe('a preview already partly removed', () => {
  it('still keeps the most recent ones, counted as they are now', async () => {
    const s = await open(['likes'], { size: 12 });
    await C.start('preview');
    const keys = S.run.found.items.map(f => f.item.key);
    C.tickAll(false, keys.filter((_, k) => ![0, 1, 4].includes(k)));
    await C.runSelection();
    expect(s.fake.left('likes')).toHaveLength(9);
    C.tickAll(true);
    S.updateFilter({ keepNewest: 3 });
    C.openPreview();
    // Left: 2, 3, 5, 6… The three most recent ones are 2, 3 and 5.
    expect(keys.filter(k => S.run.unticked.has(k))).toEqual([keys[2], keys[3], keys[5]]);
    await C.runSelection();
    expect(s.fake.left('likes').map(id => `likes:${id}`)).toEqual([keys[2], keys[3], keys[5]]);
  });

  it('does not count among the most recent ones those a block took out of the list', async () => {
    const s = await open(['following', 'followers'], { size: 12, followerRemoval: false });
    S.form.options.value = { ...S.form.options.peek(), blockFollowers: true };
    await C.start('preview');
    C.tickAll(false);
    C.tickAll(true, S.run.found.items.filter(f => f.item.category === 'followers' && f.item.relation === 'mutual').map(f => f.item.key));
    await C.runSelection();
    // Blocking them ended my own follow too, though the preview still shows it.
    const recent = s.fake.left('following').slice(0, 3);
    expect(S.run.found.items.filter(f => f.item.category === 'following').length).toBeGreaterThan(s.fake.left('following').length);
    C.tickAll(true);
    S.updateFilter({ keepNewest: 3 });
    C.openPreview();
    await C.runSelection();
    expect(s.fake.left('following')).toEqual(recent);
  });

  it('does not count a follower who is gone but stayed blocked either', async () => {
    const s = await open(['followers'], { size: 10, followerRemoval: false });
    S.form.options.value = { ...S.form.options.peek(), blockFollowers: true };
    await C.start('preview');
    const all = S.run.found.items.map(f => f.item);
    C.tickAll(false, all.slice(1).map(i => i.key));
    const act = s.bridge.act.bind(s.bridge);
    s.bridge.act = async (item, action) => {
      await act(item, action);
      throw new CleanError('fatal', 'STILL_BLOCKED', 'STILL_BLOCKED');
    };
    await C.runSelection();
    s.bridge.act = act;
    C.tickAll(true);
    S.updateFilter({ keepNewest: 1 });
    C.openPreview();
    await C.runSelection();
    expect(s.fake.left('followers')).toEqual([all[1].id]);
  });

  it('gets back, in their place, those that were not removed after all', async () => {
    const s = await open(['sounds'], { size: 60 });
    S.settings.value = { ...S.settings.peek(), maxAttempts: 1 };
    await C.start('preview');
    const all = S.run.found.items.map(f => f.item);
    C.tickAll(false, all.slice(15).map(i => i.key));
    const post = s.fake.http.post;
    let sent = 0;
    s.fake.http.post = async (url, o) => (++sent > 3 ? { statusCode: 0 } : post(url, o));
    // The last two, checked one by one, are only tried once TikTok is trusted no more.
    await C.runSelection();
    const left = new Set(s.fake.left('sounds'));
    expect(all.filter(i => !left.has(i.id))).toEqual(all.slice(0, 3));
    expect(S.run.stats.value).toMatchObject({ removed: 3, failed: 12 });
    expect(S.run.found.items.map(f => f.item.id)).toEqual(all.slice(3).map(i => i.id));
    expect(S.run.failed.items.map(f => f.item.id).sort()).toEqual(all.slice(3, 15).map(i => i.id).sort());
    expect(S.archive.items.map(r => [r.key, !!r.uncertain]).sort()).toEqual(all.slice(0, 15).map((i, k) => [i.key, k > 2]).sort());
    // They are really gone the next time: one copy each, sure of itself.
    s.fake.http.post = post;
    const again = C.reviewFailed();
    await until(() => S.run.review.items.length === 12 && C.canDecide());
    await C.decideRest('proposed');
    await again;
    expect(S.archive.items.map(r => [r.key, !!r.uncertain]).sort()).toEqual(all.slice(0, 15).map(i => [i.key, false]).sort());
    expect(S.run.found.items.map(f => f.item.id)).toEqual(all.slice(15).map(i => i.id));
  });
});

describe('"keep the most recent" on a preview already partly removed', () => {
  const only = (keys: string[]) => (C.tickAll(false), C.tickAll(true, keys));
  /** The rest of the preview, except the most recent of each list. */
  const restBut = (n: number) => {
    C.tickAll(true);
    S.updateFilter({ keepNewest: n });
    C.openPreview();
    return C.runSelection();
  };

  it('does not count what may have gone without an answer', async () => {
    const s = await open(['comments'], { size: 12 });
    S.settings.value = { ...S.settings.peek(), maxAttempts: 1 };
    await C.start('preview');
    const first = S.run.found.items[0].item.key;
    only([first]);
    const post = s.fake.http.post;
    s.fake.http.post = async (u, o) => {
      await post(u, o);
      throw new TypeError('Failed to fetch');
    };
    await C.runSelection();
    s.fake.http.post = post;
    expect(S.archive.items.map(r => [r.key, r.uncertain])).toEqual([[first, true]]);
    const recent = s.fake.left('comments').slice(0, 3);
    await restBut(3);
    expect(s.fake.left('comments')).toEqual(recent);
  });

  it('still counts the accounts I follow whose follow nothing ended', async () => {
    const s = await open(['following', 'followers'], { size: 24 });
    S.form.options.value = { ...S.form.options.peek(), blockFollowers: true };
    await C.start('preview');
    only(S.run.found.items.filter(f => f.item.category === 'followers').map(f => f.item.key));
    await C.runSelection();
    // TikTok accepted: nobody had to be blocked.
    expect(s.fake.requests.some(r => r.url.includes('block'))).toBe(false);
    expect(s.fake.left('following')).toHaveLength(24);
    await restBut(3);
    expect(s.fake.left('following')).toHaveLength(3);
  });
});

describe('followers removed by blocking them', () => {
  it('counts the accounts I follow again: some of those follows ended', async () => {
    const s = await open(['followers'], { size: 12, followerRemoval: false });
    S.form.options.value = { ...S.form.options.peek(), blockFollowers: true };
    S.tiktok.counts.value = { following: { n: 12, more: false } };
    await C.start('preview');
    await C.runSelection();
    const left = s.fake.left('following').length;
    expect(left).toBeLessThan(12);
    await until(() => (S.tiktok.counts.value.following as { n: number }).n === left, 'never counted again');
  });

  it('keeps in the archive who stayed blocked, until it is settled', async () => {
    const s = await open(['followers'], { size: 10, followerRemoval: false });
    S.form.options.value = { ...S.form.options.peek(), blockFollowers: true };
    await C.start('preview');
    const [a, b, ...others] = S.run.found.items.map(f => f.item);
    C.tickAll(false, others.map(i => i.key));
    const act = s.bridge.act.bind(s.bridge);
    s.bridge.act = async (i, action) => {
      await act(i, action);
      const why = i.id === a.id ? 'STILL_BLOCKED' : 'MAYBE_BLOCKED';
      throw new CleanError('fatal', why, why);
    };
    await C.runSelection();
    const marks = () => S.archive.items.map(r => [r.key, r.uncertain, r.blocked]);
    expect(marks()).toEqual([[a.key, undefined, 'yes'], [b.key, true, 'maybe']]);
    s.bridge.act = async () => 'remove';
    // No new copies: those already there are the ones to set right.
    S.settings.value = { ...S.settings.peek(), archive: false };
    const again = C.reviewFailed();
    await choose('remove');
    await choose('remove');
    await again;
    expect(marks()).toEqual([[a.key, undefined, undefined], [b.key, undefined, undefined]]);
  });
});

describe('a list TikTok stops giving', () => {
  it('is never shown as done, nor as empty', async () => {
    const s = await open(['likes'], { size: 70 });
    const get = s.fake.http.get;
    const cut = (from: number) => (s.fake.http.get = async (...a) => (a[0].includes('favorite') && Number(a[1]!.query!.cursor) >= from ? { statusCode: 5 } : get(...a)));
    cut(1);
    S.tiktok.counts.value = { likes: { n: 70, more: false } };
    await C.start('preview');
    expect(S.run.preview.value).toMatchObject({ unread: 1 });
    expect(S.run.found.items).toHaveLength(30);
    expect(percentDone()).toBeCloseTo(3000 / 70);
    cut(0);
    await C.start('preview');
    expect(S.run.preview.value).toMatchObject({ unread: 1 });
    expect(S.run.found.items).toHaveLength(0);
    expect(percentDone()).toBeLessThan(100);
  });
});

describe('the archive', () => {
  it('holds exactly what was removed, saying how', async () => {
    const s = await open(['likes'], { size: 9, failEvery: 4, failStatus: 5 });
    await C.start('preview');
    await C.runSelection();
    expect(S.run.stats.value).toMatchObject({ removed: 7, failed: 2 });
    expect(archived()).toHaveLength(7);
    const failed = S.run.failed.items.map(f => f.item);
    expect(failed.map(i => i.id)).toEqual(s.fake.left('likes'));
    expect(archived().some(a => failed.some(i => a.startsWith(i.key)))).toBe(false);
    const again = C.reviewFailed();
    await choose('remove');
    await choose('keep');
    await again;
    expect(archived()).toHaveLength(8);
    expect(S.archive.items.map(r => r.id)).toEqual(S.archive.items.map(r => r.id).sort());
  });

  it('says a message was removed for me only when it was, and the log too', async () => {
    const s = await open(['messages'], { size: 0, recallWithin: 100 });
    S.form.options.value = { ...S.form.options.peek(), recall: true, recallOrForMe: true };
    s.fake.openConversation(s.fake.conversations[0].id);
    S.tiktok.conversation.value = await s.bridge.messages.openSource();
    await C.start('preview');
    await C.runSelection();
    const recalled = S.run.stats.value!.recalled;
    const forMe = S.run.stats.value!.forMeOnly;
    expect(recalled).toBeGreaterThan(0);
    expect(forMe).toBeGreaterThan(0);
    expect(archived().filter(a => a.endsWith('recall'))).toHaveLength(recalled);
    expect(archived().filter(a => a.endsWith('remove'))).toHaveLength(forMe);
    expect(S.logs.items.filter(l => l.key === 'log.forMeOnlyTotal')).toEqual([expect.objectContaining({ level: 'warn', params: { n: forMe } })]);
    S.tiktok.conversation.value = null;
  });

  it('claims nothing about a sound taken back, even when its copy dates from an earlier try', async () => {
    const s = await open(['sounds'], { size: 60 });
    S.settings.value = { ...S.settings.peek(), maxAttempts: 1 };
    await C.start('preview');
    const all = S.run.found.items.map(f => f.item);
    const only = (...items: typeof all) => (C.tickAll(false), C.tickAll(true, items.map(i => i.key)), C.runSelection());
    const act = s.bridge.act.bind(s.bridge);
    s.bridge.act = async () => Promise.reject(new CleanError('retry', 'NETWORK', 'NETWORK'));
    await only(all[0]);
    s.bridge.act = act;
    // No more copies: the only one is that of the first try.
    S.settings.value = { ...S.settings.peek(), archive: false };
    await only(all[1], all[2], all[3]);
    s.fake.http.post = async () => ({ statusCode: 0 });
    await only(all[0]);
    expect(S.run.stats.value).toMatchObject({ removed: 0, failed: 1 });
    expect(S.archive.items.map(r => [r.key, r.uncertain])).toEqual([[all[0].key, true]]);
  });

  it('says a message only went for me, even when removing it for everyone was tried before', async () => {
    const s = await open(['messages'], { size: 0, recallWithin: 1e6 });
    S.form.options.value = { ...S.form.options.peek(), recall: true };
    s.fake.openConversation(s.fake.conversations[0].id);
    S.tiktok.conversation.value = await s.bridge.messages.openSource();
    await C.start('preview');
    C.tickAll(false, S.run.found.items.slice(1).map(f => f.item.key));
    const { item: message } = S.run.found.items[0];
    const act = s.bridge.act.bind(s.bridge);
    s.bridge.act = async () => Promise.reject(new CleanError('denied', 'NOT_REMOVED', 'NOT_REMOVED'));
    await C.runSelection();
    expect(S.archive.items.map(r => [r.key, r.action, r.uncertain])).toEqual([[message.key, 'recall', true]]);
    s.bridge.act = act;
    const again = C.reviewFailed();
    await choose('remove');
    await again;
    expect(S.archive.items.map(r => [r.key, r.action, r.uncertain])).toEqual([[message.key, 'remove', undefined]]);
    S.tiktok.conversation.value = null;
  });

  it('says when nobody knows whether it was removed, then settles it', async () => {
    const s = await open(['likes'], { size: 3 });
    const act = s.bridge.act.bind(s.bridge);
    const records = () => S.archive.items.map(r => `${r.key} ${r.uncertain ? 'maybe' : 'sure'}`);
    const during: string[][] = [];
    const doubt = async () => {
      during.push(records());
      throw new CleanError('denied', 'NOT_REMOVED', 'NOT_REMOVED');
    };
    s.bridge.act = doubt;
    await C.start('preview');
    const [a, b, c] = S.run.found.items.map(f => f.item);
    await C.runSelection();
    // Closing the tab at that moment leaves a copy that does not claim anything.
    expect(during[0]).toEqual([`${a.key} maybe`]);
    expect(records()).toEqual([a, b, c].map(i => `${i.key} maybe`));
    // Removed for good, kept, and found already gone.
    s.bridge.act = async (item, action) => (item.key === c.key ? Promise.reject(new CleanError('gone', 'GONE', 'GONE')) : act(item, action));
    const again = C.reviewFailed();
    await choose('remove');
    await choose('keep');
    await choose('remove');
    await again;
    expect(records().sort()).toEqual([`${a.key} sure`, `${b.key} maybe`, `${c.key} sure`].sort());
    // Refused later on: nothing new is claimed, and the doubt stays.
    s.bridge.act = async () => Promise.reject(new CleanError('denied', 'INVALID', 'INVALID'));
    S.run.failed.set([{ item: b, action: 'remove' }]);
    const last = C.reviewFailed();
    await choose('remove');
    await until(() => S.run.stats.value?.failed === 1);
    C.stop();
    await last;
    expect(records().filter(r => r.startsWith(b.key))).toEqual([`${b.key} maybe`]);
  });

  it('keeps a follower who is gone but stayed blocked, and names them', async () => {
    const s = await open(['followers'], { size: 6, followerRemoval: false });
    S.form.options.value = { ...S.form.options.peek(), blockFollowers: true };
    await C.start('preview');
    C.tickAll(false, S.run.found.items.slice(1).map(f => f.item.key));
    const { item: person } = S.run.found.items[0];
    const act = s.bridge.act.bind(s.bridge);
    s.bridge.act = async () => Promise.reject(new CleanError('fatal', 'STILL_BLOCKED', 'STILL_BLOCKED'));
    await C.runSelection();
    s.bridge.act = act;
    expect(archived()).toEqual([`${person.key} remove`]);
    expect(S.logs.items.find(l => l.key === 'log.stillBlocked')?.params).toEqual({ name: person.author!.username });
    // Unblocked at the next try: still one removal, so one copy.
    const again = C.reviewFailed();
    await choose('remove');
    await again;
    expect(S.run.stats.value).toMatchObject({ removed: 1 });
    expect(archived()).toEqual([`${person.key} remove`]);
  });
});

describe('the last look at the end of a review', () => {
  it('still carries out what is chosen meanwhile', async () => {
    const s = await open(['sounds'], { size: 12 }, { sleep: ms => tick(ms / 50) as Promise<void> });
    const post = s.fake.http.post;
    let refused = '';
    s.fake.http.post = async (url, o) => (o!.query!.musicId === refused ? { statusCode: 5 } : post(url, o));
    const review = C.start('manual');
    await until(() => S.run.review.items.length === 6 && C.canDecide());
    refused = S.run.review.items[4].item.id;
    for (let k = 0; k < 6; k++) await choose('remove');
    await until(() => S.run.stats.value!.processed === 6);
    expect(S.run.stats.value).toMatchObject({ removed: 5, failed: 1 });
    // The sounds removed on trust are being looked for: the one refused can still be tried again.
    expect(C.canDecide()).toBe(true);
    refused = '';
    C.goTo(4);
    C.decide('remove');
    await review;
    expect(s.fake.left('sounds')).toEqual([]);
    expect(S.run.stats.value).toMatchObject({ processed: 6, removed: 6, failed: 0 });
    expect(S.run.failed.items).toEqual([]);
  });
});

describe('failures', () => {
  it('not gone through yet are still there after a stop', async () => {
    await open(['likes'], { size: 6, failEvery: 1, failStatus: 5 });
    S.settings.value = { ...S.settings.peek(), maxAttempts: 1 };
    await C.start('preview');
    C.tickAll(false, S.run.found.items.slice(5).map(f => f.item.key));
    await C.runSelection();
    const failed = S.run.failed.items.map(f => f.item.key);
    expect(failed).toHaveLength(5);
    const again = C.reviewFailed();
    await choose('keep');
    await choose('remove');
    await until(() => S.run.stats.value?.failed === 1);
    C.stop();
    await again;
    expect(S.run.failed.items.map(f => f.item.key).sort()).toEqual(failed.slice(1).sort());
  });

  it('of the previous account never reach the next one', async () => {
    const a = await open(['likes'], { size: 1 });
    await C.start('preview');
    const b = await setup({ size: 3 });
    a.bridge.act = async () => {
      C.useBridge(b.bridge);
      S.run.results.clear();
      throw new CleanError('denied', 'NOT_REMOVED', 'NOT_REMOVED');
    };
    await C.runSelection();
    expect([S.run.failed.items, S.run.results.items]).toEqual([[], []]);
    // The copy stays with the account it belongs to.
    expect(S.archive.items.map(r => [r.owner, r.uncertain])).toEqual([[a.bridge.account().id, true]]);
  });

  it('found out late do not reach the next account either', async () => {
    const a = await open(['likes'], { size: 1 });
    await C.start('preview');
    const { item: one } = S.run.found.items[0];
    const b = await setup({ size: 3 });
    a.bridge.recheck = async all => {
      if (!all) return { back: [], unread: false };
      C.useBridge(b.bridge);
      S.run.results.clear();
      return { back: [one], unread: false };
    };
    await C.runSelection();
    expect([S.run.failed.items, S.run.results.items, S.run.found.items]).toEqual([[], [], []]);
    expect(S.archive.items.map(r => [r.owner, r.uncertain])).toEqual([[a.bridge.account().id, true]]);
  });
});

describe('starting', () => {
  it('leaves out the lists a filter can tell nothing about, and says so', async () => {
    const s = await open(['likes', 'sounds', 'following']);
    S.form.filter.value = { ...defaultFilter(), beforeDate: '2100-01-01' };
    expect(C.chosenSources().map(x => x.id)).toEqual(['likes']);
    S.tiktok.counts.value = { likes: { n: 20, more: false } };
    const starting = C.start('auto');
    await until(() => !!S.confirmDialog.peek());
    // How many will go is not known once filtered.
    expect(S.confirmDialog.peek()).toMatchObject({ word: true, leftOut: ['sounds', 'following'], lists: [{ count: null }] });
    S.confirmDialog.peek()!.resolve(true);
    await starting;
    expect(s.fake.left('likes')).toEqual([]);
    expect(s.fake.left('sounds')).toHaveLength(10);
    expect(s.fake.left('following')).toHaveLength(20);
  });

  it('says when a filter set for other lists changes nothing here', async () => {
    await open(['sounds']);
    S.form.filter.value = { ...defaultFilter(), beforeDate: '2020-01-01', keepNewest: 2 };
    expect(S.listsLeftOut()).toEqual([]);
    expect(S.filtersUnused()).toEqual(['dates']);
    const starting = C.start('auto');
    await until(() => !!S.confirmDialog.peek());
    expect(S.confirmDialog.peek()).toMatchObject({ unused: ['dates'], leftOut: [] });
    S.confirmDialog.peek()!.resolve(false);
    await starting;
    S.dropUnused();
    expect(S.form.filter.value).toEqual({ ...defaultFilter(), keepNewest: 2 });
    expect(S.filtersUnused()).toEqual([]);
  });

  it('refuses a name, a day or a number that would protect nothing', async () => {
    const s = await open(['likes']);
    const refused: [Partial<ItemFilter>, string][] = [
      [{ keepAccounts: 'Léa Moreau' }, 'Léa'], [{ afterDate: BAD_DAY }, t('filter.badDay')], [{ beforeDate: '0024-01-01' }, t('filter.badDay')],
      [{ keepNewest: BAD_NUMBER }, t('filter.badNumber')],
    ];
    for (const [filter, why] of refused) for (const mode of ['preview', 'auto', 'manual'] as const) {
      S.toasts.value = [];
      S.form.filter.value = { ...defaultFilter(), ...filter };
      await C.start(mode);
      expect(S.toasts.value.at(-1)?.text, why).toContain(why);
      expect(S.isActive.value).toBe(false);
    }
    expect(s.fake.left('likes')).toHaveLength(20);
    expect(s.fake.requests).toEqual([]);
  });

  it('leaves alone the conversation with an account never to be touched', async () => {
    const s = await open(['messages'], { size: 0, recallWithin: 1e6 });
    const { uniqueId } = s.fake.persons[0];
    s.fake.openConversation(s.fake.conversations[0].id);
    S.tiktok.conversation.value = await s.bridge.messages.openSource();
    await C.start('preview');
    expect(S.run.found.items.length).toBeGreaterThan(0);
    S.updateFilter({ keepAccounts: `@${uniqueId}` });
    expect([C.chosenSources(), S.listsLeftOut()]).toEqual([[], ['messages']]);
    C.openPreview();
    expect(S.run.unticked.size).toBe(S.run.found.items.length);
    await C.runSelection();
    expect(s.fake.messageActions).toEqual([]);
    S.tiktok.conversation.value = null;
  });

  it('counts the lists of the account logged in now, even while the previous one is being counted', async () => {
    const a = await open(['likes'], { size: 40 });
    S.tiktok.counts.value = {};
    let answer = () => {};
    const get = a.fake.http.get;
    a.fake.http.get = async (...x) => (await new Promise<void>(r => (answer = r)), get(...x));
    const old = C.loadCounts(['likes']);
    const b = await setup({ size: 3 });
    C.useBridge(b.bridge);
    S.tiktok.counts.value = {};
    await C.loadCounts(['likes']);
    answer();
    await old;
    expect(S.tiktok.counts.value).toEqual({ likes: { n: 3, more: false } });
  });

  it('goes no further when the account changed while the question was on screen', async () => {
    const a = await open(['likes']);
    const starting = C.start('auto');
    await until(() => !!S.confirmDialog.peek());
    const b = await setup({ size: 20 });
    C.useBridge(b.bridge);
    S.confirmDialog.peek()!.resolve(true);
    await starting;
    expect(a.fake.left('likes')).toHaveLength(20);
    expect(b.fake.left('likes')).toHaveLength(20);
  });
});
