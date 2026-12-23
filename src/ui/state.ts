/** Everything the window shows, as signals. Settings, the archive and the window's place persist. */

import { computed, signal } from '@preact/signals';
import type { EngineStatus, Halt, LogLevel, Params, RunMode, RunStats } from '../core/engine';
import { applies, defaultFilter, defaultOptions, leftOut, unused, type CleanOptions, type FilterField, type ItemFilter } from '../core/filters';
import { CATEGORIES, type Account, type Action, type ArchiveRecord, type Category, type Decision, type Item, type ItemOutcome, type Source } from '../core/types';
import { currentLang, detectLang } from '../i18n';
import type { BridgeOptions, Count } from '../platform/tiktok';
import { changeRecords, load, loadRecords, onStored, onTold, save } from '../platform/storage';

// ---- settings ----------------------------------------------------------------------------------------

export type SpeedPreset = 'safe' | 'balanced' | 'fast' | 'custom';

/** Nobody knows TikTok's limits: even "fast" stays close to what a person does by hand. */
export const SPEED_PRESETS: Record<Exclude<SpeedPreset, 'custom'>, { actionDelay: number; pageDelay: number }> = {
  safe: { actionDelay: 3000, pageDelay: 1200 },
  balanced: { actionDelay: 1500, pageDelay: 600 },
  fast: { actionDelay: 800, pageDelay: 350 },
};

export interface Settings {
  lang: 'auto' | 'fr' | 'en';
  theme: 'auto' | 'dark' | 'light';
  fab: boolean;
  /** Where the button is, from 0 to 1 across the page and down it. Moved with the mouse. */
  fabX: number;
  fabY: number;
  speed: SpeedPreset;
  actionDelay: number;
  pageDelay: number;
  adaptive: boolean;
  maxAttempts: number;
  cooldownEvery: number;
  cooldownMinutes: number;
  confirm: boolean;
  privacy: boolean;
  archive: boolean;
  notify: boolean;
  sound: boolean;
  /** Videos and sounds start by themselves when they are shown. */
  autoplay: boolean;
  /** The players' volume (0 to 1), kept from one to the next. */
  volume: number;
  muted: boolean;
}

export const defaultSettings: Settings = {
  lang: 'auto',
  theme: 'auto',
  fab: true,
  // On the right, above TikTok's own buttons: like, share, next video, volume.
  fabX: 1,
  fabY: 0.22,
  speed: 'balanced',
  actionDelay: SPEED_PRESETS.balanced.actionDelay,
  pageDelay: SPEED_PRESETS.balanced.pageDelay,
  adaptive: true,
  maxAttempts: 3,
  cooldownEvery: 200,
  cooldownMinutes: 2,
  confirm: true,
  privacy: false,
  archive: true,
  // Off until asked for: turning it on asks the browser's permission.
  notify: false,
  sound: true,
  autoplay: true,
  volume: 0.5,
  muted: false,
};

export const settings = signal<Settings>(defaultSettings);
export const updateSettings = (patch: Partial<Settings>) => (settings.value = { ...settings.value, ...patch });
export const resetSettings = () => (settings.value = { ...defaultSettings });

// ---- window -----------------------------------------------------------------------------------------

export type Tab = 'clean' | 'archive' | 'logs' | 'settings' | 'guide';
export type CleanView = 'form' | 'run' | 'review' | 'results';
export interface Rect { x: number; y: number; w: number; h: number }

export const MIN_W = 440;
export const MIN_H = 380;

export function defaultRect(): Rect {
  if (window.innerWidth < 320 || window.innerHeight < 240) return { x: 40, y: 40, w: 900, h: 680 };
  const w = Math.min(900, window.innerWidth - 32);
  const h = Math.min(680, window.innerHeight - 48);
  return { x: Math.max(16, window.innerWidth - w - 24), y: 24, w, h };
}

export function clampRect(r: Rect): Rect {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (vw < 320 || vh < 240) return r;
  const w = Math.max(Math.min(MIN_W, vw - 16), Math.min(r.w, vw - 16));
  const h = Math.max(Math.min(MIN_H, vh - 16), Math.min(r.h, vh - 16));
  return {
    w,
    h,
    x: Math.min(Math.max(8, r.x), Math.max(8, vw - w - 8)),
    y: Math.min(Math.max(8, r.y), Math.max(8, vh - h - 8)),
  };
}

export const ui = {
  open: signal(false),
  tab: signal<Tab>('clean'),
  view: signal<CleanView>('form'),
  rect: signal<Rect>({ x: 0, y: 0, w: 900, h: 680 }),
  filtersOpen: signal(false),
  pageLight: signal(false),
  /** TikTok shows a verification: our window makes room for it. */
  captcha: signal(false),
  /** Preview list: the item shown large, by key. */
  viewing: signal<string | null>(null),
};

export const isLight = computed(() => {
  const theme = settings.value.theme;
  return theme === 'auto' ? ui.pageLight.value : theme === 'light';
});

export const saveRect = () => save('rect', ui.rect.peek());

// ---- TikTok account ---------------------------------------------------------------------------------

/** `switched`: another account logged in from another tab, this page still shows the previous one. */
export type AccountState = 'detecting' | 'ok' | 'loggedOut' | 'unsupported' | 'switched';
export type CountState = Count | 'loading' | 'error';

export const tiktok = {
  state: signal<AccountState>('detecting'),
  me: signal<Account | null>(null),
  /** How much each list holds. */
  counts: signal<Partial<Record<Category, CountState>>>({}),
  /** The conversation open in TikTok right now, if any. */
  conversation: signal<Source | null>(null),
};

// ---- the form -----------------------------------------------------------------------------------------

export type CleanMode = 'auto' | 'manual';
export type FormOptions = CleanOptions & BridgeOptions;
const defaultFormOptions = (): FormOptions => ({ ...defaultOptions(), recallOrForMe: false, blockFollowers: false });

export const form = {
  categories: signal<Category[]>([]),
  options: signal<FormOptions>(defaultFormOptions()),
  filter: signal<ItemFilter>(defaultFilter()),
  mode: signal<CleanMode>('manual'),
};

export function toggleCategory(c: Category) {
  const on = new Set(form.categories.value);
  if (!on.delete(c)) on.add(c);
  form.categories.value = CATEGORIES.filter(x => on.has(x));
}
export const updateOptions = (patch: Partial<FormOptions>) => (form.options.value = { ...form.options.value, ...patch });
export const updateFilter = (patch: Partial<ItemFilter>) => (form.filter.value = { ...form.filter.value, ...patch });

/** Whether a filter means something for one of the chosen lists. */
export const fieldShown = (field: FilterField, categories: Category[]) => categories.some(c => applies(field, c));

/** Filters in use, among those that apply to the chosen lists. */
export function activeFilterCount(f: ItemFilter, categories: Category[]): number {
  const on = (field: FilterField, used: unknown) => !!used && fieldShown(field, categories);
  return [
    on('content', f.content.trim()), on('format', f.format !== 'all'), on('keepAccounts', f.keepAccounts.trim()), on('onlyAccounts', f.onlyAccounts.trim()),
    on('dates', f.afterDate || f.beforeDate), on('keepNewest', f.keepNewest), on('people', f.notMutual), on('people', f.skipVerified),
  ].filter(Boolean).length;
}

/** Lists chosen that the filters leave out (see `leftOut`). */
export const listsLeftOut = () => leftOut(form.filter.value, form.categories.value, tiktok.conversation.value);

/** Filters set earlier that mean nothing for what is chosen now (see `unused`). */
export const filtersUnused = () => unused(form.filter.value, form.categories.value);
export function dropUnused() {
  const none = defaultFilter();
  const drop = filtersUnused();
  updateFilter({
    ...(drop.includes('format') ? { format: none.format } : {}),
    ...(drop.includes('dates') ? { afterDate: none.afterDate, beforeDate: none.beforeDate } : {}),
    ...(drop.includes('onlyAccounts') ? { onlyAccounts: none.onlyAccounts } : {}),
  });
}

/** Back to no filter, except whose messages (it has its own place in the form). */
export const clearFilters = () => (form.filter.value = { ...defaultFilter(), whose: form.filter.value.whose });

// ---- a run --------------------------------------------------------------------------------------------

export interface Found {
  item: Item;
  action: Action;
}

export interface Result {
  item: Item;
  decision: Decision;
  outcome: ItemOutcome;
  error?: string;
  at: number;
}

/** A list that changes often: bump `version` instead of copying it. */
export class LiveList<T> {
  items: T[] = [];
  version = signal(0);
  constructor(private max = Infinity) {}
  push(...xs: T[]) {
    this.items.push(...xs);
    if (this.items.length > this.max) this.items.splice(0, this.items.length - this.max);
    this.version.value++;
  }
  set(xs: T[]) {
    this.items = xs;
    this.version.value++;
  }
  clear() {
    this.set([]);
  }
  touch() {
    this.version.value++;
  }
}

/** The same for a map: thousands of items may be decided at once. */
export class LiveMap<V> {
  private map = new Map<string, V>();
  version = signal(0);
  get size() {
    return this.map.size;
  }
  has(key: string) {
    return this.map.has(key);
  }
  get(key: string) {
    return this.map.get(key);
  }
  set(key: string, value: V) {
    this.map.set(key, value);
    this.version.value++;
  }
  delete(key: string) {
    if (this.map.delete(key)) this.version.value++;
  }
  clear() {
    this.map.clear();
    this.version.value++;
  }
}

/** What a preview was made with: the form may change while it stays there. */
export interface Preview {
  /** The filters its ticks follow. */
  filter: ItemFilter;
  categories: Category[];
  /** Lists that could not be read to the end. */
  unread: number;
  /** The filters changed since it was made. */
  changed: boolean;
}

export const run = {
  status: signal<EngineStatus>('idle'),
  mode: signal<RunMode | null>(null),
  stats: signal<RunStats | null>(null),
  /** What happened to each item, latest last. */
  results: new LiveList<Result>(400),
  /** Preview: everything found. */
  found: new LiveList<Found>(),
  preview: signal<Preview | null>(null),
  /** Preview: keys left unticked. */
  unticked: new LiveMap<true>(),
  /** Manual review: items shown one by one, and where the user is. */
  review: new LiveList<Found>(),
  reviewAt: signal(0),
  /** Manual review: decisions already taken, by key. */
  decisions: new LiveMap<Decision>(),
  /** Manual review: item keys whose action is done / failed, and what was really done. */
  outcomes: new LiveMap<{ outcome: ItemOutcome; decision: Decision; error?: string }>(),
  /** What could not be removed: it can be gone through again. */
  failed: new LiveList<Found>(),
  halt: signal<Halt>(null),
  /** What the run works on (a conversation stays the one open when it started). */
  sources: signal<Source[]>([]),
};

export const isActive = computed(() => ['running', 'paused', 'stopping'].includes(run.status.value));

// ---- logs, toasts, archive ----------------------------------------------------------------------------

export interface LogEntry {
  id: number;
  at: number;
  level: LogLevel;
  key: string;
  params?: Params;
}

export const logs = new LiveList<LogEntry>(600);

export interface Toast {
  id: number;
  kind: 'info' | 'success' | 'warn' | 'error';
  text: string;
}

export const toasts = signal<Toast[]>([]);

/** Kept in this browser only (IndexedDB). Past this many, the oldest go, and the user is told. */
export const ARCHIVE_MAX = 100_000;
export const archive = new LiveList<ArchiveRecord>();
/** Some of the archive could not be kept: 'full' (not saved) or 'trimmed' (oldest removed). */
export const archiveProblem = signal<null | 'full' | 'trimmed'>(null);

/** Removed while the archive was still loading: they must not come back with it. Null once it is loaded. */
let droppedEarly: Set<string> | null = new Set();

/** Records from here, from the browser or from another tab: each one once, in order. */
function mergeArchive(put: ArchiveRecord[], drop: string[] = []) {
  for (const id of drop) droppedEarly?.add(id);
  const items = archive.items;
  if (put.length + drop.length > 20) {
    const all = new Map(items.map(r => [r.id, r]));
    for (const r of put) all.set(r.id, r);
    for (const id of drop) all.delete(id);
    return archive.set([...all.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)));
  }
  // During a run, one at a time: the list, already in order, is not gone through each time.
  const placeOf = (id: string) => {
    let lo = 0;
    let hi = items.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (items[mid].id < id) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  for (const r of put) {
    const at = placeOf(r.id);
    items.splice(at, items[at]?.id === r.id ? 1 : 0, r);
  }
  for (const id of drop) {
    const at = placeOf(id);
    if (items[at]?.id === id) items.splice(at, 1);
  }
  archive.touch();
}

/** Adds, changes or removes records, here and in the browser at once: closing the tab loses nothing. */
export function changeArchive(put: ArchiveRecord[], drop: string[] = []) {
  mergeArchive(put, drop);
  const tooMany = archive.items.length - ARCHIVE_MAX;
  if (tooMany > 0) {
    const oldest = archive.items.slice(0, tooMany).map(r => r.id);
    archive.set(archive.items.slice(tooMany));
    drop = [...drop, ...oldest];
    archiveProblem.value = 'trimmed';
  }
  // Never drop anything when it does not fit: it stays in this tab, and the user is asked to export.
  void changeRecords(put, drop).then(ok => {
    if (!ok) archiveProblem.value = 'full';
  });
}

/** The archive of the account logged in now: another account never sees it. */
export function myArchive(): ArchiveRecord[] {
  archive.version.value;
  const me = tiktok.me.value?.id;
  return me ? archive.items.filter(r => r.owner === me) : [];
}

export function clearMyArchive() {
  const me = tiktok.me.peek()?.id;
  if (!me) return;
  archiveProblem.value = null;
  changeArchive([], archive.items.filter(r => r.owner === me).map(r => r.id));
}

// ---- confirm dialog -----------------------------------------------------------------------------------

export interface ConfirmDialog {
  mode: RunMode;
  /** What it will remove: each list, with how many when it is known. */
  lists: { source: Source; count: number | null }[];
  /** Lists chosen that the filters leave out. */
  leftOut?: Category[];
  /** Filters set that change nothing here. */
  unused?: FilterField[];
  /** Messages: removed for everyone (mine), on my side only, or some of each. */
  messages: 'recall' | 'forMe' | 'both';
  /** The user must type a word first. */
  word: boolean;
  resolve: (ok: boolean) => void;
}

export const confirmDialog = signal<ConfirmDialog | null>(null);

// ---- persistence ----------------------------------------------------------------------------------------

export function initState() {
  settings.value = load('settings', defaultSettings);
  ui.rect.value = clampRect(load('rect', defaultRect()));
  const chosen = load<Category[]>('categories', []);
  form.categories.value = CATEGORIES.filter(c => chosen.includes(c));
  form.options.value = load('options', defaultFormOptions());
  form.filter.value = load('filter', defaultFilter());
  form.mode.value = load<CleanMode>('mode', 'manual');
  void loadRecords<ArchiveRecord>().then(stored => {
    const here = new Set(archive.items.map(r => r.id));
    mergeArchive(stored.filter(r => !droppedEarly?.has(r.id) && !here.has(r.id)));
    droppedEarly = null;
  });
  applyLang();
  onStored('settings', () => (settings.value = load('settings', defaultSettings)));
  onTold(message => {
    if (message.kind === 'archive') mergeArchive(message.put as ArchiveRecord[], message.drop);
  });
  settings.subscribe(s => {
    save('settings', s);
    applyLang();
  });
  form.categories.subscribe(v => save('categories', v));
  form.options.subscribe(v => save('options', v));
  form.filter.subscribe(v => save('filter', v));
  form.mode.subscribe(v => save('mode', v));
}

function applyLang() {
  const l = settings.peek().lang;
  currentLang.value = l === 'auto' ? detectLang() : l;
}
