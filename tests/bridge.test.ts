import { describe, expect, it } from 'vitest';
import { createFakeTiktok } from '../dev/fakeTiktok';
import { CleanError } from '../src/core/engine';
import { CATEGORIES, type Category, type Item } from '../src/core/types';
import { checkReply, Client } from '../src/platform/client';
import type { ListCategory } from '../src/platform/lists';
import { messageError, readContent } from '../src/platform/messages';
import { parseComment, parseDraft, parseMedia, parsePersonItem, parseSoundItem, parseVideo, safeUrl, soundLink } from '../src/platform/parse';
import { accountInPage, connect, pinnedAtTop } from '../src/platform/tiktok';
import { item, makeSleep, page, setup, src, tick } from './helpers';

const LISTS = CATEGORIES.filter(c => c !== 'messages') as ListCategory[];
const readAll = async (s: Awaited<ReturnType<typeof setup>>, category: Category, between = async () => {}) => {
  const items: Item[] = [];
  await s.bridge.scan(src(category), p => void items.push(...p), between, new AbortController().signal);
  return items;
};
const errorOf = (p: Promise<unknown>) => p.then(() => null, e => e as CleanError);

describe('finding TikTok', () => {
  it('connects through the page’s own bundle, and knows the account', async () => {
    const { bridge } = await setup();
    expect(bridge.account()).toMatchObject({ username: 'compte.demo', displayName: 'Compte Démo', secUid: 'MS4wLjABAAAA-me' });
  });

  it('says when nobody is logged in, then connects once someone is', async () => {
    const fake = createFakeTiktok({ loggedOut: true, size: 1 });
    const root: Record<string, unknown> = {};
    fake.installInto(root);
    const said: string[] = [];
    const bridge = await connect(new AbortController().signal, p => {
      said.push(p);
      if (said.length === 3) fake.login(fake.me);
    }, { root, doc: page(), sleep: makeSleep().sleep });
    expect(said).toEqual(['loggedOut', 'loggedOut', 'loggedOut']);
    expect(bridge?.account().username).toBe('compte.demo');
  });

  it('says so when TikTok’s client is nowhere, and goes on looking until told to stop', async () => {
    const stop = new AbortController();
    const said: string[] = [];
    const looking = connect(stop.signal, p => {
      said.push(p);
      if (said.length === 2) stop.abort();
    }, { root: {}, doc: page(), sleep: makeSleep().sleep, every: 1000, giveUpAfter: 5000 });
    expect(await looking).toBeNull();
    expect(said).toEqual(['unsupported', 'unsupported']);
  });

  it('reads the account written in the page, and survives anything else', () => {
    expect(accountInPage(page({ uid: '1', secUid: 's' }))?.uid).toBe('1');
    expect(accountInPage({ getElementById: () => null })).toBeNull();
    expect(accountInPage({ getElementById: () => ({ textContent: '{oops' }) as unknown as HTMLElement })).toBeNull();
  });
});

describe('answers', () => {
  const kind = (raw: unknown) => {
    try {
      checkReply(raw);
      return 'ok';
    } catch (err) {
      return (err as CleanError).kind;
    }
  };
  it('are sorted out by their status', () => {
    expect([{ statusCode: 0 }, { status_code: 0 }, '', null, { statusCode: 8 }, { statusCode: 2150 }, { statusCode: 10000 }, { statusCode: -1 }, { statusCode: 10204 }, { statusCode: 5 }, { status_code: 777 }, { a: 1 }].map(kind))
      .toEqual(['ok', 'ok', 'retry', 'retry', 'session', 'retry', 'retry', 'retry', 'gone', 'denied', 'denied', 'fatal']);
  });

  it('that never come are given up, but not while a verification is on screen', async () => {
    let captcha = true;
    let answer: (v: unknown) => void = () => {};
    const http = { get: () => new Promise(r => (answer = r)), post: async () => ({}) };
    const client = new Client(http as never, () => captcha, 15);
    let settled = false;
    const reading = client.get('/x', {}).finally(() => (settled = true));
    await tick(80);
    expect(settled).toBe(false);
    answer({ statusCode: 0, ok: 1 });
    expect(await reading).toMatchObject({ ok: 1 });
    captcha = false;
    expect((await errorOf(client.get('/x', {})))?.message).toBe('TIMEOUT');
  });

  it('that fail as HTTP errors are told apart', async () => {
    const failing = (err: unknown) => new Client({ get: async () => Promise.reject(err), post: async () => Promise.reject(err) } as never, () => false, 1000);
    expect((await errorOf(failing({ status: 401 }).get('/x', {})))?.kind).toBe('session');
    expect((await errorOf(failing({ status: 429 }).post('/x', {})))?.kind).toBe('retry');
    expect((await errorOf(failing({ status: 403 }).post('/x', {})))?.kind).toBe('denied');
    expect((await errorOf(failing(new TypeError('Failed to fetch')).get('/x', {})))?.message).toBe('NETWORK');
  });
});

describe('reading the lists', () => {
  it('gets every item of every list, once, in order', async () => {
    const s = await setup();
    for (const c of LISTS) {
      const items = await readAll(s, c);
      expect(items.map(i => i.id), c).toEqual(s.fake.left(c));
      expect(items.map(i => i.rank), c).toEqual(items.map((_, i) => i));
      expect(items.every(i => i.category === c && i.key === `${c}:${i.id}`), c).toBe(true);
    }
  });

  it('counts them from the first page', async () => {
    const s = await setup();
    expect(await s.bridge.count('favorites')).toEqual({ n: 112, more: false });
    expect(await s.bridge.count('reposts')).toEqual({ n: 30, more: true });
    expect(await s.bridge.count('drafts')).toEqual({ n: 5, more: false });
    const empty = await setup({ size: 0 });
    for (const c of LISTS) expect(await empty.bridge.count(c), c).toEqual({ n: 0, more: false });
  });

  it('tries a page again when TikTok answers badly, then gives up', async () => {
    const s = await setup();
    const get = s.fake.http.get;
    let bad = 2;
    s.fake.http.get = async (...a) => (a[0].includes('repost') && bad-- > 0 ? '' : get(...a));
    expect(await readAll(s, 'reposts')).toHaveLength(70);
    bad = 100;
    expect((await errorOf(readAll(s, 'reposts')))?.message).toBe('EMPTY');
  });

  it('skips nothing when items go while it waits between two pages', async () => {
    const s = await setup({ size: 200 });
    const all = s.fake.left('reposts');
    const items: Item[] = [];
    // The user decides on ten of them each time the reading waits.
    let gone = 0;
    await s.bridge.scan(src('reposts'), p => void items.push(...p), async () => {
      for (const i of items.slice(gone, (gone += 10))) await s.bridge.act(i, 'remove');
    }, new AbortController().signal);
    // In order: no block of items was jumped over, to be found again in a later reading.
    expect(items.map(i => i.id)).toEqual(all);
  });

  it('does not give again what was just removed and still shows', async () => {
    const s = await setup({ lag: 50 });
    const [first, second] = await readAll(s, 'favorites');
    await s.bridge.act(first, 'remove');
    const again = await readAll(s, 'favorites');
    expect(again[0]).toMatchObject({ id: second.id, rank: 0 });
    expect(again.some(i => i.id === first.id)).toBe(false);
  });

  it('knows pinned posts, and does not count them among the latest', async () => {
    const s = await setup({ pinned: 2 });
    const posts = await readAll(s, 'posts');
    expect(posts.map(i => !!i.pinned)).toEqual(posts.map((_, k) => k < 2));
    expect(posts.slice(2).map(i => i.rank)).toEqual(posts.slice(2).map((_, k) => k));
    // Even when TikTok does not say it: older than what follows, at the top.
    const dated = (...days: number[]) => days.map(d => item(d, { createdAt: d * 86_400_000 }));
    expect([...pinnedAtTop(dated(3, 9, 8, 7))]).toEqual(['3']);
    expect([...pinnedAtTop(dated(9, 8, 7))]).toEqual([]);
    expect([...pinnedAtTop(dated(3, 4, 9, 8))]).toEqual(['3', '4']);
    expect([...pinnedAtTop([])]).toEqual([]);
  });

  it('gives something added meanwhile its real place, the first', async () => {
    const s = await setup();
    let added = '';
    const reposts = await readAll(s, 'reposts', async () => void (added ||= s.fake.add('reposts')));
    // The list moved: read again, or it was never seen.
    const late = reposts.find(i => i.id === added);
    expect(late?.rank ?? 0).toBe(0);
    let comment = '';
    const comments = await readAll(s, 'comments', async () => {
      if (comment) return;
      comment = s.fake.add('comments');
      await s.bridge.act((await readAll(s, 'comments')).at(-1)!, 'remove');
    });
    // A comment written since the reading began is not part of what was asked for.
    expect(comments.some(i => i.id === comment)).toBe(false);
  });

  it('plays what a comment is about, and asks for fresh addresses', async () => {
    const s = await setup({ expired: true });
    const comment = (await readAll(s, 'comments')).find(i => !i.unavailable)!;
    expect(comment.media).toBeNull();
    const media = await s.bridge.media(comment);
    expect(media!.video?.url ?? media!.images[0]).toMatch(/^https:\/\/cdn\.test\/(video|image)/);
    const repost = (await readAll(s, 'reposts')).find(i => i.kind === 'video' && !i.unavailable)!;
    expect(repost.media!.video!.url).toContain('expired');
    expect((await s.bridge.media(repost))!.video!.url).not.toContain('expired');
    const [sound] = await readAll(s, 'sounds');
    expect((await s.bridge.media(sound))?.sound?.title).toBe(sound.title);
  });
});

describe('removing', () => {
  it('takes out exactly the item asked for, from the right list', async () => {
    const s = await setup();
    for (const c of LISTS) {
      const victim = (await readAll(s, c))[3];
      const before = s.fake.left(c);
      expect(await s.bridge.act(victim, 'remove'), c).toBe('remove');
      expect(s.fake.left(c), c).toEqual(before.filter(id => id !== victim.id));
    }
    expect(s.fake.actions.map(a => a.list)).toEqual(LISTS);
  });

  it('finds which request removes a sound, then goes on with that one', async () => {
    const s = await setup({ soundAction: 0, lag: 1 });
    const sounds = await readAll(s, 'sounds');
    await s.bridge.act(sounds[0], 'remove');
    await s.bridge.act(sounds[1], 'remove');
    const sent = s.fake.requests.filter(r => r.url === '/api/music/collect/').map(r => r.query.action);
    expect(sent).toEqual([2, 0, 0]);
    expect(s.fake.left('sounds')).not.toContain(sounds[1].id);
  });

  it('is never sure of the wrong request because the list is late', async () => {
    for (const soundAction of [2, 0]) {
      for (const lag of [0, 1, 3, 4, 5, 7]) {
        const s = await setup({ soundAction, lag });
        const sounds = await readAll(s, 'sounds');
        for (const sound of sounds.slice(0, 4)) {
          const failed = await errorOf(s.bridge.act(sound, 'remove'));
          if (!failed) expect(s.fake.left('sounds'), `action ${soundAction}, lag ${lag}`).not.toContain(sound.id);
          else expect(failed.message).toBe('NOT_REMOVED');
        }
      }
    }
  });

  it('checks a request until it has proved itself three times, then ten removals at once', async () => {
    const s = await setup();
    const sounds = await readAll(s, 'sounds');
    const reads = async (n: number) => {
      const before = s.fake.requests.filter(r => r.method === 'GET').length;
      for (const sound of sounds.splice(0, n)) await s.bridge.act(sound, 'remove');
      return s.fake.requests.filter(r => r.method === 'GET').length - before;
    };
    expect(await reads(3)).toBeGreaterThanOrEqual(6);
    expect(await reads(9)).toBe(0);
    const look = async (all: boolean) => {
      const before = s.fake.requests.length;
      expect(await s.bridge.recheck(all)).toEqual({ back: [], unread: false });
      return s.fake.requests.length - before;
    };
    expect(await look(false)).toBe(0);
    expect(await reads(1)).toBe(0);
    // Ten sounds of the same page: one look is enough. At the end of a run, even one is looked for.
    expect(await look(false)).toBeLessThanOrEqual(2);
    expect(await reads(1)).toBe(0);
    expect(await look(false)).toBe(0);
    expect(await look(true)).toBeGreaterThan(0);
    expect(await look(true)).toBe(0);
  });

  it('finds out when a request that worked no longer does', async () => {
    const s = await setup({ size: 60 });
    const sounds = await readAll(s, 'sounds');
    for (const sound of sounds.splice(0, 3)) await s.bridge.act(sound, 'remove');
    const post = s.fake.http.post;
    s.fake.http.post = async () => ({ statusCode: 0 });
    // The first one still works: only the others come back.
    const some = sounds.splice(0, 10);
    s.fake.entries('sounds').find(e => e.id === some[0].id)!.removed = true;
    for (const sound of some) await s.bridge.act(sound, 'remove');
    expect(await s.bridge.recheck(false)).toEqual({ back: some.slice(1), unread: false });
    // It has to prove itself again: each one is checked.
    expect((await errorOf(s.bridge.act(sounds[1], 'remove')))?.message).toBe('NOT_REMOVED');
    s.fake.http.post = post;
    await s.bridge.act(sounds[0], 'remove');
    expect(s.fake.left('sounds')).not.toContain(sounds[0].id);
  });

  it('takes nothing for proof but an item it saw in the list just before', async () => {
    // Removed in the app meanwhile: TikTok says yes to anything, and the sound is no longer there.
    const s = await setup({ soundAction: null });
    const [a, b] = await readAll(s, 'sounds');
    s.fake.entries('sounds').find(e => e.id === a.id)!.removed = true;
    expect(await errorOf(s.bridge.act(a, 'remove'))).toMatchObject({ kind: 'gone' });
    expect(s.fake.requests.some(r => r.method === 'POST')).toBe(false);
    expect((await errorOf(s.bridge.act(b, 'remove')))?.message).toBe('NOT_REMOVED');
  });

  it('looks for an item further down when the list grew meanwhile', async () => {
    const s = await setup({ followerRemoval: 'ignored' });
    const followers = await readAll(s, 'followers');
    // The last one of the first page: each new follower pushes it onto the next one.
    for (let i = 0; i < 40; i++) s.fake.add('followers');
    expect((await errorOf(s.bridge.act(followers[29], 'remove')))?.message).toBe('NOT_REMOVED');
  });

  it('is told apart from an answer that is late: a removal being checked takes its time', async () => {
    const s = await setup({ soundAction: 0 });
    const seen: boolean[] = [];
    const get = s.fake.http.get;
    s.fake.http.get = (...a) => (seen.push(s.bridge.blocked()), get(...a));
    const [sound] = await readAll(s, 'sounds');
    seen.length = 0;
    await s.bridge.act(sound, 'remove');
    expect(seen.length).toBeGreaterThan(0);
    expect(seen.every(Boolean)).toBe(true);
    expect(s.bridge.blocked()).toBe(false);
  });

  it('never claims a sound is gone when it is still there', async () => {
    const s = await setup({ soundAction: null });
    const [sound] = await readAll(s, 'sounds');
    expect((await errorOf(s.bridge.act(sound, 'remove')))?.message).toBe('NOT_REMOVED');
  });

  it('blocks and unblocks a follower only when allowed to', async () => {
    const s = await setup({ followerRemoval: false });
    const [a, b, c, d] = await readAll(s, 'followers');
    expect((await errorOf(s.bridge.act(a, 'remove')))?.message).toBe('NO_FOLLOWER_REMOVAL');
    expect(s.fake.requests.some(r => r.url.includes('block'))).toBe(false);
    s.bridge.options.blockFollowers = true;
    await s.bridge.act(b, 'remove');
    expect(s.fake.left('followers')).not.toContain(b.id);
    expect(s.fake.left('following')).not.toContain(b.id);
    expect([...s.fake.blocked]).toEqual([]);
    // Refused for several of them: no longer asked for each follower.
    await s.bridge.act(c, 'remove');
    await s.bridge.act(d, 'remove');
    expect(s.fake.requests.filter(r => r.url === '/api/commit/remove/')).toHaveLength(3);
    expect(s.fake.left('followers')).not.toContain(d.id);
  });

  it('blocks nobody because the list is late', async () => {
    const s = await setup({ lag: 5 });
    s.bridge.options.blockFollowers = true;
    const some = (await readAll(s, 'followers')).slice(0, 8);
    // Accepted, but still listed: said as it is, without blocking on top.
    for (const f of some) {
      const failed = await errorOf(s.bridge.act(f, 'remove'));
      if (failed) expect(failed.message).toBe('NOT_REMOVED');
    }
    expect(s.fake.left('followers')).not.toEqual(expect.arrayContaining([some[7].id]));
    expect(s.fake.requests.some(r => r.url.includes('block'))).toBe(false);
  });

  it('blocks only once plain removals have done nothing for several followers', async () => {
    const s = await setup({ followerRemoval: 'ignored' });
    s.bridge.options.blockFollowers = true;
    const [a, b, c, d] = await readAll(s, 'followers');
    for (const f of [a, b, c]) expect((await errorOf(s.bridge.act(f, 'remove')))?.message).toBe('NOT_REMOVED');
    expect(s.fake.requests.some(r => r.url.includes('block'))).toBe(false);
    await s.bridge.act(d, 'remove');
    expect(s.fake.left('followers')).not.toContain(d.id);
    expect([...s.fake.blocked]).toEqual([]);
  });

  it('goes on trying plain removals after one follower is refused', async () => {
    const s = await setup();
    const [a, b, c] = await readAll(s, 'followers');
    await s.bridge.act(a, 'remove');
    const post = s.fake.http.post;
    s.fake.http.post = async () => ({ statusCode: 5 });
    expect((await errorOf(s.bridge.act(b, 'remove')))?.message).toBe('INVALID');
    s.fake.http.post = post;
    await s.bridge.act(c, 'remove');
    expect(s.fake.left('followers')).not.toContain(c.id);
  });

  it('insists on unblocking, and says it loudly when it cannot', async () => {
    const s = await setup({ followerRemoval: false });
    s.bridge.options.blockFollowers = true;
    const [a] = await readAll(s, 'followers');
    const post = s.fake.http.post;
    s.fake.http.post = async (url, o) => (url.includes('block') && o!.query!.block_type === 0 ? '' : post(url, o));
    expect(await errorOf(s.bridge.act(a, 'remove'))).toMatchObject({ kind: 'fatal', message: 'STILL_BLOCKED' });
  });

  it('unblocks even when TikTok never said whether it blocked', async () => {
    const s = await setup({ followerRemoval: false });
    s.bridge.options.blockFollowers = true;
    const [a, b, c] = await readAll(s, 'followers');
    const post = s.fake.http.post;
    let unblocks = true;
    // The block goes through, but its answer gets lost.
    s.fake.http.post = async (url, o) => {
      if (!url.includes('block')) return post(url, o);
      const blocking = o!.query!.block_type === 1;
      if (!blocking && !unblocks) return '';
      const r = await post(url, o);
      return blocking ? '' : r;
    };
    // The list says it went through: done, and not left blocked.
    expect(await s.bridge.act(a, 'remove')).toBe('remove');
    expect([...s.fake.blocked]).toEqual([]);
    unblocks = false;
    expect(await errorOf(s.bridge.act(b, 'remove'))).toMatchObject({ kind: 'fatal', message: 'MAYBE_BLOCKED' });
    expect([...s.fake.blocked]).toEqual([b.id]);
    // Refused outright: nothing was done, so there is nothing to undo.
    s.fake.http.post = async (url, o) => (url.includes('block') ? { statusCode: 5 } : post(url, o));
    const before = s.fake.requests.length;
    expect(await errorOf(s.bridge.act(c, 'remove'))).toMatchObject({ kind: 'denied' });
    expect(s.fake.requests.slice(before).some(r => r.url.includes('block'))).toBe(false);
  });

  it('waits for a block that takes its time, and names whoever may be blocked later', async () => {
    const s = await setup({ followerRemoval: false }, {}, { requestTimeout: 40 });
    s.bridge.options.blockFollowers = true;
    const [a, b] = await readAll(s, 'followers');
    const post = s.fake.http.post;
    const late = (ms: number) => (s.fake.http.post = async (url, o) => {
      if (url.includes('block') && o!.query!.block_type === 1) await tick(ms);
      return post(url, o);
    });
    late(70);
    expect(await s.bridge.act(a, 'remove')).toBe('remove');
    expect([...s.fake.blocked]).toEqual([]);
    late(200);
    expect(await errorOf(s.bridge.act(b, 'remove'))).toMatchObject({ kind: 'fatal', message: 'MAYBE_BLOCKED' });
    await tick(150);
    expect([...s.fake.blocked]).toEqual([b.id]);
    // Tried again: unblocking comes first, and there is nothing else left to do.
    s.fake.http.post = post;
    expect(await s.bridge.act(b, 'remove')).toBe('remove');
    expect([...s.fake.blocked]).toEqual([]);
  });

  it('unblocks first when a follower who stayed blocked is tried again', async () => {
    for (const lost of [false, true]) {
      const s = await setup({ followerRemoval: false });
      s.bridge.options.blockFollowers = true;
      const [a, b] = await readAll(s, 'followers');
      const post = s.fake.http.post;
      s.fake.http.post = async (url, o) => {
        if (!url.includes('block')) return post(url, o);
        if (o!.query!.block_type === 0) return { statusCode: 2150 };
        const r = await post(url, o);
        return lost ? '' : r;
      };
      expect((await errorOf(s.bridge.act(a, 'remove')))?.message).toBe(lost ? 'MAYBE_BLOCKED' : 'STILL_BLOCKED');
      expect((await errorOf(s.bridge.act(a, 'remove')))?.message).toBe(lost ? 'MAYBE_BLOCKED' : 'STILL_BLOCKED');
      s.fake.http.post = post;
      expect(await s.bridge.act(a, 'remove')).toBe('remove');
      expect([...s.fake.blocked]).toEqual([]);
      await s.bridge.act(b, 'remove');
      expect([...s.fake.blocked]).toEqual([]);
    }
  });

  it('finishes with a follower it unblocked, when the block had not gone through', async () => {
    const s = await setup({ followerRemoval: false });
    s.bridge.options.blockFollowers = true;
    const [a] = await readAll(s, 'followers');
    const post = s.fake.http.post;
    s.fake.http.post = async (url, o) => (url.includes('block') ? '' : post(url, o));
    expect((await errorOf(s.bridge.act(a, 'remove')))?.message).toBe('MAYBE_BLOCKED');
    s.fake.http.post = post;
    expect(await s.bridge.act(a, 'remove')).toBe('remove');
    expect(s.fake.left('followers')).not.toContain(a.id);
    expect([...s.fake.blocked]).toEqual([]);
  });

  it('keeps the doubt when the list cannot tell whether a block went through', async () => {
    const s = await setup({ followerRemoval: false });
    s.bridge.options.blockFollowers = true;
    const [a] = await readAll(s, 'followers');
    const { post, get } = s.fake.http;
    let blocked = false;
    s.fake.http.post = async (url, o) => {
      const r = await post(url, o);
      if (!url.includes('block') || o!.query!.block_type === 0) return r;
      blocked = true;
      throw new TypeError('lost');
    };
    s.fake.http.get = async (...x) => (blocked ? { statusCode: 2150 } : get(...x));
    expect(await errorOf(s.bridge.act(a, 'remove'))).toMatchObject({ kind: 'retry', message: 'TOO_OFTEN', unsure: true });
    expect([...s.fake.blocked]).toEqual([]);
  });

  it('comes back later when TikTok finds the blocking too fast: nobody was blocked', async () => {
    const s = await setup({ followerRemoval: false });
    s.bridge.options.blockFollowers = true;
    const [a] = await readAll(s, 'followers');
    const post = s.fake.http.post;
    const blocks: unknown[] = [];
    s.fake.http.post = async (url, o) => (url.includes('block') ? (blocks.push(o!.query!.block_type), { statusCode: 2150 }) : post(url, o));
    expect(await errorOf(s.bridge.act(a, 'remove'))).toMatchObject({ kind: 'retry', message: 'TOO_OFTEN' });
    expect(blocks).toEqual([1]);
  });

  it('blocks nobody who is already gone, however many were refused', async () => {
    const s = await setup({ followerRemoval: false });
    s.bridge.options.blockFollowers = true;
    const [a, b, c, d] = await readAll(s, 'followers');
    for (const f of [a, b, c]) await s.bridge.act(f, 'remove');
    s.fake.entries('followers').find(e => e.id === d.id)!.removed = true;
    expect(await errorOf(s.bridge.act(d, 'remove'))).toMatchObject({ kind: 'gone' });
    expect(s.fake.left('following')).toContain(d.id);
  });

  it('does not take its own blocking for a proof that plain removals work', async () => {
    const s = await setup({ followerRemoval: 'ignored' });
    s.bridge.options.blockFollowers = true;
    const [a, b, c] = await readAll(s, 'followers');
    for (const f of [a, b, c]) expect((await errorOf(s.bridge.act(f, 'remove')))?.message).toBe('NOT_REMOVED');
    for (const f of [a, b, c]) expect(await s.bridge.act(f, 'remove')).toBe('remove');
  });

  it('ends no follow for nothing when a removal was accepted, then refused', async () => {
    // Its list is late, and the check could not be read: the follower is gone, but nobody knows yet.
    const s = await setup({ lag: 3 });
    s.bridge.options.blockFollowers = true;
    const [a] = await readAll(s, 'followers');
    const { post, get } = s.fake.http;
    let sent = 0;
    s.fake.http.post = async (url, o) => (url.includes('/remove/') && sent++ ? { statusCode: 5 } : post(url, o));
    s.fake.http.get = async (...x) => (sent === 1 ? { statusCode: 2150 } : get(...x));
    expect(await errorOf(s.bridge.act(a, 'remove'))).toMatchObject({ message: 'TOO_OFTEN', unsure: true });
    s.fake.http.get = get;
    expect(await errorOf(s.bridge.act(a, 'remove'))).toMatchObject({ kind: 'denied', unsure: true });
    expect(s.fake.requests.some(r => r.url.includes('block'))).toBe(false);
    expect(s.fake.left('following')).toContain(a.id);
  });

  it('remembers that TikTok had said yes, whatever happens to the check', async () => {
    for (const answer of [{ statusCode: 2150 }, { statusCode: 10000 }, '', { statusCode: 8 }]) {
      const s = await setup();
      const [a] = await readAll(s, 'sounds');
      const get = s.fake.http.get;
      s.fake.http.get = async (...x) => (s.fake.left('sounds').includes(a.id) ? get(...x) : answer);
      expect(await errorOf(s.bridge.act(a, 'remove')), JSON.stringify(answer)).toMatchObject({ unsure: true });
      s.fake.http.get = get;
      expect(await s.bridge.act(a, 'remove')).toBe('remove');
    }
  });

  it('takes a request that is never understood for a refusal: the next way is tried', async () => {
    for (const answer of ['', 400]) {
      const reply = () => (answer === '' ? Promise.resolve('') : Promise.reject({ status: answer }));
      const s = await setup({ soundAction: 0 });
      const [sound] = await readAll(s, 'sounds');
      const post = s.fake.http.post;
      s.fake.http.post = async (url, o) => (url.includes('/remove/') || o!.query!.action === 2 ? reply() : post(url, o));
      expect(await s.bridge.act(sound, 'remove')).toBe('remove');
      const [a, b] = await readAll(s, 'followers');
      expect((await errorOf(s.bridge.act(a, 'remove')))?.message).toBe('NO_FOLLOWER_REMOVAL');
      s.bridge.options.blockFollowers = true;
      expect(await s.bridge.act(b, 'remove')).toBe('remove');
      expect(s.fake.left('followers')).not.toContain(b.id);
    }
  });

  it('blocks nobody when a request without an answer did the job', async () => {
    const s = await setup();
    s.bridge.options.blockFollowers = true;
    const [a, b] = await readAll(s, 'followers');
    const post = s.fake.http.post;
    s.fake.http.post = async (url, o) => (await post(url, o), '');
    expect(await s.bridge.act(a, 'remove')).toBe('remove');
    // Not understood by accident, once: sent again.
    let sent = 0;
    s.fake.http.post = async (url, o) => (sent++ ? post(url, o) : '');
    expect(await s.bridge.act(b, 'remove')).toBe('remove');
    expect(s.fake.requests.some(r => r.url.includes('block'))).toBe(false);
    expect(s.fake.left('followers')).not.toEqual(expect.arrayContaining([a.id]));
  });
});

describe('removing without a clear answer', () => {
  const isRemoval = (url: string) => url.includes('/remove/') || url.includes('/music/');
  /** A follower I follow too: blocking them would end that. */
  const mutualOf = (s: Awaited<ReturnType<typeof setup>>, items: Item[]) => items.find(i => s.fake.left('following').includes(i.id))!;
  const blocks = (s: Awaited<ReturnType<typeof setup>>) => s.fake.requests.filter(r => r.url.includes('block')).length;

  it('gives the list the time to say it was done, before blocking or giving up', async () => {
    for (const lag of [1, 2, 3]) {
      const s = await setup({ lag });
      s.bridge.options.blockFollowers = true;
      const [sound] = await readAll(s, 'sounds');
      const follower = mutualOf(s, await readAll(s, 'followers'));
      const post = s.fake.http.post;
      s.fake.http.post = async (url, o) => {
        const r = await post(url, o);
        return isRemoval(url) ? '' : r;
      };
      expect(await s.bridge.act(sound, 'remove'), `lag ${lag}`).toBe('remove');
      expect(await s.bridge.act(follower, 'remove'), `lag ${lag}`).toBe('remove');
      expect([blocks(s), s.fake.left('following').includes(follower.id)]).toEqual([0, true]);
    }
  });

  it('blocks nobody who is no follower any more, even once removals are trusted', async () => {
    for (const lost of [false, true]) {
      const s = await setup({ lag: lost ? 2 : 0 });
      s.bridge.options.blockFollowers = true;
      const all = await readAll(s, 'followers');
      for (const f of all.slice(0, 3)) await s.bridge.act(f, 'remove');
      const mutual = mutualOf(s, all.slice(3));
      const post = s.fake.http.post;
      let answered = !lost;
      s.fake.http.post = async (url, o) => {
        if (isRemoval(url) && !s.fake.left('followers').includes(mutual.id)) return { statusCode: 5 };
        const r = await post(url, o);
        if (answered) return r;
        answered = true;
        throw new TypeError('lost');
      };
      if (lost) {
        // Removed, but nobody knows; then refused, as there is nothing left to remove.
        expect(await errorOf(s.bridge.act(mutual, 'remove'))).toMatchObject({ kind: 'retry', unsure: true });
        expect(await s.bridge.act(mutual, 'remove')).toBe('remove');
      } else {
        s.fake.entries('followers').find(e => e.id === mutual.id)!.removed = true;
        expect(await errorOf(s.bridge.act(mutual, 'remove'))).toMatchObject({ kind: 'gone' });
      }
      expect([blocks(s), s.fake.left('following').includes(mutual.id)]).toEqual([0, true]);
    }
  });

  it('keeps the doubt of the first way when the second one fails', async () => {
    const s = await setup();
    const [sound] = await readAll(s, 'sounds');
    const post = s.fake.http.post;
    s.fake.http.post = async (url, o) => (o!.query!.action === 0 ? { statusCode: 2150 } : (await post(url, o), ''));
    expect(await errorOf(s.bridge.act(sound, 'remove'))).toMatchObject({ message: 'TOO_OFTEN', unsure: true });
    // Not there any more: it was us.
    expect(await s.bridge.act(sound, 'remove')).toBe('remove');
  });

  it('settles with the list a removal without an answer, once removals are trusted', async () => {
    for (const list of ['sounds', 'followers'] as const) for (const then of ['refused', 'empty']) {
      const s = await setup({ size: 90 });
      const all = await readAll(s, list);
      for (const i of all.slice(0, 3)) await s.bridge.act(i, 'remove');
      const post = s.fake.http.post;
      s.fake.http.post = async (url, o) => {
        // Nothing left to remove: refused, or not answered.
        if (!s.fake.left(list).includes(all[3].id)) return then === 'refused' ? { statusCode: 5 } : '';
        await post(url, o);
        throw new TypeError('lost');
      };
      expect(await errorOf(s.bridge.act(all[3], 'remove'))).toMatchObject({ kind: 'retry', unsure: true });
      expect(await s.bridge.act(all[3], 'remove'), `${list} ${then}`).toBe('remove');
      // Those who come next are trusted as before.
      s.fake.http.post = post;
      const reads = s.fake.requests.filter(r => r.method === 'GET').length;
      await s.bridge.act(all[4], 'remove');
      expect(s.fake.requests.filter(r => r.method === 'GET')).toHaveLength(reads);
    }
  });

  it('does not block twice someone a block without an answer has removed, while the list is late', async () => {
    const s = await setup({ size: 90, followerRemoval: false, lag: 2 });
    s.bridge.options.blockFollowers = true;
    const all = await readAll(s, 'followers');
    // Refused often enough: from now on, blocking comes first.
    for (const f of all.slice(0, 3)) await s.bridge.act(f, 'remove');
    const { post, get } = s.fake.http;
    let unreadable = false;
    s.fake.http.post = async (url, o) => {
      const r = await post(url, o);
      if (!url.includes('block') || o!.query!.block_type !== 1) return r;
      unreadable = true;
      return '';
    };
    s.fake.http.get = async (url, o) => (unreadable ? { statusCode: 5 } : get(url, o));
    expect(await errorOf(s.bridge.act(all[3], 'remove'))).toMatchObject({ unsure: true });
    unreadable = false;
    const before = blocks(s);
    expect(await s.bridge.act(all[3], 'remove')).toBe('remove');
    expect(blocks(s)).toBe(before);
  });

  it.each([5, 45])('removes a follower who came back after staying blocked (they were number %i)', async at => {
    const s = await setup({ size: 90, followerRemoval: false });
    s.bridge.options.blockFollowers = true;
    const a = (await readAll(s, 'followers'))[at];
    const post = s.fake.http.post;
    s.fake.http.post = async (url, o) => (url.includes('block') && o!.query!.block_type === 0 ? { statusCode: 5 } : post(url, o));
    expect((await errorOf(s.bridge.act(a, 'remove')))?.message).toBe('STILL_BLOCKED');
    s.fake.http.post = post;
    // Unblocked by the user from their profile; then they followed again.
    s.fake.blocked.delete(a.id);
    // The latest follower now.
    Object.assign(s.fake.lists.followers.find(e => e.id === a.id)!, { removed: false, at: Date.now() + 1000 });
    s.fake.lists.followers.sort((x, y) => y.at - x.at);
    expect(await s.bridge.act(a, 'remove')).toBe('remove');
    expect(s.fake.left('followers')).not.toContain(a.id);
    expect([...s.fake.blocked]).toEqual([]);
  });
});

describe('messages', () => {
  const open = async (over = {}) => {
    const s = await setup({ size: 24, ...over });
    const conv = s.fake.conversations[0];
    s.fake.openConversation(conv.id);
    return { ...s, conv, source: (await s.bridge.messages.openSource())! };
  };
  const read = async (s: Awaited<ReturnType<typeof open>>) => {
    const items: Item[] = [];
    await s.bridge.scan(s.source, p => void items.push(...p), async () => {}, new AbortController().signal);
    return items;
  };

  it('only knows the conversation open in TikTok, by the name of the other person', async () => {
    const s = await setup({ size: 24 });
    expect(await s.bridge.messages.openSource()).toBeNull();
    s.fake.openConversation(s.fake.conversations[0].id);
    expect(await s.bridge.messages.openSource()).toMatchObject({ category: 'messages', name: s.fake.persons[0].nickname, username: s.fake.persons[0].uniqueId });
    s.fake.openConversation(s.fake.conversations[4].id);
    const group = await s.bridge.messages.openSource();
    expect(group?.name).toBe('Vacances 🏖️');
    expect(group?.username).toBeUndefined();
    // A name that cannot be read is not the same as nobody.
    const get = s.fake.http.get;
    s.fake.http.get = async (url, o) => (url.includes('multi_user') ? { statusCode: 2150 } : get(url, o));
    s.fake.openConversation(s.fake.conversations[2].id);
    expect((await s.bridge.messages.openSource())?.username).toBeNull();
  });

  it('reads the whole conversation, newest first, without TikTok’s notices', async () => {
    const s = await open();
    const items = await read(s);
    const all = s.fake.messagesOf(s.conv.id).filter(m => m.type !== 1);
    expect(items.map(i => i.id)).toEqual(all.map(m => m.serverId));
    expect(new Set(items.map(i => i.id)).size).toBe(items.length);
    const theirs = items.find(i => !i.mine)!;
    expect(theirs.author?.name).toBe(s.fake.persons[0].nickname);
    // A picture's address chosen by the sender is never used: the video is asked for by its id.
    expect(items.some(i => i.videoId)).toBe(true);
    expect(items.every(i => i.cover === null)).toBe(true);
  });

  it('removes for everyone when TikTok agrees, for me otherwise, and says which', async () => {
    const s = await open({ recallWithin: 160 });
    s.bridge.options.recallOrForMe = true;
    const mine = (await read(s)).filter(i => i.mine);
    const old = mine.at(-1)!;
    expect(await s.bridge.act(mine[0], 'recall')).toBe('recall');
    expect(await s.bridge.act(old, 'recall')).toBe('remove');
    s.bridge.options.recallOrForMe = false;
    const refused = await errorOf(s.bridge.act(mine.at(-2)!, 'recall'));
    expect(refused).toMatchObject({ kind: 'denied', message: 'RECALL_REFUSED message too old (7196)' });
    expect(s.fake.messageActions.map(a => `${a.how}:${a.result}`)).toEqual(['recall:ok', 'recall:refused', 'delete:ok', 'recall:refused']);
    expect(await s.bridge.act(mine[1], 'remove')).toBe('remove');
    // The next reading no longer shows any of them.
    const left = (await read(s)).map(i => i.id);
    expect(left).not.toContain(mine[0].id);
    expect(left).not.toContain(old.id);
  });

  it('misses none of those TikTok’s page loads meanwhile, and leaves the ones sent meanwhile', async () => {
    const s = await open({ size: 100 });
    const all = s.fake.messagesOf(s.conv.id).concat();
    const items: Item[] = [];
    const sent: string[] = [];
    let turn = 0;
    await s.bridge.scan(s.source, p => void items.push(...p), async () => {
      if (turn++ % 2 === 0) s.fake.scrollUp(s.conv.id);
      if (turn === 2) sent.push(s.fake.say(s.conv.id));
    }, new AbortController().signal);
    const real = s.fake.messagesOf(s.conv.id).filter(m => m.type !== 1 && !sent.includes(m.serverId));
    expect(all.length).toBeLessThan(real.length);
    expect(items.map(i => i.id).sort()).toEqual(real.map(m => m.serverId).sort());
    expect(new Set(items.map(i => i.id)).size).toBe(items.length);
  });

  it('are asked for in vain: for me only is never done unless allowed', async () => {
    const s = await open({ recallWithin: 0 });
    const mine = (await read(s)).filter(i => i.mine);
    expect(await errorOf(s.bridge.act(mine.at(-1)!, 'recall'))).toMatchObject({ kind: 'denied', status: 'RECALL_REFUSED' });
    expect(s.fake.messageActions.map(a => a.how)).toEqual(['recall']);
  });

  it('are removed for me only when TikTok refused that very message, and nothing else', async () => {
    const s = await open({ recallWithin: 1e6 });
    s.bridge.options.recallOrForMe = true;
    const mine = (await read(s)).filter(i => i.mine);
    const answer = (code: number, text = '') => ({ type: code, message: 'x', args: { resp: { status_code: code, error_desc: text } } });
    const cases: [object, object][] = [
      [answer(429), { kind: 'retry', message: 'TOO_OFTEN' }],
      [{ type: 429, message: 'demotion enabled' }, { kind: 'retry', message: 'TOO_OFTEN' }],
      [{ type: 1008, message: 'request timeout' }, { kind: 'retry', message: 'NETWORK' }],
      [answer(500, 'oops'), { kind: 'retry', message: 'oops (500)' }],
      [answer(16), { kind: 'retry' }],
      [answer(200005), { kind: 'session' }],
      [{ type: 1007, message: 'token' }, { kind: 'session' }],
      [{ type: 1012, message: 'not implemented' }, { kind: 'fatal', message: 'not implemented (1012)' }],
    ];
    for (const [err, expected] of cases) {
      s.fake.messageErrors.push(err);
      expect(await errorOf(s.bridge.act(mine[0], 'recall')), JSON.stringify(err)).toMatchObject(expected);
    }
    expect(s.fake.messageActions.every(a => a.how === 'recall')).toBe(true);
    // Accepted, although the page finds something missing in the answer.
    s.fake.messageErrors.push({ type: -1, message: 'no response body', args: { resp: { status_code: 0 } } });
    expect(await s.bridge.act(mine[0], 'recall')).toBe('recall');
    s.fake.messageErrors.push(answer(17, 'recall timeout'));
    expect(await s.bridge.act(mine[1], 'recall')).toBe('remove');
    expect(messageError(new TypeError('x is undefined'))).toMatchObject({ kind: 'fatal', unsure: false });
    // Something broke on TikTok's side: the message may be gone all the same.
    expect(messageError(answer(500))).toMatchObject({ kind: 'retry', unsure: true });
    expect(messageError(answer(17))).toMatchObject({ kind: 'denied', unsure: false });
  });

  it('understands what a message holds', () => {
    expect(readContent(7, '{"text":"salut"}')).toEqual({ text: 'salut', videoId: null });
    expect(readContent(8, '{"itemId":"7300000000000000000","content_name":"Vidéo"}')).toEqual({ text: 'Vidéo', videoId: '7300000000000000000' });
    expect(readContent(8, '{"itemId":"../../x"}')).toEqual({ text: '', videoId: null });
    expect(readContent(1802, 'not json')).toEqual({ text: '', videoId: null });
    expect(readContent(7, 'null')).toEqual({ text: '', videoId: null });
  });
});

describe('turning answers into items', () => {
  it('only accepts safe addresses', () => {
    expect([safeUrl('https://a.b/c'), safeUrl('blob:x'), safeUrl('http://a.b'), safeUrl('javascript:alert(1)'), safeUrl('data:text/html,x'), safeUrl(undefined)])
      .toEqual(['https://a.b/c', 'blob:x', null, null, null, null]);
  });

  it('survives holes in what TikTok sends', () => {
    expect([parseVideo('likes', {}), parseSoundItem({}), parseComment({}, new Map()), parsePersonItem('following', {}), parseDraft({}), parseMedia({})]).toEqual([null, null, null, null, null, null]);
    expect(parseVideo('likes', { id: '1' })).toMatchObject({ unavailable: true, author: null, media: null });
    expect(parseComment({ Cid: '1', GroupId: '2', Item: { status: { is_delete: true } } }, new Map())).toMatchObject({ unavailable: true, videoId: null });
  });

  it('makes links that lead to the right page', () => {
    expect(soundLink('Été à la mer ☀️ (remix)', '12')).toBe('https://www.tiktok.com/music/ete-a-la-mer-remix-12');
    expect(soundLink('音楽', '12')).toBe('https://www.tiktok.com/music/sound-12');
    expect(parseVideo('likes', { id: '5', author: { uniqueId: 'a.b' }, imagePost: { images: [{ imageURL: { urlList: ['https://x/1.jpg'] } }] } }))
      .toMatchObject({ kind: 'photo', link: 'https://www.tiktok.com/@a.b/photo/5', cover: 'https://x/1.jpg' });
  });

  it('leaves out the drafts that have expired', async () => {
    const s = await setup();
    const get = s.fake.http.get;
    s.fake.http.get = async (...a) => {
      const r = await get(...a) as { drafts?: { expire_time: number }[] };
      if (r.drafts) r.drafts[0].expire_time = Date.now() - 1000;
      return r;
    };
    expect(await readAll(s, 'drafts')).toHaveLength(4);
  });
});
