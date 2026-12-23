/** What the buttons do: finding TikTok, starting and steering runs, the archive and the logs. */

import { batch } from '@preact/signals';
import { toRecord } from '../core/archive';
import { CleanEngine, defaultPacing, type Pacing, type RunMode, type RunPlan, type RunSummary } from '../core/engine';
import { filterInUse, makeDecider, makeMatcher, misread, possibleActions, proposedAction } from '../core/filters';
import { CATEGORIES, type Action, type ArchiveRecord, type Category, type Decision, type Item, type ItemOutcome, type Source } from '../core/types';
import { sleep } from '../core/util';
import { t, type Params } from '../i18n';
import { desktopNotify, playChime } from '../platform/notify';
import { onTold, tell } from '../platform/storage';
import { captchaShown, connect, toAccount, type TikTokBridge } from '../platform/tiktok';
import { chatShown } from '../platform/messages';
import { APP_NAME } from './constants';
import { badAccountsText } from './format';
import { forgetMedia, mediaBusy, setMediaSource } from './media';
import * as S from './state';

// ---- logs and toasts ----------------------------------------------------------------------------------

let logId = 0;

export function log(level: S.LogEntry['level'], key: string, params?: Params) {
  S.logs.push({ id: ++logId, at: Date.now(), level, key, params });
}

let toastId = 0;

export function toast(kind: S.Toast['kind'], text: string, ms = 4500) {
  const id = ++toastId;
  S.toasts.value = [...S.toasts.value.slice(-3), { id, kind, text }];
  setTimeout(() => dismissToast(id), ms);
}

export const dismissToast = (id: number) => (S.toasts.value = S.toasts.value.filter(x => x.id !== id));

// ---- TikTok ---------------------------------------------------------------------------------------------

let bridge: TikTokBridge | null = null;
export const getBridge = () => bridge;
setMediaSource(async item => (bridge ? bridge.media(item) : null));

/** For the tests: start from a given bridge. */
export function useBridge(b: TikTokBridge) {
  bridge = b;
  S.tiktok.me.value = b.account();
  S.tiktok.state.value = 'ok';
}

export async function initTikTok(signal = new AbortController().signal) {
  S.tiktok.state.value = 'detecting';
  S.archiveProblem.subscribe(p => {
    if (!p) return;
    const key = p === 'full' ? 'archive.full' : 'archive.trimmed';
    log('error', key, { n: S.ARCHIVE_MAX });
    toast('error', t(key, { n: S.ARCHIVE_MAX }), 12_000);
  });
  watchCaptcha();
  const link = async () => {
    const b = await connect(signal, why => {
      if (S.tiktok.state.peek() !== why) {
        S.tiktok.state.value = why;
        if (why === 'unsupported') log('error', 'log.unsupported');
      }
    }, { blocked: captchaShown });
    if (!b) return;
    useBridge(b);
    tell({ kind: 'account', id: b.account().id });
    log('success', 'log.connected', { name: S.tiktok.me.peek()?.username || '?' });
    if (S.ui.open.peek()) void loadCounts();
  };
  // The session belongs to the whole browser: another account logged in from another tab, and what
  // this one sends would now act on that account.
  onTold(message => {
    if (message.kind !== 'account' || !bridge || message.id === bridge.account().id) return;
    accountChanged();
    S.tiktok.state.value = 'switched';
  });
  await link();
  // Counts are only asked for once the window is open: nothing is sent to TikTok before that.
  S.ui.open.subscribe(open => {
    if (open && !Object.keys(S.tiktok.counts.peek()).length) void loadCounts();
  });
  setInterval(() => void look(link), 1500);
}

let looking = false;
/** The account can change without a page reload, and the user opens conversations: keep an eye on both. */
async function look(link: () => Promise<void>) {
  if (looking || !bridge) return;
  looking = true;
  try {
    const now = toAccount(bridge.liveUser());
    if (now?.id !== S.tiktok.me.peek()?.id) {
      accountChanged();
      await link();
    }
    await followConversation();
  } catch { /* TikTok is changing page: next time */ } finally {
    looking = false;
  }
}

/** Keeps up with the conversation the user has in front of them in TikTok. */
export async function followConversation() {
  const open = chatShown() ? bridge?.messages.openId() ?? null : null;
  const shown = S.tiktok.conversation.peek();
  if ((open ? `messages:${open}` : null) !== (shown?.id ?? null)) {
    S.tiktok.conversation.value = open ? await bridge!.messages.openSource() : null;
  }
}

let captchaTimer: ReturnType<typeof setInterval> | null = null;
function watchCaptcha() {
  captchaTimer ??= setInterval(() => {
    // Only what we asked for matters: the user deals with TikTok's own verifications as usual.
    const shown = (S.isActive.peek() || countingFor !== null || mediaBusy()) && captchaShown();
    if (shown === S.ui.captcha.peek()) return;
    S.ui.captcha.value = shown;
    log(shown ? 'warn' : 'info', shown ? 'log.captcha' : 'log.captchaDone');
  }, 800);
}

/**
 * Logged out, or another account logged in, in this tab: nothing read for the previous account may
 * be used for the new one. The run stops, and every list goes.
 */
function accountChanged() {
  // A question about the previous account's lists has no answer any more.
  S.confirmDialog.peek()?.resolve(false);
  engine?.endSession('account changed');
  bridge = null;
  forgetMedia();
  S.tiktok.me.value = null;
  S.tiktok.counts.value = {};
  S.tiktok.conversation.value = null;
  S.tiktok.state.value = 'detecting';
  forgetPreview();
  S.run.results.clear();
  S.run.failed.clear();
  S.ui.viewing.value = null;
  clearReview();
  if (!engine) S.ui.view.value = 'form';
  log('warn', 'log.accountChanged');
}

let countingFor: TikTokBridge | null = null;
/** Asks TikTok how much each list holds (its first page), one after the other. */
export async function loadCounts(categories: Category[] = CATEGORIES) {
  if (!bridge || countingFor === bridge) return;
  const from = bridge;
  countingFor = from;
  const set = (c: Category, v: S.CountState) => (S.tiktok.counts.value = { ...S.tiktok.counts.peek(), [c]: v });
  try {
    const lists = categories.filter(c => c !== 'messages') as Exclude<Category, 'messages'>[];
    for (const c of lists) if (typeof S.tiktok.counts.peek()[c] !== 'object') set(c, 'loading');
    for (const c of lists) {
      try {
        const n = await from.count(c);
        if (bridge !== from) return;
        set(c, n);
      } catch (err) {
        if (bridge !== from) return;
        set(c, 'error');
        log('warn', 'log.countFailed', { category: c, error: err instanceof Error ? err.message : String(err) });
      }
      await sleep(200);
    }
  } finally {
    // Another account may be counted by now.
    if (countingFor === from) countingFor = null;
  }
}

/**
 * What a run works on: the lists chosen in the form that the filters can judge, and for messages the
 * conversation open in TikTok.
 */
export function chosenSources(): Source[] {
  const conversation = S.tiktok.conversation.value;
  const out = S.listsLeftOut();
  return S.form.categories.value.filter(c => !out.includes(c)).flatMap((c): Source[] =>
    c !== 'messages' ? [{ id: c, category: c, name: null }] : conversation ? [conversation] : []);
}

// ---- runs -------------------------------------------------------------------------------------------------

let engine: CleanEngine | null = null;

export function pacing(): Pacing {
  const s = S.settings.peek();
  return {
    ...defaultPacing(),
    actionDelay: s.actionDelay,
    pageDelay: s.pageDelay,
    adaptive: s.adaptive,
    maxAttempts: s.maxAttempts,
    cooldownEvery: s.cooldownEvery,
    cooldownMs: s.cooldownMinutes * 60_000,
  };
}

/** Above this many removals, the confirmation asks to type a word. */
export const TYPE_TO_CONFIRM_ABOVE = 25;

function askConfirm(d: Omit<S.ConfirmDialog, 'resolve'>): Promise<boolean> {
  if (!S.settings.peek().confirm && !d.word) return Promise.resolve(true);
  return new Promise(resolve => {
    S.confirmDialog.value = {
      ...d,
      resolve: ok => {
        S.confirmDialog.value = null;
        resolve(ok);
      },
    };
  });
}

function clearReview() {
  S.run.review.clear();
  S.run.reviewAt.value = 0;
  S.run.decisions.clear();
  S.run.outcomes.clear();
  restRule = null;
}

/** Preview: the ranks its lists had for what has left them since, by source then by item (its key). */
const leftRanks = new Map<string, Map<string, number>>();
function noteLeft({ source, key, rank, pinned }: Item) {
  if (pinned) return;
  if (!leftRanks.has(source)) leftRanks.set(source, new Map());
  leftRanks.get(source)!.set(key, rank);
}

function forgetPreview() {
  leftRanks.clear();
  S.run.found.clear();
  S.run.unticked.clear();
  S.run.preview.value = null;
}

function resetRun(plan: RunPlan) {
  S.run.mode.value = plan.mode;
  S.run.stats.value = null;
  S.run.results.clear();
  S.run.failed.clear();
  S.run.halt.value = null;
  S.ui.viewing.value = null;
  clearReview();
  copies.clear();
  // Working on items already found: the preview they come from stays, with its ticks.
  if (!plan.items) forgetPreview();
  forgetMedia();
}

/** Archive records written just before an action, until we know how it went. */
const archivedNow = new Map<string, ArchiveRecord>();
/** The copy (its id) of followers who are gone but stayed blocked: one more try is not one more removal. */
const stillBlocked = new Map<string, string>();
/** The copy (its id) of what this run removed, even when an earlier one made it. */
const copies = new Map<string, string>();

/**
 * The copy goes into the archive before the action: a deletion that went through is never missing.
 * Until TikTok says it did, it is marked as uncertain (the tab may be closed meanwhile).
 */
function archiveBefore(item: Item, action: Action, owner: string) {
  if (!S.settings.peek().archive) return;
  const conversation = S.run.sources.peek().find(s => s.id === item.source)?.name ?? undefined;
  const record: ArchiveRecord = { ...toRecord(item, action, Date.now(), owner, conversation), uncertain: true };
  archivedNow.set(item.key, record);
  S.changeArchive([record]);
}

/** Now that we know how it went, there is one copy of what was removed (its id is given), and none of what was not. */
function settleArchive(item: Item, decision: Decision, result: 'removed' | 'gone' | 'unsure' | 'not', owner: string, blocked?: ArchiveRecord['blocked']): string | undefined {
  const now = archivedNow.get(item.key);
  archivedNow.delete(item.key);
  /** Copies of earlier tries left without an answer. */
  const earlier = S.archive.items.filter(r => r.key === item.key && r.owner === owner && r.id !== now?.id && (r.uncertain || r.id === stillBlocked.get(r.key)));
  // Already gone when we got to it: an earlier try did it, if there was one.
  const kept = result === 'not' ? undefined : result === 'gone' ? earlier.at(-1) : now ?? earlier.at(-1);
  // Refused this time: that says nothing about the earlier tries.
  const known = result === 'not' ? [now] : [...earlier, now];
  const put: ArchiveRecord[] = [];
  if (kept && result === 'unsure') {
    if (blocked) put.push({ ...kept, blocked });
  } else if (kept) {
    const { uncertain, blocked: before, ...certain } = kept;
    const still = blocked ?? (result === 'gone' ? before : undefined);
    // What was really done, whatever was asked for: a message may go for me only.
    put.push({ ...certain, ...(result === 'removed' && decision !== 'keep' ? { action: decision } : {}), ...(still ? { blocked: still } : {}) });
  }
  const drop = known.flatMap(r => (r && r !== kept ? r.id : []));
  if (put.length || drop.length) S.changeArchive(put, drop);
  return kept?.id;
}

/** The account of a follower TikTok blocked, or may have, and did not unblock: the user must know which one. */
function warnBlocked(item: Item, key: 'log.stillBlocked' | 'log.maybeBlocked') {
  const name = item.author?.username || item.author?.name || '?';
  log('error', key, { name });
  toast('error', t(key, { name }), 15_000);
}

function onResult(item: Item, decision: Decision, outcome: ItemOutcome, error: string | undefined, uncertain: boolean | undefined, from: TikTokBridge) {
  const blocked = error === 'STILL_BLOCKED' ? 'yes' : error === 'MAYBE_BLOCKED' ? 'maybe' : undefined;
  if (blocked) warnBlocked(item, blocked === 'yes' ? 'log.stillBlocked' : 'log.maybeBlocked');
  if (outcome !== 'kept') {
    // Still blocked: the follower did go.
    const result = outcome === 'done' || blocked === 'yes' ? 'removed' : outcome === 'gone' ? 'gone' : uncertain ? 'unsure' : 'not';
    const copy = settleArchive(item, decision, result, from.account().id, blocked);
    if (copy && blocked === 'yes') stillBlocked.set(item.key, copy);
    else stillBlocked.delete(item.key);
    if (copy && result === 'removed') copies.set(item.key, copy);
  }
  // The account changed meanwhile: its lists were cleared, and nothing of the previous one comes back.
  if (bridge !== from) return;
  S.run.results.push({ item, decision, outcome, error, at: Date.now() });
  if (S.run.mode.peek() === 'manual') S.run.outcomes.set(item.key, { outcome, decision, error });
  if (outcome === 'failed' && decision !== 'keep') S.run.failed.push({ item, action: decision });
  // Kept in the review: "remove all" in the preview it comes from must not take it.
  if (outcome === 'kept' && S.run.found.items.length) S.run.unticked.set(item.key, true);
  if ((outcome === 'done' || outcome === 'gone') && decision !== 'keep') {
    lowerCount(item.category);
    // Gone from TikTok: gone from the preview list too.
    const at = S.run.found.items.findIndex(f => f.item.key === item.key);
    if (at >= 0) {
      const [{ item: left }] = S.run.found.items.splice(at, 1);
      noteLeft(left);
      S.run.found.touch();
    }
  }
  // The preview still shows them, but they have left their list, or may have: "keep the most recent"
  // must not count them, or one that should be kept would go.
  const mayHaveLeft = outcome === 'failed' && (uncertain || blocked === 'yes');
  // Blocking a follower ends my own follow too.
  const unfollowed = item.category === 'followers' && from.blocks.has(item.id);
  if (!mayHaveLeft && !unfollowed) return;
  for (const { item: i } of S.run.found.items) {
    if ((mayHaveLeft && i.key === item.key) || (unfollowed && i.category === 'following' && i.id === item.id)) noteLeft(i);
  }
}

/** Said to be removed, and still there after all: everything that followed is undone. */
function onTakenBack(item: Item, error: string, from: TikTokBridge) {
  const copy = S.archive.items.find(r => r.id === copies.get(item.key));
  if (copy) S.changeArchive([{ ...copy, uncertain: true }]);
  if (bridge !== from) return;
  S.run.results.push({ item, decision: 'remove', outcome: 'failed', error, at: Date.now() });
  if (S.run.mode.peek() === 'manual') S.run.outcomes.set(item.key, { outcome: 'failed', decision: 'remove', error });
  S.run.failed.push({ item, action: 'remove' });
  if (!leftRanks.get(item.source)?.delete(item.key)) return;
  // It comes from the preview: back to its place there.
  const found = S.run.found.items;
  let at = found.findIndex(f => f.item.source === item.source && f.item.rank > item.rank);
  if (at < 0) at = found.reduce((end, f, k) => (f.item.source === item.source ? k + 1 : end), 0) || found.length;
  found.splice(at, 0, { item, action: 'remove' });
  S.run.found.touch();
}

/** One less in the list, without asking TikTok again. */
function lowerCount(category: Category) {
  const c = S.tiktok.counts.peek()[category];
  if (typeof c === 'object' && !c.more && c.n > 0) S.tiktok.counts.value = { ...S.tiktok.counts.peek(), [category]: { ...c, n: c.n - 1 } };
}

async function execute(plan: RunPlan): Promise<RunSummary | null> {
  if (!bridge || engine) return null;
  const from = bridge;
  resetRun(plan);
  // Working on items already found: the lists stay those of the reading they come from.
  if (!plan.items) S.run.sources.value = plan.sources;
  if (plan.mode === 'preview') S.run.preview.value = { filter: S.form.filter.peek(), categories: S.form.categories.peek(), unread: 0, changed: false };
  bridge.options = { ...S.form.options.peek() };
  bridge.blocks.clear();
  const touched = new Set((plan.items ?? []).map(i => i.item.category).concat(plan.sources.map(s => s.category)));
  const e = new CleanEngine(bridge, pacing(), {
    log,
    stats: s => (S.run.stats.value = s),
    status: s => (S.run.status.value = s),
    match: (item, action) => {
      if (bridge !== from) return;
      if (plan.mode !== 'manual') return S.run.found.push({ item, action });
      S.run.review.push({ item, action });
      // "All the rest" also covers what the reading still finds.
      if (restRule) decideFound(item, restRule === 'keep' ? 'keep' : action);
    },
    before: (item, action) => archiveBefore(item, action, from.account().id),
    result: (item, decision, outcome, error, uncertain) => onResult(item, decision, outcome, error, uncertain, from),
    takenBack: (item, error) => onTakenBack(item, error, from),
  });
  engine = e;
  S.ui.view.value = plan.mode === 'manual' ? 'review' : 'run';
  log('info', `log.start.${plan.mode}`, { n: plan.items?.length ?? plan.sources.length });
  let summary: RunSummary | null = null;
  try {
    summary = await e.run(plan);
  } finally {
    engine = null;
    S.run.status.value = 'idle';
  }
  finish(plan.mode, summary);
  if (from.blocks.size) touched.add('following');
  // What the lists really hold now.
  if (plan.mode !== 'preview' && S.tiktok.state.peek() === 'ok') void loadCounts([...touched]);
  return summary;
}

function finish(mode: RunMode, summary: RunSummary) {
  const s = summary.stats;
  S.run.halt.value = summary.halt;
  const params = { removed: s.removed + s.recalled, failed: s.failed, found: s.matched, kept: s.kept, u: s.unread };
  // Said as it is: a run cut short by TikTok or an error is not "done".
  const cut = summary.halt === 'session' || summary.halt === 'errors';
  const key = mode === 'preview'
    ? (summary.halt === 'stopped' ? 'log.previewStopped' : s.unread ? 'log.donePreviewIncomplete' : 'log.donePreview')
    : summary.halt === 'stopped' ? 'log.stopped'
      : summary.halt === 'session' ? 'log.endedSession'
        : summary.halt === 'errors' ? 'log.endedError'
          : s.unread ? 'log.doneIncomplete' : 'log.done';
  const tone = cut ? 'error' : s.failed || s.unread || s.forMeOnly ? 'warn' : summary.halt === 'stopped' ? 'info' : 'success';
  log(tone, key, params);
  if (s.forMeOnly) {
    log('warn', 'log.forMeOnlyTotal', { n: s.forMeOnly });
    toast('warn', t('log.forMeOnlyTotal', { n: s.forMeOnly }), 9000);
  }
  if (mode === 'preview') {
    const made = S.run.preview.peek();
    if (made) S.run.preview.value = { ...made, unread: s.unread };
    if (!cut) S.ui.view.value = 'results';
    toast(cut ? 'error' : s.unread ? 'warn' : 'info', t(key, params));
  } else {
    toast(tone, t(key, params));
    if (S.settings.peek().sound) playChime();
    if (S.settings.peek().notify) desktopNotify(APP_NAME, t(key, params));
  }
}

const planFor = (mode: RunMode, sources: Source[]): RunPlan =>
  ({ mode, sources, decide: makeDecider(S.form.filter.peek(), S.form.options.peek(), S.form.categories.peek(), conversationIn(sources)) });
const conversationIn = (sources: Source[]) => sources.find(s => s.category === 'messages');

/** What will happen to messages, for the confirmation. */
const messagesFate = (actions: Action[]): S.ConfirmDialog['messages'] =>
  !actions.includes('recall') ? 'forMe' : actions.includes('remove') ? 'both' : 'recall';
/** The same for messages still to be read: those the others sent only ever go on my side. */
const messagesFateByForm = () => messagesFate(S.form.options.peek().recall ? (S.form.filter.peek().whose === 'all' ? ['recall', 'remove'] : ['recall']) : ['remove']);
const messagesFateOf = (items: S.Found[]) => messagesFate(items.filter(f => f.item.category === 'messages').map(f => f.action));

/** A name, a day or a number that cannot be read would protect nothing, without a word: says so. */
function filtersUnderstood(categories: Category[]): boolean {
  const bad = misread(S.form.filter.peek(), categories);
  const why = bad.accounts.length ? badAccountsText(bad.accounts) : bad.day ? t('filter.badDay') : bad.number ? t('filter.badNumber') : null;
  if (why) toast('warn', why, 8000);
  return !why;
}

/** Preview, automatic or manual run on what the form says. */
export async function start(mode: 'preview' | 'auto' | 'manual') {
  if (S.tiktok.state.peek() !== 'ok' || !bridge) return toast('warn', t('toast.notReady'));
  if (!S.form.categories.peek().length) return toast('warn', t('toast.noCategory'));
  const sources = chosenSources();
  const filter = S.form.filter.peek();
  if (!filtersUnderstood(S.form.categories.peek())) return;
  if (!sources.length) return toast('warn', t(S.form.categories.peek().length === S.listsLeftOut().length ? 'toast.allLeftOut' : 'toast.noConversation'));
  const from = bridge;
  if (mode === 'auto') {
    const counts = S.tiktok.counts.peek();
    const ok = await askConfirm({
      mode, word: true, leftOut: S.listsLeftOut(), unused: S.filtersUnused(), messages: messagesFateByForm(),
      lists: sources.map(source => {
        const c = counts[source.category];
        const filtered = S.activeFilterCount(filter, [source.category]) > 0;
        return { source, count: !filtered && typeof c === 'object' && !c.more ? c.n : null };
      }),
    });
    if (!ok) return;
  }
  // The form is out of reach while the question is asked, but the account may have changed.
  if (engine || bridge !== from) return;
  await execute(planFor(mode, sources));
}

/** How many of these numbers, in order, are not above `n`. */
function upTo(n: number, sorted: number[]): number {
  let lo = 0;
  for (let hi = sorted.length; lo < hi;) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] <= n) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * Back to what the last preview found. The filters may have changed since: what they now leave alone
 * is unticked, as someone just added to "never touch" must not go.
 */
export function openPreview() {
  const made = S.run.preview.peek();
  const filter = S.form.filter.peek();
  if (made && JSON.stringify(filterInUse(filter, made.categories)) !== JSON.stringify(filterInUse(made.filter, made.categories))) {
    if (!filtersUnderstood(made.categories)) return;
    const matches = makeMatcher(filter, made.categories, conversationIn(S.run.sources.peek()));
    // Their rank now: what has left the list since no longer comes before them.
    const gone = new Map([...leftRanks].map(([source, ranks]) => [source, [...ranks.values()].sort((a, b) => a - b)]));
    const now = ({ item }: S.Found): Item => ({ ...item, rank: item.rank - upTo(item.rank, gone.get(item.source) ?? []) });
    tickAll(false, S.run.found.items.filter(f => !matches(now(f))).map(f => f.item.key));
    S.run.preview.value = { ...made, filter, changed: true };
  }
  S.ui.view.value = 'results';
}

/** What to do with each one follows the options as they are now, like the confirmation. */
const asOptionsSay = (items: S.Found[]): S.Found[] => items.map(f => ({ ...f, action: proposedAction(f.item, S.form.options.peek()) }));
const tickedItems = () => asOptionsSay(S.run.found.items.filter(f => !S.run.unticked.has(f.item.key)));
const sourcesOf = (items: S.Found[]) => {
  const ids = new Set(items.map(f => f.item.source));
  return S.run.sources.peek().filter(s => ids.has(s.id));
};

/** Preview results: act on the ticked ones. */
export async function runSelection() {
  const items = tickedItems();
  if (!items.length || !bridge) return;
  const from = bridge;
  const sources = sourcesOf(items);
  const ok = await askConfirm({
    mode: 'selection',
    word: items.length > TYPE_TO_CONFIRM_ABOVE,
    messages: messagesFateOf(items),
    lists: sources.map(source => ({ source, count: items.filter(f => f.item.source === source.id).length })),
  });
  if (!ok || engine || bridge !== from) return;
  await execute({ mode: 'selection', sources, decide: () => null, items });
}

/** Preview results: go through the ticked ones one by one. */
export async function reviewSelection() {
  const items = tickedItems();
  if (!items.length || !bridge || engine) return;
  // Manual mode with a list given: the engine shows them without reading anything again.
  await execute({ mode: 'manual', sources: sourcesOf(items), decide: () => null, items });
}

/** After a run: go through what could not be removed, to try again, choose otherwise or keep. */
export async function reviewFailed() {
  const items = asOptionsSay(S.run.failed.items);
  if (!items.length || !bridge || engine) return;
  const from = bridge;
  await execute({ mode: 'manual', sources: sourcesOf(items), decide: () => null, items });
  // Stopped before the end: the others can still be gone through.
  if (bridge === from) S.run.failed.push(...items.filter(f => !S.run.outcomes.has(f.item.key)));
}

export function pause() {
  engine?.pause();
}

export function resume() {
  engine?.resume();
}

export function stop() {
  engine?.stop();
}

// ---- manual review ----------------------------------------------------------------------------------

export function currentReview(): S.Found | null {
  S.run.review.version.value;
  return S.run.review.items[S.run.reviewAt.value] ?? null;
}

/** The user's choice for the item on screen, then on to the next one. */
export function decide(decision: Decision) {
  const cur = currentReview();
  if (!cur || !engine || !canDecide()) return;
  const { key } = cur.item;
  // Refused by TikTok: the choice can be made again.
  if (S.run.decisions.has(key) && S.run.outcomes.get(key)?.outcome !== 'failed') return;
  if (decision !== 'keep' && !possibleActions(cur.item).includes(decision)) return;
  S.run.outcomes.delete(key);
  S.run.failed.set(S.run.failed.items.filter(f => f.item.key !== key));
  S.run.decisions.set(key, decision);
  engine.decide(cur.item, decision);
  goTo(S.run.reviewAt.peek() + 1);
}

/** Decisions are taken only while the review runs (not while it stops: they would never be carried out). */
export function canDecide(): boolean {
  const status = S.run.status.peek();
  return !!engine && (status === 'running' || status === 'paused');
}

/** Manual review: what to do with every item not reviewed yet, those still to be found included. */
let restRule: 'keep' | 'proposed' | null = null;

/** An item found while "all the rest" is set. */
function decideFound(item: Item, decision: Decision) {
  if (!engine || S.run.decisions.has(item.key)) return;
  S.run.decisions.set(item.key, decision);
  engine.decide(item, decision);
  S.run.reviewAt.value = S.run.review.items.length;
}

/** Still reading lists in the background (so more items may come for review). */
const stillReading = () => S.isActive.peek() && !!S.run.stats.peek()?.reading;

/** Every item not reviewed yet: keep them all, or give each its proposed action (after a confirmation). */
export async function decideRest(how: 'keep' | 'proposed') {
  if (!canDecide()) return;
  if (how === 'proposed') {
    const during = engine;
    const pending = S.run.review.items.filter(f => !S.run.decisions.has(f.item.key));
    const reading = stillReading();
    const ok = await askConfirm({
      mode: 'manual',
      word: reading || pending.length > TYPE_TO_CONFIRM_ABOVE,
      messages: reading ? messagesFateByForm() : messagesFateOf(pending),
      lists: S.run.sources.peek()
        .map(source => ({ source, count: reading ? null : pending.filter(f => f.item.source === source.id).length }))
        .filter(l => l.count !== 0),
    });
    if (!ok || engine !== during || !canDecide()) return;
  }
  restRule = how;
  applyRest(how);
  // Everything else is to be kept: reading on would only ask TikTok for nothing.
  if (how === 'keep') engine?.stopReading();
}

function applyRest(how: 'keep' | 'proposed') {
  const e = engine;
  if (!e) return;
  // Thousands at once: the window is drawn again after the last one only.
  batch(() => {
    for (const f of S.run.review.items) {
      if (S.run.decisions.has(f.item.key)) continue;
      const decision: Decision = how === 'keep' ? 'keep' : f.action;
      S.run.decisions.set(f.item.key, decision);
      e.decide(f.item, decision);
    }
    S.run.reviewAt.value = S.run.review.items.length;
  });
}

export function goTo(index: number) {
  const max = S.run.review.items.length;
  S.run.reviewAt.value = Math.max(0, Math.min(max, index));
}

/** The next item still waiting for a decision, from where the user is. */
export function nextUndecided(): number {
  const d = S.run.decisions;
  const items = S.run.review.items;
  for (let i = S.run.reviewAt.peek(); i < items.length; i++) if (!d.has(items[i].item.key)) return i;
  for (let i = 0; i < items.length; i++) if (!d.has(items[i].item.key)) return i;
  return items.length;
}

// ---- preview selection ----------------------------------------------------------------------------------

export function toggleTick(key: string) {
  if (S.run.unticked.has(key)) S.run.unticked.delete(key);
  else S.run.unticked.set(key, true);
}

export function tickAll(on: boolean, keys?: string[]) {
  const all = keys ?? S.run.found.items.map(f => f.item.key);
  batch(() => {
    for (const k of all) {
      if (on) S.run.unticked.delete(k);
      else S.run.unticked.set(k, true);
    }
  });
}

// ---- clipboard -------------------------------------------------------------------------------------------

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast('success', t('toast.copied'));
  } catch {
    toast('error', t('toast.copyFailed'));
  }
}
