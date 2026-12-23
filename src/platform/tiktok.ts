/** The bridge to TikTok's page: finds the account, reads the lists and removes what the engine asks. */

import { addedSince, CleanError, type CleanApi, type Mark } from '../core/engine';
import { IRREVERSIBLE } from '../core/filters';
import type { Account, Action, Category, Item, Media, Person, Source } from '../core/types';
import { AbortedError, sleep as realSleep, throwIfAborted, type Sleeper } from '../core/util';
import { Client, httpFinder, requestWebpack, type RawUser, type SiteHttp, type WebpackRequire } from './client';
import { LISTS, peopleById, recheck, type ListCategory, type ListContext, type Page, type Trial } from './lists';
import { messageFinder, Messages, type MessageServices } from './messages';
import { parseMedia, parseSoundItem, safeUrl } from './parse';

/** The account written in the page TikTok served (nothing there when logged out). */
export function accountInPage(doc: Pick<Document, 'getElementById'>): RawUser | null {
  try {
    const data = JSON.parse(doc.getElementById('__UNIVERSAL_DATA_FOR_REHYDRATION__')?.textContent ?? 'null');
    return data?.__DEFAULT_SCOPE__?.['webapp.app-context']?.user ?? null;
  } catch {
    return null;
  }
}

export function toAccount(u: RawUser | null): Account | null {
  if (!u?.uid || !u.secUid) return null;
  return {
    id: String(u.uid), secUid: u.secUid, username: u.uniqueId ?? '', displayName: u.nickName || u.uniqueId || '',
    avatarUrl: u.avatarUri?.map(safeUrl).find(x => x) ?? null,
  };
}

/** TikTok's verification is on screen: only the user can solve it. */
export function captchaShown(doc: Document = document): boolean {
  for (const el of doc.querySelectorAll<HTMLElement>('[class*="captcha" i], [id*="captcha" i]')) {
    const box = el.getBoundingClientRect();
    if (box.width > 80 && box.height > 80 && getComputedStyle(el).visibility !== 'hidden') return true;
  }
  return false;
}

export interface BridgeOptions {
  /** Messages: when TikTok refuses to remove one for everyone, remove it for me. */
  recallOrForMe: boolean;
  /** Followers: block then unblock when a plain removal is refused. */
  blockFollowers: boolean;
}

export interface BridgeDeps {
  sleep?: Sleeper;
  blocked?: () => boolean;
  messageServices?: () => MessageServices | null;
  requestTimeout?: number;
}

/** Tries for one page of a list, and the time before each new one. */
const PAGE_RETRIES = [2000, 6000, 20_000];
/** Whole readings in a row that bring nothing new before a moving list is considered read. */
const QUIET_PASSES = 2;
/** How long TikTok may go on showing something it removed. Later, it was put back. */
const LINGER = 5 * 60_000;

/** A cursor that counts items (30, 60…), or null when it is something else (a date, an id). */
const positionOf = (cursor: string) => (/^\d{1,9}$/.test(cursor) ? Number(cursor) : null);

const newestFirst = (items: Item[]) => items.every((x, k) => k === 0 || x.createdAt <= items[k - 1].createdAt);

/**
 * Posts pinned to the profile: TikTok lists them first, whatever their date. They say so; any other
 * one at the top that is older than what follows is taken for one too.
 */
export function pinnedAtTop(items: Item[]): Set<string> {
  const pinned = new Set(items.filter(i => i.pinned).map(i => i.id));
  for (let k = 0; k < items.length - 1; k++) {
    if (pinned.has(items[k].id)) continue;
    if (!items.slice(k + 1).some(i => i.createdAt > items[k].createdAt)) break;
    pinned.add(items[k].id);
  }
  return pinned;
}

/**
 * Where a list stands, from its first page: the date of its latest item. When that page does not tell
 * (no dates, an order of its own), it is this very moment.
 */
function markOf(category: Category, { items, next }: Page, pinned: Set<string> | null): Mark {
  const ids = new Set(items.map(i => i.id));
  if (!items.length && next === null) return { at: -1, ids };
  const now = Date.now();
  // A post scheduled for later has the date it will be out: that says nothing of the others.
  const dates = items.map(i => i.createdAt).filter(at => category !== 'posts' || at <= now);
  const latest = Math.max(0, ...dates);
  // Drafts are dated by their last change, and nothing says TikTok lists them by it: one further down
  // may have been changed after those of the first page.
  const told = latest > 0 && category !== 'drafts' && newestFirst(items.filter(i => !pinned?.has(i.id)));
  return { at: told ? latest : Math.max(now, latest), ids };
}

export interface Count {
  n: number;
  /** There are more than that (TikTok does not say how many). */
  more: boolean;
}

export class TikTokBridge implements CleanApi {
  options: BridgeOptions = { recallOrForMe: false, blockFollowers: false };
  /** Followers (their id) a block was sent for: my own follow may have ended with theirs. */
  readonly blocks = new Set<string>();
  readonly messages: Messages;
  private readonly client: Client;
  private readonly sleep: Sleeper;
  private readonly isBlocked: () => boolean;
  private readonly trials = new Map<ListCategory, Trial>();
  /** A removal is on its way, checks included. Each request has its own limit: the whole has none. */
  private removing = false;
  /** Removals sent to each list, whatever came out of them. */
  private readonly sent = new Map<Category, number>();
  /** What was removed, and when: TikTok may go on showing it for a while. */
  private readonly removed = new Map<string, number>();
  private readonly people = new Map<string, Person>();

  constructor(http: SiteHttp, private readonly me: Account, deps: BridgeDeps = {}) {
    this.sleep = deps.sleep ?? realSleep;
    this.isBlocked = deps.blocked ?? (() => false);
    this.client = new Client(http, this.isBlocked, deps.requestTimeout);
    this.messages = new Messages(deps.messageServices ?? (() => null), (ids, signal) => this.whoIs(ids, signal), () => ({
      id: me.id, name: me.displayName, username: me.username, avatar: me.avatarUrl, verified: false,
    }));
  }

  account(): Account {
    return this.me;
  }

  /** The account TikTok's client uses right now: null once logged out. */
  liveUser(): RawUser | null {
    return this.client.user;
  }

  blocked(): boolean {
    return this.removing || this.isBlocked();
  }

  private get context(): ListContext {
    return {
      client: this.client, me: this.me, trials: this.trials, blockFollowers: this.options.blockFollowers, blocks: this.blocks, sleep: this.sleep,
    };
  }

  /** Removed a moment ago, and still in TikTok's answers. */
  private lingers(item: Item): boolean {
    return Date.now() - (this.removed.get(item.key) ?? -Infinity) < LINGER;
  }

  private async whoIs(ids: string[], signal?: AbortSignal): Promise<Map<string, Person>> {
    const missing = ids.filter(id => id && !this.people.has(id));
    if (missing.length) for (const [id, p] of await peopleById(this.client, missing, signal)) this.people.set(id, p);
    return this.people;
  }

  /** How many items a list holds, from its first page. */
  async count(category: ListCategory, signal?: AbortSignal): Promise<Count> {
    const page = await LISTS[category].read(this.context, '0', signal);
    if (page.total !== null && (page.total > 0 || !page.items.length)) return { n: page.total, more: false };
    return { n: page.items.length, more: page.next !== null };
  }

  // ---- reading ----

  /** Only for what nobody can put back: what the user writes or posts during a run must not go with the rest. */
  async mark(source: Source, signal: AbortSignal): Promise<Mark | null> {
    if (source.category === 'messages') return this.messages.mark(source);
    if (!IRREVERSIBLE.includes(source.category)) return null;
    const page = await this.readPage(source.category, '0', signal);
    return markOf(source.category, page, source.category === 'posts' ? pinnedAtTop(page.items) : null);
  }

  async scan(source: Source, onPage: (items: Item[]) => Promise<void> | void, between: () => Promise<void>, signal: AbortSignal, since: Mark | null = null) {
    if (source.category === 'messages') return this.messages.scan(source, onPage, between, signal, since);
    const category = source.category;
    const list = LISTS[category];
    const seen = new Set<string>();
    const sent = () => this.sent.get(category) ?? 0;
    /** Where the list stood when the run, or this reading, began. Undefined: still to be looked for. */
    let mark = since ?? (IRREVERSIBLE.includes(category) ? undefined : null);

    for (let quiet = 0; quiet < QUIET_PASSES; ) {
      const sentAtStart = sent();
      const seenAtStart = seen.size;
      // What this reading found in the list so far: an item's rank is how many come before it. Counted
      // anew each time, so that something added meanwhile is the most recent, as it should be.
      const listed = new Set<string>();
      let lingering = false;
      let cursor = '0';
      for (;;) {
        const sentBefore = sent();
        const page = await this.readPage(category, cursor, signal);
        const pinned = category === 'posts' && cursor === '0' ? pinnedAtTop(page.items) : null;
        if (mark === undefined) mark = markOf(category, page, pinned);
        const fresh: Item[] = [];
        /** Read by position: its place now, should the cursor have come back to what was already read. */
        let place = (list.positions ? positionOf(cursor) : null) ?? Infinity;
        for (const item of page.items) {
          if (this.lingers(item)) {
            lingering = true;
            continue;
          }
          const rank = Math.min(listed.size, place++);
          const isPinned = item.pinned || pinned?.has(item.id);
          if (!isPinned) listed.add(item.id);
          if (seen.has(item.id)) continue;
          seen.add(item.id);
          if (mark && addedSince(mark, item.id, item.createdAt)) continue;
          fresh.push({ ...item, rank, ...(isPinned ? { pinned: true } : {}) });
        }
        await onPage(fresh);
        if (page.next === null || page.next === cursor) break;
        await between();
        throwIfAborted(signal);
        // What was removed since this page was read (the wait included) pulled the rest up by as much.
        const next = list.positions ? positionOf(page.next) : null;
        cursor = next === null ? page.next : String(Math.max(0, next - (sent() - sentBefore)));
      }
      // Read by position, a list can only be trusted if it did not move meanwhile: nothing removed, and
      // nothing removed earlier still showing (TikTok takes a while). Otherwise items may have slipped
      // past: read it again, until that brings nothing new.
      if (!list.positions || (sent() === sentAtStart && !lingering)) return;
      quiet = seen.size > seenAtStart ? 0 : quiet + 1;
      await between();
      throwIfAborted(signal);
    }
  }

  private async readPage(category: ListCategory, cursor: string, signal: AbortSignal): Promise<Page> {
    for (let attempt = 0; ; attempt++) {
      try {
        return await LISTS[category].read(this.context, cursor, signal);
      } catch (err) {
        if (!(err instanceof CleanError) || err.kind !== 'retry' || attempt >= PAGE_RETRIES.length) throw err;
        await this.sleep(PAGE_RETRIES[attempt], signal);
      }
    }
  }

  // ---- removing ----

  async act(item: Item, action: Action): Promise<Action> {
    this.sent.set(item.category, (this.sent.get(item.category) ?? 0) + 1);
    if (item.category === 'messages') return this.messages.act(item, action, this.options.recallOrForMe);
    this.removing = true;
    try {
      await LISTS[item.category].remove(this.context, item);
    } finally {
      this.removing = false;
    }
    this.removed.set(item.key, Date.now());
    return 'remove';
  }

  async recheck(all: boolean): Promise<{ back: Item[]; unread: boolean }> {
    const back: Item[] = [];
    let unread = false;
    for (const category of this.trials.keys()) {
      try {
        back.push(...await recheck(category, this.context, all));
      } catch {
        unread = true;
      }
    }
    for (const item of back) this.removed.delete(item.key);
    return { back, unread };
  }

  // ---- playing ----

  /** Fresh addresses to play an item: asked for when there are none yet, or when they expired. */
  async media(item: Item, signal?: AbortSignal): Promise<Media | null> {
    if (item.category === 'sounds') {
      // Without a language, TikTok answers 400.
      const r = await this.client.get('/api/music/detail/', { musicId: item.id, language: 'en' }, signal);
      const info = r.musicInfo as Record<string, unknown> | undefined;
      return info ? parseSoundItem(info)?.media ?? null : null;
    }
    if (!item.videoId) return null;
    const r = await this.client.get('/api/item/detail/', { itemId: item.videoId }, signal);
    const struct = (r.itemInfo as { itemStruct?: Record<string, unknown> } | undefined)?.itemStruct;
    return struct ? parseMedia(struct) : null;
  }
}

// ---- finding TikTok ------------------------------------------------------------------------------------

export type Problem = 'loggedOut' | 'unsupported';

export interface ConnectDeps extends BridgeDeps {
  root?: Record<string, unknown>;
  doc?: Pick<Document, 'getElementById'>;
  /** Time between two looks. */
  every?: number;
  /** After this long without finding TikTok's client, say so (and keep looking). */
  giveUpAfter?: number;
}

/**
 * Waits for TikTok's page to be ready, for as long as it takes. `problem` is told what is missing
 * meanwhile. Null once aborted.
 */
export async function connect(signal: AbortSignal, problem: (p: Problem) => void, deps: ConnectDeps = {}): Promise<TikTokBridge | null> {
  const root = deps.root ?? (window as unknown as Record<string, unknown>);
  const doc = deps.doc ?? document;
  const sleep = deps.sleep ?? realSleep;
  const every = deps.every ?? 700;
  let req: WebpackRequire | null = null;
  requestWebpack(root, r => (req = r));
  const findHttp = httpFinder();
  const findMessages = messageFinder();
  let http: SiteHttp | null = null;
  for (let waited = 0; !signal.aborted; waited += every) {
    if (req) http ??= findHttp(req);
    const me = toAccount(http?.appContext?.user ?? accountInPage(doc));
    // Its client gets the account a moment after it is created: only then is it ready.
    if (http?.appContext && me) {
      return new TikTokBridge(http, me, { ...deps, messageServices: deps.messageServices ?? (() => (req ? findMessages(req) : null)) });
    }
    if (http?.appContext && !me) problem('loggedOut');
    else if (waited >= (deps.giveUpAfter ?? 30_000)) problem('unsupported');
    try {
      await sleep(every, signal);
    } catch (err) {
      if (err instanceof AbortedError) return null;
      throw err;
    }
  }
  return null;
}
