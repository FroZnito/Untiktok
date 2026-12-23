/**
 * How to read and empty each list of the account. What is marked "site" is exactly what TikTok's
 * own buttons send. Saved sounds and followers have no button on the web: the request is worked out
 * from TikTok's own definitions, and checked by reading the list again until one is proven right.
 */

import { CleanError, toCleanError } from '../core/engine';
import type { Account, Category, Item, Person } from '../core/types';
import { sleep as realSleep, type Sleeper } from '../core/util';
import type { Client, Reply } from './client';
import { parseComment, parseDraft, parsePerson, parsePersonItem, parseSoundItem, parseVideo } from './parse';

export interface Page {
  items: Item[];
  /** Where the next page starts, or null at the end. */
  next: string | null;
  /** Size of the whole list, when TikTok says it. */
  total: number | null;
}

/** A follower blocked who did not (or may not have) come unblocked. */
type Held = 'STILL_BLOCKED' | 'MAYBE_BLOCKED';

/** What was found out about a request TikTok's site never sends (it may have several forms). */
export interface Trial {
  /** The form that works: an item left the list after that one alone… */
  works?: number;
  /** …this many times. */
  proofs: number;
  /** Removed with it since then, on trust: looked for together, once in a while. */
  unchecked: Item[];
  /** The one that seemed to work, although another had been accepted before it: tried first. */
  likely?: number;
  /** Items still listed after TikTok accepted to remove them, with the forms it accepted, by id. */
  accepted: Map<string, { item: Item; forms: Set<number> }>;
  /** Items (their id) for which something was sent without a clear answer: they may be gone. */
  doubts: Set<string>;
  /** Items in a row TikTok would not remove. */
  refused: number;
  /** Followers to unblock before anything else, by id. */
  held: Map<string, Held>;
}

export interface ListContext {
  client: Client;
  me: Account;
  trials: Map<ListCategory, Trial>;
  /** Followers: block then unblock when TikTok refuses a plain removal. */
  blockFollowers: boolean;
  /** Followers (their id) this run sent a block for: my own follow may have ended with theirs. */
  blocks: Set<string>;
  sleep?: Sleeper;
}

export interface List {
  /** Positions (30, 60…) rather than dates: what gets removed shifts what comes after. */
  positions?: boolean;
  read(ctx: ListContext, cursor: string, signal?: AbortSignal): Promise<Page>;
  remove(ctx: ListContext, item: Item): Promise<void>;
}

export type ListCategory = Exclude<Category, 'messages'>;

type Raw = Record<string, any>;
const array = (v: unknown): Raw[] => (Array.isArray(v) ? v : []);
const present = <T>(xs: (T | null)[]): T[] => xs.filter((x): x is T => x !== null);
const more = (v: unknown) => v === true || v === 1 || v === '1';
const total = (v: unknown): number | null => (typeof v === 'number' && v >= 0 ? v : null);

/** TikTok leaves the list out when it is empty: only its "no more" tells an empty list from a broken answer. */
function rows(reply: Reply, key: string, hasMore: unknown): Raw[] {
  const list = reply[key];
  if (Array.isArray(list)) return list;
  if (more(hasMore)) throw new CleanError('retry', 'EMPTY', 'EMPTY');
  return [];
}

const nextOf = (hasMore: unknown, cursor: unknown): string | null =>
  more(hasMore) && (typeof cursor === 'string' || typeof cursor === 'number') && String(cursor) !== '' ? String(cursor) : null;

/** Drafts expire: TikTok still lists them for a while, its own pages leave them out. */
const stillThere = (d: Raw) => !(Number(d.expire_time) > 0) || Number(d.expire_time) > Date.now();

/** Where an item's page starts and ends, to look for it again. */
const placed = (items: Item[], cursor: string, next: string | null) =>
  items.map(i => ({ ...i, ref: { ...i.ref, cursor, until: next ?? '' } }));

const videoList = (category: ListCategory, url: string, remove: List['remove'], positions = false): List => ({
  positions,
  async read(ctx, cursor, signal) {
    const r = await ctx.client.get(url, { secUid: ctx.me.secUid, count: 30, cursor, coverFormat: 2 }, signal);
    const next = nextOf(r.hasMore, r.cursor);
    return { items: placed(present(rows(r, 'itemList', r.hasMore).map(v => parseVideo(category, v))), cursor, next), next, total: total(r.total) };
  },
  remove,
});

/** Followers TikTok must refuse, without removing a single one, before plain removals are given up. */
const REFUSALS = 3;
/** Items that must leave the list before a request is trusted; then, they are looked for by so many at once. */
const PROOFS = 3;
const CHECK_EVERY = 10;

/** TikTok needs a moment to update a list: when to look at it again after a removal. */
const LOOKS = [800, 2000, 4000, 8000];

const pause = (ctx: ListContext, ms: number) => (ctx.sleep ?? realSleep)(ms);

/**
 * Those of these items that are still in their list. Reading starts where their page did, and goes
 * on to where that page ended: what was added since pushed them down, onto the next page.
 */
async function listed(list: List, ctx: ListContext, items: Item[]): Promise<Item[]> {
  const shown = new Set<string>();
  const pages = new Map(items.map(i => [`${i.ref.cursor}-${i.ref.until}`, i.ref]));
  for (const { cursor: start, until } of pages.values()) {
    for (let cursor = start ?? '0'; ;) {
      const page = await list.read(ctx, cursor);
      for (const i of page.items) shown.add(i.id);
      if (items.every(i => shown.has(i.id))) return items;
      // The cursors of these lists are dates: the older, the further down.
      if (page.next === null || page.next === cursor || (until && Number(page.next) <= Number(until))) break;
      cursor = page.next;
    }
  }
  return items.filter(i => shown.has(i.id));
}

const isListed = async (list: List, ctx: ListContext, item: Item) => (await listed(list, ctx, [item])).length > 0;

/** Those still there once TikTok has had the time to update the list. */
async function staying(list: List, ctx: ListContext, items: Item[]): Promise<Item[]> {
  let left = items;
  for (const wait of LOOKS) {
    await pause(ctx, wait);
    left = await listed(list, ctx, left);
    if (!left.length) break;
  }
  return left;
}

/** Whether it stays in its list. When that cannot be read, the doubt is remembered for the next try. */
async function stays(category: ListCategory, ctx: ListContext, item: Item): Promise<boolean> {
  const { doubts } = trialOf(ctx, category);
  doubts.add(item.id);
  try {
    const left = await staying(LISTS[category], ctx, [item]);
    doubts.delete(item.id);
    return left.length > 0;
  } catch (err) {
    const e = toCleanError(err);
    e.unsure = true;
    throw e;
  }
}

function trialOf(ctx: ListContext, category: ListCategory): Trial {
  const trial = ctx.trials.get(category) ?? { proofs: 0, unchecked: [], accepted: new Map(), doubts: new Set(), refused: 0, held: new Map() };
  ctx.trials.set(category, trial);
  return trial;
}

/** It is not in the list (any more): done if TikTok had accepted it before, or may have; already gone otherwise. */
function notListed(trial: Trial, item: Item) {
  const accepted = trial.accepted.delete(item.id);
  // Its list was only late: these removals do work.
  if (accepted) trial.refused = 0;
  if (!trial.doubts.delete(item.id) && !accepted) throw new CleanError('gone', 'GONE', 'GONE');
}

/** Nothing came back, or nothing clear: TikTok may have done it all the same. */
const unanswered = (e: CleanError) => /^(TIMEOUT|NETWORK|EMPTY|NO_STATUS|HTTP [235]\d\d)$/.test(e.status ?? '');

/** What a request TikTok does not understand gets: no error, only an empty answer or an HTTP 400. */
const unheard = (err: unknown) => err instanceof CleanError && err.kind === 'retry' && /^(EMPTY|HTTP 4\d\d)$/.test(err.status ?? '');

/** Sends a request that may be wrong. Not understood once may be an accident; twice, it is refused. */
async function sendTwice(ctx: ListContext, send: () => Promise<unknown>) {
  try {
    return void (await send());
  } catch (err) {
    if (!unheard(err)) throw err;
  }
  await pause(ctx, 2000);
  try {
    await send();
  } catch (err) {
    const e = unheard(err) ? new CleanError('denied', 'INVALID', 'INVALID') : toCleanError(err);
    // The first one was never clearly refused.
    e.unsure = true;
    throw e;
  }
}

/** Asks for the removal, and remembers it when nobody can tell whether it went through. */
async function ask(trial: Trial, item: Item, send: () => Promise<unknown>) {
  try {
    await send();
  } catch (err) {
    if (err instanceof CleanError && (err.unsure || unanswered(err))) trial.doubts.add(item.id);
    throw err;
  }
}

/**
 * Requests TikTok's site never sends: each form is tried until the item really leaves the list. Only
 * an item seen there before, and gone after one form alone, proves that this form works. Anything
 * else may have another cause: two forms accepted, or an item the user removed in the app.
 */
async function removeWith(category: ListCategory, ctx: ListContext, item: Item, forms: (() => Promise<unknown>)[]) {
  const trial = trialOf(ctx, category);
  try {
    // In doubt, only the list can tell: once it is gone, asking again only gets a refusal.
    const look = trial.works === undefined || trial.proofs < PROOFS || trial.doubts.has(item.id);
    if (look) return await removeAndLook(category, ctx, trial, item, forms);
    await ask(trial, item, forms[trial.works!]);
    trial.unchecked.push(item);
  } catch (err) {
    // TikTok said yes, or nothing clear, now or before: whatever went wrong since, it may well be gone.
    if (err instanceof CleanError && (trial.accepted.has(item.id) || trial.doubts.has(item.id))) err.unsure = true;
    throw err;
  }
}

async function removeAndLook(category: ListCategory, ctx: ListContext, trial: Trial, item: Item, forms: (() => Promise<unknown>)[]) {
  const list = LISTS[category];
  if (!(await isListed(list, ctx, item))) return notListed(trial, item);
  const order = trial.works !== undefined ? [trial.works]
    : forms.map((_, i) => i).sort((a, b) => Number(b === trial.likely) - Number(a === trial.likely));
  const { forms: accepted } = trial.accepted.get(item.id) ?? { forms: new Set<number>() };
  let refusal: CleanError | null = null;
  let said = false;
  for (const form of order) {
    try {
      await ask(trial, item, trial.works === undefined ? () => sendTwice(ctx, forms[form]) : forms[form]);
    } catch (err) {
      if (!(err instanceof CleanError) || err.kind !== 'denied') throw err;
      refusal = err;
      continue;
    }
    said = true;
    accepted.add(form);
    // Noted before looking: whatever happens next, this form was accepted for this item.
    trial.accepted.set(item.id, { item, forms: accepted });
    if ((await staying(list, ctx, [item])).length) continue;
    // Another one got no clear answer: it may be the one that worked.
    const doubt = trial.doubts.delete(item.id);
    trial.accepted.delete(item.id);
    trial.refused = 0;
    if (accepted.size > 1 || doubt) trial.likely = form;
    else if (trial.works === form) trial.proofs++;
    else Object.assign(trial, { works: form, proofs: 1 });
    return;
  }
  if (said) return distrust(trial, new CleanError('denied', 'NOT_REMOVED', 'NOT_REMOVED'));
  if (trial.doubts.has(item.id)) {
    if (!(await stays(category, ctx, item))) return;
    refusal!.unsure = false;
  }
  if (trial.works === undefined) trial.refused++;
  throw refusal!;
}

/** Accepted without effect: the request has to prove itself again. */
function distrust(trial: Trial, why: CleanError): never {
  Object.assign(trial, { likely: trial.works ?? trial.likely, works: undefined, proofs: 0 });
  trial.refused++;
  throw why;
}

/**
 * Looks for the items removed on trust (`all`: even when they are few). Those still there are given
 * back: they were said to be removed.
 */
export async function recheck(category: ListCategory, ctx: ListContext, all: boolean): Promise<Item[]> {
  const trial = trialOf(ctx, category);
  const items = trial.unchecked;
  if (!items.length || (!all && items.length < CHECK_EVERY)) return [];
  try {
    const left = await staying(LISTS[category], ctx, items);
    trial.unchecked = [];
    if (left.length) {
      const forms = new Set(trial.works === undefined ? [] : [trial.works]);
      for (const item of left) trial.accepted.set(item.id, { item, forms });
      Object.assign(trial, { likely: trial.works, works: undefined, proofs: 0 });
    }
    return left;
  } catch (err) {
    // The run is over: there will be no other time.
    if (all) trial.unchecked = [];
    throw err;
  }
}

/** One of the last items TikTok accepted to remove has left since: its list was only late. */
async function leftSince(category: ListCategory, ctx: ListContext, trial: Trial): Promise<boolean> {
  for (const { item } of [...trial.accepted.values()].slice(-REFUSALS)) {
    if (await isListed(LISTS[category], ctx, item)) continue;
    trial.accepted.delete(item.id);
    return true;
  }
  return false;
}

/** 1: block, 0: unblock. */
const setBlocked = (ctx: ListContext, item: Item, type: 0 | 1, patience?: number) =>
  ctx.client.post('/api/user/block/', { sec_user_id: item.ref.secUid, block_type: type, source: 3 }, undefined, patience);

/** Nobody may stay blocked: insists, then says it loudly. Until it is done, it comes first at each new try. */
async function unblock(ctx: ListContext, item: Item, held: Held) {
  const trial = trialOf(ctx, 'followers');
  trial.held.set(item.id, held);
  for (let attempt = 1; ; attempt++) {
    try {
      await setBlocked(ctx, item, 0);
      break;
    } catch {
      if (attempt >= 3) throw new CleanError('fatal', held, held);
      await pause(ctx, 3000 * attempt);
    }
  }
  trial.held.delete(item.id);
}

/** Blocking someone ends both follows; unblocking them right away leaves nothing else behind. */
async function blockAndUnblock(ctx: ListContext, item: Item) {
  const trial = trialOf(ctx, 'followers');
  let doubt: CleanError | null = null;
  try {
    // Given up early, it could still be carried out, after the unblocking: it is waited for much longer.
    await setBlocked(ctx, item, 1, 3);
  } catch (err) {
    doubt = toCleanError(err);
    // Refused, or not now: nothing was done.
    if (!unanswered(doubt)) throw doubt;
    await pause(ctx, 3000);
  }
  ctx.blocks.add(item.id);
  // Gone because of this, not of a plain removal accepted before: that proves nothing about those.
  trial.accepted.delete(item.id);
  await unblock(ctx, item, doubt ? 'MAYBE_BLOCKED' : 'STILL_BLOCKED');
  if (!doubt) return;
  if (doubt.status === 'TIMEOUT') {
    // Still on its way: nobody knows when, or whether, it will be carried out.
    trial.held.set(item.id, 'MAYBE_BLOCKED');
    throw new CleanError('fatal', 'MAYBE_BLOCKED', 'MAYBE_BLOCKED');
  }
  // Unblocked for sure. Whether the block had gone through, the list tells.
  if (!(await stays('followers', ctx, item))) return;
  ctx.blocks.delete(item.id);
  throw doubt;
}

const people = (category: 'following' | 'followers', scene: number, remove: List['remove']): List => ({
  async read(ctx, cursor, signal) {
    const r = await ctx.client.get('/api/user/list/', { scene, maxCursor: 0, minCursor: cursor, count: 30, secUid: ctx.me.secUid }, signal);
    const next = nextOf(r.hasMore, r.minCursor);
    return { items: placed(present(rows(r, 'userList', r.hasMore).map(u => parsePersonItem(category, u))), cursor, next), next, total: total(r.total) };
  },
  remove,
});

/** Usernames and pictures by account id (the comments only carry a name). */
export async function peopleById(client: Client, ids: string[], signal?: AbortSignal): Promise<Map<string, Person>> {
  const wanted = [...new Set(ids.filter(id => /^\d+$/.test(id)))];
  const found = new Map<string, Person>();
  if (!wanted.length) return found;
  const r = await client.get('/api/im/multi_user/', { aid: 1988, uids: wanted.join(',') }, signal);
  for (const [id, u] of Object.entries((r.userMap ?? {}) as Raw)) {
    const p = parsePerson({ ...(u as Raw), id });
    if (p) found.set(id, p);
  }
  return found;
}

export const LISTS: Record<ListCategory, List> = {
  // site
  reposts: videoList('reposts', '/api/repost/item_list/', (ctx, i) =>
    ctx.client.post('/tiktok/v1/upvote/delete', { item_id: i.id }).then(() => undefined), true),

  // site (2: take out of the favourites)
  favorites: videoList('favorites', '/api/user/collect/item_list/', (ctx, i) =>
    ctx.client.post('/api/item/collect/', { aid: 1988, itemId: i.id, action: 2, secUid: i.ref.authorSecUid }).then(() => undefined)),

  // site (0: unlike)
  likes: videoList('likes', '/api/favorite/item_list/', (ctx, i) =>
    ctx.client.post('/api/commit/item/digg/', { aweme_id: i.id, channel_id: 0, type: 0 }).then(() => undefined)),

  sounds: {
    async read(ctx, cursor, signal) {
      const r = await ctx.client.get('/api/user/collect/music_list/', { secUid: ctx.me.secUid, count: 30, cursor, coverFormat: 2 }, signal);
      const next = nextOf(r.hasMore, r.cursor);
      return { items: placed(present(rows(r, 'musicList', r.hasMore).map(parseSoundItem)), cursor, next), next, total: total(r.total) };
    },
    // No button on the web: same shape as the favourite videos.
    remove: (ctx, i) => removeWith('sounds', ctx, i, [2, 0].map(action => () =>
      ctx.client.post('/api/music/collect/', { aid: 1988, musicId: i.id, action }))),
  },

  comments: {
    positions: true,
    async read(ctx, cursor, signal) {
      // 20 at most: TikTok refuses more.
      const r = await ctx.client.get('/tiktok/comment/history/list/v1/', { offset: cursor, count: 20 }, signal);
      const list = rows(r, 'comment_list', r.has_more);
      // Nice to have (links, account filter): the comments are shown without it when it fails.
      const who = await peopleById(ctx.client, list.map(c => String(c.Item?.author?.uid ?? '')), signal).catch(err => {
        if (signal?.aborted) throw err;
        return new Map<string, Person>();
      });
      return { items: present(list.map(c => parseComment(c, who))), next: nextOf(r.has_more, r.offset), total: null };
    },
    // site
    remove: (ctx, i) => ctx.client.post('/api/comment/delete/', { cid: i.id }).then(() => undefined),
  },

  // site
  posts: videoList('posts', '/api/post/item_list/', (ctx, i) =>
    ctx.client.post('/api/aweme/delete/', { aweme_id: i.id, target: i.id, tt_csrf_token: ctx.client.csrfToken }).then(() => undefined)),

  drafts: {
    // Not known for sure: harmless if they turn out to be dates.
    positions: true,
    async read(ctx, cursor, signal) {
      const r = await ctx.client.get('/tiktok/creator/draft/list/v1/', { cursor, count: 20 }, signal);
      return {
        items: present(array(r.drafts).filter(stillThere).map(parseDraft)),
        next: nextOf(r.has_more, r.cursor),
        total: total(r.total_count),
      };
    },
    // site (TikTok Studio)
    remove: (ctx, i) => ctx.client.post('/tiktok/creator/draft/delete/v1/', { draft_id: i.id }, { draft_id: i.id }).then(() => undefined),
  },

  // site (type 0: unfollow)
  following: people('following', 21, (ctx, i) => ctx.client.post('/api/commit/follow/user/', {
    type: 0, action_type: 0, user_id: i.id, sec_user_id: i.ref.secUid, from: 18, channel_id: 0, from_pre: 0, fromWeb: 1,
  }).then(() => undefined)),

  // No button on the web either.
  followers: people('followers', 67, async (ctx, i) => {
    const trial = trialOf(ctx, 'followers');
    const held = trial.held.get(i.id);
    if (held) {
      await unblock(ctx, i, held);
      // Followed again since, they are at the top of the list, not where they were.
      i = { ...i, ref: { ...i.ref, cursor: '0' } };
      // Still there: the block never went through, or they did follow again.
      if (!(await stays('followers', ctx, i))) return;
    }
    // Several followers refused and none ever removed: asking first is pointless when blocking is allowed.
    if (ctx.blockFollowers && trial.refused >= REFUSALS && (await leftSince('followers', ctx, trial))) trial.refused = 0;
    if (!ctx.blockFollowers || trial.refused < REFUSALS) {
      try {
        return await removeWith('followers', ctx, i, [
          () => ctx.client.post('/api/commit/remove/', { user_id: i.id, sec_user_id: i.ref.secUid }),
        ]);
      } catch (err) {
        // TikTok said yes, now or before: the list may only be late.
        if (!(err instanceof CleanError) || err.kind !== 'denied' || trial.accepted.has(i.id)) throw err;
        if (!ctx.blockFollowers) throw trial.works === undefined && !err.unsure ? new CleanError('denied', 'NO_FOLLOWER_REMOVAL', 'NO_FOLLOWER_REMOVAL') : err;
      }
    }
    // Blocking someone who is no follower (any more) would end my own follow for nothing.
    if (trial.doubts.has(i.id)) {
      if (!(await stays('followers', ctx, i))) return;
    } else if (!(await isListed(LISTS.followers, ctx, i))) {
      return notListed(trial, i);
    }
    await blockAndUnblock(ctx, i);
  }),
};
