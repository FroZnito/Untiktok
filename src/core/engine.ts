/**
 * Runs a cleanup: reads the chosen lists page by page, and removes the items the plan picks — by
 * itself (auto), after a review of each one (manual), or only lists them (preview). It knows nothing
 * about TikTok's page: everything goes through `CleanApi`, which tests replace with a fake.
 */

import type { Action, Decision, Item, ItemOutcome, Source } from './types';
import { AbortedError, isAbortError, sleep as realSleep, type Sleeper } from './util';

// ---- what the engine needs from TikTok ------------------------------------------------------------

/**
 * - retry: TikTok could not do it right now (timeout, network, too many requests): try again later.
 * - gone: it no longer exists, so there is nothing left to do.
 * - denied: TikTok refuses this action on this item.
 * - session: logged out or the page is no longer usable: stop everything.
 * - fatal: anything else.
 */
export type FailureKind = 'retry' | 'gone' | 'denied' | 'session' | 'fatal';

export class CleanError extends Error {
  /** TikTok may have carried it out all the same (it said yes to an earlier try, or nothing clear). */
  unsure = false;
  constructor(public kind: FailureKind, message: string, public status?: string) {
    super(message);
    this.name = 'CleanError';
  }
}

/** Where a list stood when a run began: what was added to it since is left alone. */
export interface Mark {
  /** What is dated after this was added since… */
  at: number;
  /** …unless it was seen there then: a post scheduled for later. */
  ids: ReadonlySet<string>;
}

export const addedSince = (mark: Mark, id: string, date: number) => date > mark.at && !mark.ids.has(id);

export interface CleanApi {
  /**
   * Reads a list from its latest item to its oldest, giving each page to `onPage` (and waiting for
   * it) and calling `between` before loading the next page. What was added after `since` is left out.
   */
  scan(source: Source, onPage: (items: Item[]) => Promise<void> | void, between: () => Promise<void>, signal: AbortSignal, since?: Mark | null): Promise<void>;
  /** Where a list stands now, when what is added to it during a run must be left alone. Null: no need, or not known. */
  mark?(source: Source, signal: AbortSignal): Promise<Mark | null>;
  /**
   * Removes one item. Resolves once TikTok confirmed it with the action that was really carried out
   * (a refused recall may end as a removal for me), throws a CleanError otherwise.
   */
  act(item: Item, action: Action): Promise<Action>;
  /**
   * Looks again for what `act` removed without checking each one. `back`: still there after all.
   * `all`: the last ones too, at the end of a run. `unread`: the list could not be read to tell.
   */
  recheck?(all: boolean): Promise<{ back: Item[]; unread: boolean }>;
  /** A verification (captcha) the user has to solve is on screen, or a removal is being checked: nothing is late meanwhile. */
  blocked?(): boolean;
}

// ---- settings and reports --------------------------------------------------------------------------

export interface Pacing {
  /** Time between two actions (ms), before the random ±25 %. */
  actionDelay: number;
  /** Time between two pages of a list (ms). */
  pageDelay: number;
  /** Tries per item when TikTok answers "try again". */
  maxAttempts: number;
  /** Slow down by itself after errors, speed back up after successes. */
  adaptive: boolean;
  /** A break every N actions (0: never)… */
  cooldownEvery: number;
  /** …of this long (ms). */
  cooldownMs: number;
  /** An action that gets no answer within this time counts as failed for now (ms). */
  actionTimeout: number;
}

export const defaultPacing = (): Pacing => ({
  actionDelay: 1500, pageDelay: 600, maxAttempts: 3, adaptive: true, cooldownEvery: 200, cooldownMs: 120_000, actionTimeout: 30_000,
});

export type RunMode = 'preview' | 'auto' | 'manual' | 'selection';
export type EngineStatus = 'idle' | 'running' | 'paused' | 'stopping' | 'done';
export type Phase = 'scanning' | 'acting' | 'waiting' | 'reviewing' | 'done';
export type LogLevel = 'info' | 'success' | 'warn' | 'error';
export type Params = Record<string, string | number>;

export interface RunStats {
  mode: RunMode;
  phase: Phase;
  sourcesDone: number;
  sourcesTotal: number;
  /** Lists are being read: more items may come. */
  reading: boolean;
  /** The list being read. */
  current: Source | null;
  /** Items read. */
  scanned: number;
  /** Items the plan picked (preview / auto), or shown for review (manual). */
  matched: number;
  /** Items dealt with, whatever came out of it. */
  processed: number;
  removed: number;
  /** Messages removed for everyone. */
  recalled: number;
  /** Among `removed`: messages TikTok would not remove for everyone, removed for me only. */
  forMeOnly: number;
  /** Already gone when we got to them. */
  gone: number;
  failed: number;
  kept: number;
  /** Lists that could not be read to the end (TikTok kept failing). */
  unread: number;
  startedAt: number;
  etaMs: number | null;
  /** A pause (break, or waiting before a new try) lasts until then. */
  waitUntil: number | null;
  /** Current time between actions (it changes when adaptive). */
  actionDelay: number;
}

export type Halt = null | 'stopped' | 'session' | 'errors';

export interface RunSummary {
  stats: RunStats;
  halt: Halt;
  error?: string;
}

export interface RunPlan {
  mode: RunMode;
  sources: Source[];
  /** What to do with an item, or null to leave it (not used in selection mode). */
  decide: (item: Item) => Action | null;
  /** Selection mode, or manual mode over a known list: the items and what to do with each. */
  items?: { item: Item; action: Action }[];
}

export interface EngineHooks {
  log(level: LogLevel, key: string, params?: Params): void;
  stats(s: RunStats): void;
  status?(s: EngineStatus): void;
  /** An item the plan picked (preview), or one to review (manual). */
  match?(item: Item, action: Action): void;
  /** Before an action: the item is about to go (used for the archive). */
  before?(item: Item, action: Action): void;
  /**
   * What happened to an item; `decision` is what was really done. `uncertain`: it failed, but after
   * a try left without a clear answer, which TikTok may still have carried out.
   */
  result?(item: Item, decision: Decision, outcome: ItemOutcome, error?: string, uncertain?: boolean): void;
  /** Said to be removed by `result`, but still in its list after all: it counts as failed. */
  takenBack?(item: Item, error: string): void;
}

export interface EngineDeps {
  sleep?: Sleeper;
  now?: () => number;
  random?: () => number;
}

/** Give up on a run after this many failures in a row: something is wrong. */
export const MAX_FAILURES_IN_A_ROW = 6;

/**
 * Manual review: how many items may wait for the user before the reading takes a break. Lists can
 * hold tens of thousands of videos, and the addresses to play them expire.
 */
export const READ_AHEAD = 90;
/** No answer, or one that says nothing: TikTok may have carried it out all the same. */
const UNSURE = /^(TIMEOUT|NETWORK|EMPTY|NO_STATUS|NOT_REMOVED|MAYBE_BLOCKED|HTTP (2|5)\d\d)$/;
/** The item of a source, as the logs name it. */
const nameOf = (source: Source): Params => ({ category: source.category, name: source.name ?? '' });
const named = (item: Item): Params => ({ category: item.category });

export function backoffMs(attempt: number): number {
  return Math.min(5_000 * 3 ** Math.max(0, attempt - 1), 120_000);
}

export function toCleanError(err: unknown): CleanError {
  if (err instanceof CleanError) return err;
  const message = err instanceof Error ? err.message : String(err);
  return new CleanError('fatal', message);
}

// ---- engine -------------------------------------------------------------------------------------

export class CleanEngine {
  status: EngineStatus = 'idle';
  stats: RunStats;

  private abort = new AbortController();
  /** Manual mode: ends the reading only (stop() ends it too). */
  private reading = new AbortController();
  private resumeWaiters: (() => void)[] = [];
  private lastActionAt = 0;
  private delay: number;
  private successStreak = 0;
  private failuresInARow = 0;
  private sinceCooldown = 0;
  private durations: number[] = [];
  private halt: Halt = null;
  private haltError: string | undefined;

  // manual review
  private queue: { item: Item; decision: Action }[] = [];
  /** Where each list (its source) stood when the run began, or why it is not known. */
  private marks = new Map<string, Mark | CleanError>();
  private wakeWorker: (() => void) | null = null;
  private wakeReader: (() => void) | null = null;
  private waitingReview = 0;
  private scanning = false;
  private decided = new Set<string>();
  /** Decided, but it failed: the user may choose again while the review lasts. */
  private refused = new Set<string>();

  private readonly sleep: Sleeper;
  private readonly now: () => number;
  private readonly random: () => number;

  constructor(private api: CleanApi, private pacing: Pacing, private hooks: EngineHooks, deps: EngineDeps = {}) {
    this.sleep = deps.sleep ?? realSleep;
    this.now = deps.now ?? Date.now;
    this.random = deps.random ?? Math.random;
    this.delay = pacing.actionDelay;
    this.stats = this.freshStats('auto');
  }

  private freshStats(mode: RunMode): RunStats {
    return {
      mode, phase: 'scanning', sourcesDone: 0, sourcesTotal: 0, reading: false, current: null, scanned: 0, matched: 0,
      processed: 0, removed: 0, recalled: 0, forMeOnly: 0, gone: 0, failed: 0, kept: 0, unread: 0, startedAt: this.now(), etaMs: null,
      waitUntil: null, actionDelay: this.pacing.actionDelay,
    };
  }

  get signal() {
    return this.abort.signal;
  }

  private setStatus(s: EngineStatus) {
    this.status = s;
    this.hooks.status?.(s);
  }

  private emit(patch: Partial<RunStats> = {}) {
    this.stats = { ...this.stats, ...patch, actionDelay: Math.round(this.delay) };
    this.hooks.stats(this.stats);
  }

  // ---- controls ----

  pause() {
    if (this.status !== 'running') return;
    this.setStatus('paused');
    this.hooks.log('info', 'log.paused');
  }

  resume() {
    if (this.status !== 'paused') return;
    this.setStatus('running');
    this.hooks.log('info', 'log.resumed');
    const waiters = this.resumeWaiters;
    this.resumeWaiters = [];
    waiters.forEach(w => w());
  }

  /** The account is gone (logged out, another one logged in): stop as for an expired session. */
  endSession(reason: string) {
    if (this.status === 'idle' || this.status === 'done' || this.status === 'stopping') return;
    this.haltSession(new CleanError('session', reason, 'UNAUTHORIZED'));
  }

  stop() {
    if (this.status === 'idle' || this.status === 'done' || this.status === 'stopping') return;
    this.halt ??= 'stopped';
    this.setStatus('stopping');
    this.abort.abort();
    this.reading.abort();
    const waiters = this.resumeWaiters;
    this.resumeWaiters = [];
    waiters.forEach(w => w());
    this.wakeWorker?.();
    this.wakeReader?.();
  }

  /** Manual review: what the user chose for an item shown by `match`. */
  decide(item: Item, decision: Decision) {
    if (this.stats.mode !== 'manual' || this.decided.has(item.key)) return;
    this.decided.add(item.key);
    if (this.refused.delete(item.key)) this.emit({ failed: this.stats.failed - 1, processed: this.stats.processed - 1 });
    else this.waitingReview = Math.max(0, this.waitingReview - 1);
    if (decision === 'keep') {
      this.emit({ kept: this.stats.kept + 1, processed: this.stats.processed + 1 });
      this.hooks.result?.(item, 'keep', 'kept');
    } else {
      this.queue.push({ item, decision });
    }
    this.wakeWorker?.();
    this.wakeReader?.();
  }

  /** Waits while paused; throws once stopped. */
  private async gate() {
    while (this.status === 'paused') {
      await new Promise<void>(resolve => this.resumeWaiters.push(resolve));
    }
    if (this.abort.signal.aborted) throw new AbortedError();
  }

  private async wait(ms: number) {
    if (ms <= 0) return;
    this.emit({ waitUntil: this.now() + ms });
    try {
      await this.sleep(ms, this.abort.signal);
    } finally {
      this.emit({ waitUntil: null });
    }
  }

  // ---- run ----

  async run(plan: RunPlan): Promise<RunSummary> {
    if (this.status !== 'idle') throw new Error('Engine already used');
    this.stats = this.freshStats(plan.mode);
    this.setStatus('running');
    try {
      if (plan.mode === 'selection') await this.runSelection(plan.items ?? []);
      else if (plan.mode === 'manual') await this.runManual(plan);
      else await this.runScan(plan);
    } catch (err) {
      if (!isAbortError(err)) {
        this.halt ??= 'errors';
        this.haltError = err instanceof Error ? err.message : String(err);
        this.hooks.log('error', 'log.crashed', { error: this.haltError });
      }
    }
    await this.recheck(true);
    this.emit({ phase: 'done', etaMs: null, waitUntil: null, current: null, reading: false });
    this.setStatus('done');
    return { stats: this.stats, halt: this.halt, error: this.haltError };
  }

  private async runSelection(items: { item: Item; action: Action }[]) {
    this.emit({ matched: items.length, phase: 'acting', sourcesTotal: new Set(items.map(i => i.item.source)).size });
    for (const { item, action } of items) {
      await this.gate();
      await this.perform(item, action, items.length);
    }
  }

  /**
   * A list may only be reached hours after the start: notes how recent each one is now, so that what
   * the user writes meanwhile is left alone. The first one is read right away.
   */
  private async markLists(sources: Source[]) {
    for (const source of sources.slice(1)) {
      await this.gate();
      try {
        const mark = await this.api.mark?.(source, this.abort.signal);
        if (mark) this.marks.set(source.id, mark);
      } catch (err) {
        if (isAbortError(err)) throw err;
        // Said when its turn comes: read without knowing, what is new there would go with the rest.
        this.marks.set(source.id, toCleanError(err));
      }
    }
  }

  private async readList(source: Source, onPage: (items: Item[]) => Promise<void> | void, between: () => Promise<void>, signal: AbortSignal) {
    const mark = this.marks.get(source.id);
    if (mark instanceof CleanError) throw mark;
    await this.api.scan(source, onPage, between, signal, mark);
  }

  /** Preview and auto: one list after the other, acting page by page in auto. */
  private async runScan(plan: RunPlan) {
    this.emit({ sourcesTotal: plan.sources.length, reading: true });
    if (plan.mode === 'auto') await this.markLists(plan.sources);
    for (const source of plan.sources) {
      await this.gate();
      this.emit({ current: source, phase: 'scanning' });
      this.hooks.log('info', 'log.scanning', nameOf(source));
      const before = this.stats.matched;
      let whole = true;
      try {
        await this.readList(source, async page => {
          if (plan.mode === 'preview') this.emit({ scanned: this.stats.scanned + page.length });
          for (const item of page) {
            // Automatic: counted when its turn comes, so the progress follows what is really done.
            if (plan.mode === 'auto') this.emit({ scanned: this.stats.scanned + 1 });
            const action = plan.decide(item);
            if (!action) continue;
            this.emit({ matched: this.stats.matched + 1 });
            if (plan.mode === 'preview') {
              this.hooks.match?.(item, action);
            } else {
              await this.gate();
              this.emit({ phase: 'acting' });
              await this.perform(item, action, null);
            }
          }
          if (plan.mode === 'auto') this.emit({ phase: 'scanning' });
        }, () => this.between(), this.abort.signal);
      } catch (err) {
        if (isAbortError(err)) throw err;
        if (!this.scanFailed(source, err)) return;
        whole = false;
      }
      const found = this.stats.matched - before;
      if (whole) this.hooks.log(found ? 'success' : 'info', plan.mode === 'preview' ? 'log.foundIn' : 'log.sourceDone', { ...nameOf(source), n: found });
      this.emit({ sourcesDone: this.stats.sourcesDone + 1 });
    }
  }

  /** A list could not be read to its end. False when the whole run has to stop. */
  private scanFailed(source: Source, err: unknown): boolean {
    const e = toCleanError(err);
    if (e.kind === 'session') {
      this.haltSession(e);
      return false;
    }
    this.hooks.log('error', 'log.scanFailed', { ...nameOf(source), error: e.message });
    this.emit({ unread: this.stats.unread + 1 });
    return true;
  }

  /**
   * Manual: reading goes on in the background while the user reviews what was already found, never
   * more than READ_AHEAD items ahead. With `plan.items`, those are shown for review as they are,
   * without reading anything.
   */
  private async runManual(plan: RunPlan) {
    this.scanning = !plan.items;
    this.emit({ sourcesTotal: plan.sources.length, phase: plan.items ? 'reviewing' : 'scanning', reading: this.scanning });
    const show = (item: Item, action: Action) => {
      this.waitingReview++;
      this.emit({ matched: this.stats.matched + 1 });
      this.hooks.match?.(item, action);
    };
    for (const { item, action } of plan.items ?? []) show(item, action);
    const worker = this.reviewWorker();
    if (plan.items) return worker;
    const reading = this.reading.signal;
    let failure: unknown;
    try {
      await this.markLists(plan.sources);
      for (const source of plan.sources) {
        await this.gate();
        if (reading.aborted) break;
        this.emit({ current: source });
        this.hooks.log('info', 'log.scanning', nameOf(source));
        try {
          await this.readList(source, page => {
            this.emit({ scanned: this.stats.scanned + page.length });
            for (const item of page) {
              const action = plan.decide(item);
              if (action) show(item, action);
            }
          }, async () => {
            await this.roomToRead(reading);
            if (!reading.aborted) await this.between();
          }, reading);
        } catch (err) {
          // Reading was ended on purpose ("keep all the rest"): the review goes on.
          if (isAbortError(err) && reading.aborted && !this.abort.signal.aborted) break;
          if (isAbortError(err)) throw err;
          if (!this.scanFailed(source, err)) break;
        }
        if (reading.aborted) break;
        this.emit({ sourcesDone: this.stats.sourcesDone + 1 });
      }
    } catch (err) {
      failure = err;
    } finally {
      this.scanning = false;
      this.emit({ current: null, phase: 'reviewing', reading: false });
      this.wakeWorker?.();
    }
    if (failure !== undefined) {
      // Stopped while reading: an action may still be on its way. Wait for it before reporting.
      await worker.catch(() => undefined);
      throw failure;
    }
    await worker;
  }

  /** Manual review: waits until the user has caught up with the reading. */
  private async roomToRead(reading: AbortSignal) {
    while (this.waitingReview >= READ_AHEAD && !reading.aborted) {
      await new Promise<void>(resolve => (this.wakeReader = resolve));
      this.wakeReader = null;
    }
  }

  /**
   * Manual review: no more reading (every item found was decided, the rest is to be kept). What was
   * decided is still carried out.
   */
  stopReading() {
    if (this.stats.mode !== 'manual' || !this.scanning) return;
    this.reading.abort();
    this.emit({ reading: false });
    this.wakeReader?.();
  }

  /** Runs the decisions of the review one after the other, paced like any action. */
  private async reviewWorker() {
    while (!this.abort.signal.aborted) {
      const next = this.queue.shift();
      if (next) {
        try {
          await this.gate();
          this.emit({ phase: 'acting' });
          await this.perform(next.item, next.decision, null);
        } catch (err) {
          if (isAbortError(err)) return;
          throw err;
        }
        this.emit({ phase: this.scanning ? 'scanning' : 'reviewing' });
        continue;
      }
      if (!this.scanning && this.waitingReview === 0) {
        await this.recheck(true);
        // It takes a while: the user may have gone back to one that failed, and chosen again.
        if (!this.queue.length) return;
        continue;
      }
      await new Promise<void>(resolve => (this.wakeWorker = resolve));
      this.wakeWorker = null;
    }
  }

  /** Between two pages of a list. */
  private async between() {
    await this.gate();
    await this.wait(this.jitter(this.pacing.pageDelay));
    await this.gate();
  }

  private jitter(ms: number) {
    return Math.round(ms * (0.75 + this.random() * 0.5));
  }

  private haltSession(e: CleanError) {
    this.halt = 'session';
    this.haltError = e.message;
    this.hooks.log('error', 'log.session', { error: e.message });
    this.stop();
  }

  private noteDuration(ms: number, remaining: number | null) {
    this.durations.push(ms);
    if (this.durations.length > 20) this.durations.shift();
    const avg = this.durations.reduce((a, b) => a + b, 0) / this.durations.length;
    this.emit({ etaMs: remaining !== null ? Math.round(avg * remaining) : null });
  }

  /** One item: wait for its turn, act, retry when TikTok says so. */
  private async perform(item: Item, action: Action, total: number | null): Promise<void> {
    /** The last try, when it failed; `uncertain`: one had no clear answer, and may have gone through on TikTok's side. */
    const tries: { failure: CleanError | null; uncertain: boolean } = { failure: null, uncertain: false };
    try {
      await this.tryUntilDone(item, action, total, tries);
    } catch (err) {
      // Stopped between two tries: it was not removed, and whoever was told it was about to go must know.
      if (tries.failure) this.report(item, action, tries.failure, tries.uncertain);
      throw err;
    }
  }

  private async tryUntilDone(item: Item, action: Action, total: number | null, tries: { failure: CleanError | null; uncertain: boolean }): Promise<void> {
    for (let attempt = 1; ; attempt++) {
      await this.gate();
      const since = this.now() - this.lastActionAt;
      const gap = this.jitter(this.delay);
      if (this.lastActionAt && since < gap) await this.wait(gap - since);
      await this.gate();

      const started = this.now();
      this.lastActionAt = started;
      if (attempt === 1) this.hooks.before?.(item, action);
      let done: Action;
      try {
        done = await this.withTimeout(this.api.act(item, action));
      } catch (err) {
        const e = toCleanError(err);
        tries.failure = e;
        if (isAbortError(err) && this.abort.signal.aborted) throw err;
        if (e.kind === 'gone') {
          // Gone right after a try without an answer: that try did it.
          tries.failure = null;
          this.onSuccess(item, action, tries.uncertain || e.unsure ? 'done' : 'gone');
          return;
        }
        if (e.unsure || UNSURE.test(e.status ?? '')) tries.uncertain = true;
        if (e.kind === 'session') {
          this.haltSession(e);
          throw new AbortedError();
        }
        if (e.kind === 'retry' && attempt < this.pacing.maxAttempts) {
          this.slowDown();
          const wait = backoffMs(attempt);
          this.hooks.log('warn', 'log.retrying', { ...named(item), error: e.message, s: Math.round(wait / 1000) });
          await this.wait(wait);
          continue;
        }
        tries.failure = null;
        this.onFailure(item, action, e, tries.uncertain);
        return;
      }
      tries.failure = null;
      if (action === 'recall' && done !== 'recall') {
        this.emit({ forMeOnly: this.stats.forMeOnly + 1 });
        this.hooks.log('warn', 'log.forMeOnly', named(item));
      }
      this.onSuccess(item, done, 'done');
      this.noteDuration(this.now() - started + this.delay, total !== null ? total - this.stats.processed : null);
      await this.recheck(false);
      return this.maybeCooldown();
    }
  }

  /** What was said to be removed, and is still there, was not: the totals say so, and it can be tried again. */
  private async recheck(all: boolean) {
    const { back = [], unread = false } = (await this.api.recheck?.(all)) ?? {};
    if (unread && all) this.hooks.log('warn', 'log.unchecked');
    if (!back.length) return;
    this.emit({ removed: this.stats.removed - back.length, failed: this.stats.failed + back.length });
    for (const category of new Set(back.map(i => i.category))) {
      const some = back.filter(i => i.category === category);
      this.hooks.log('error', 'log.takenBack', { ...named(some[0]), n: some.length });
    }
    for (const item of back) {
      if (this.decided.delete(item.key)) this.refused.add(item.key);
      this.hooks.takenBack?.(item, 'NOT_REMOVED');
    }
  }

  /** Time spent on a verification the user has to solve does not count. */
  private withTimeout<T>(p: Promise<T>): Promise<T> {
    const ms = this.pacing.actionTimeout;
    if (!ms) return p;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<never>((_, reject) => {
      const arm = () => {
        timer = setTimeout(() => (this.api.blocked?.() ? arm() : reject(new CleanError('retry', 'timeout', 'TIMEOUT'))), ms);
      };
      arm();
    });
    return Promise.race([p, timeout]).finally(() => clearTimeout(timer));
  }

  private onSuccess(item: Item, action: Action, outcome: 'done' | 'gone') {
    this.failuresInARow = 0;
    this.sinceCooldown++;
    const patch: Partial<RunStats> = { processed: this.stats.processed + 1 };
    if (outcome === 'gone') patch.gone = this.stats.gone + 1;
    else if (action === 'recall') patch.recalled = this.stats.recalled + 1;
    else patch.removed = this.stats.removed + 1;
    this.emit(patch);
    this.hooks.result?.(item, action, outcome);
    if (this.pacing.adaptive && ++this.successStreak >= 20 && this.delay > this.pacing.actionDelay) {
      this.successStreak = 0;
      this.delay = Math.max(this.pacing.actionDelay, this.delay / 1.25);
    }
  }

  private report(item: Item, action: Action, e: CleanError, uncertain: boolean) {
    if (this.decided.delete(item.key)) this.refused.add(item.key);
    this.emit({ processed: this.stats.processed + 1, failed: this.stats.failed + 1 });
    this.hooks.result?.(item, action, 'failed', e.message, uncertain);
  }

  private onFailure(item: Item, action: Action, e: CleanError, uncertain: boolean) {
    this.successStreak = 0;
    this.hooks.log('error', 'log.removeFailed', { ...named(item), error: e.message });
    this.report(item, action, e, uncertain);
    if (++this.failuresInARow < MAX_FAILURES_IN_A_ROW) return;
    this.failuresInARow = 0;
    // Messages too old to be removed for everyone: nothing is wrong, but the next ones are older still.
    this.hooks.log('error', e.status === 'RECALL_REFUSED' ? 'log.recallsRefused' : 'log.tooManyErrors', { n: MAX_FAILURES_IN_A_ROW });
    this.pause();
  }

  private slowDown() {
    this.successStreak = 0;
    if (this.pacing.adaptive) this.delay = Math.min(this.pacing.actionDelay * 4, this.delay * 1.5);
  }

  private async maybeCooldown() {
    const every = this.pacing.cooldownEvery;
    if (!every || this.sinceCooldown < every) return;
    this.sinceCooldown = 0;
    const phase = this.stats.phase;
    this.hooks.log('info', 'log.cooldown', { n: every, min: Math.round(this.pacing.cooldownMs / 60_000) });
    this.emit({ phase: 'waiting' });
    await this.wait(this.pacing.cooldownMs);
    this.emit({ phase });
  }
}
