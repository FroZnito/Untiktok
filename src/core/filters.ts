/** Which items a run picks, and what it does to each one. Pure, so it can be tested. */

import type { Action, Category, Item, Source } from './types';

export interface ItemFilter {
  /** Videos, photo posts or both (video lists only). */
  format: 'all' | 'video' | 'photo';
  /** Texts separated by commas: one of them must appear (case and accents ignored). '' means any. */
  content: string;
  /** Accounts never touched (@name or name, separated by commas or spaces). */
  keepAccounts: string;
  /** Only these accounts. '' means all. */
  onlyAccounts: string;
  /** Only items dated on or after this day (YYYY-MM-DD, local time). */
  afterDate: string | null;
  /** Only items dated before the end of this day. */
  beforeDate: string | null;
  /** Leave alone the N most recent items of each list. */
  keepNewest: number | null;
  /** Following and followers: only the people it does not go both ways with. */
  notMutual: boolean;
  /** Following and followers: leave verified accounts alone. */
  skipVerified: boolean;
  /** Messages: only the ones I sent, or the whole conversation. */
  whose: 'mine' | 'all';
}

export interface CleanOptions {
  /** Messages: ask TikTok to remove mine for everyone, not only for me. */
  recall: boolean;
}

/** Typed, but the browser cannot read it (31/06, a date without its year): not the same as nothing. */
export const BAD_DAY = '?';
export const BAD_NUMBER = -1;

export const defaultFilter = (): ItemFilter => ({
  format: 'all', content: '', keepAccounts: '', onlyAccounts: '', afterDate: null, beforeDate: null,
  keepNewest: null, notMutual: false, skipVerified: false, whose: 'mine',
});

export const defaultOptions = (): CleanOptions => ({ recall: true });

/** Lists of videos (and photo posts). */
export const VIDEO_LISTS: Category[] = ['reposts', 'favorites', 'likes', 'posts', 'drafts'];
export const PEOPLE_LISTS: Category[] = ['following', 'followers'];
/** What nobody can put back once it is removed. */
export const IRREVERSIBLE: Category[] = ['comments', 'posts', 'drafts', 'messages'];

export type FilterField = 'format' | 'content' | 'keepAccounts' | 'onlyAccounts' | 'dates' | 'keepNewest' | 'people';

/** Whether a filter means something for a category. */
export function applies(field: FilterField, category: Category): boolean {
  switch (field) {
    case 'format': return VIDEO_LISTS.includes(category);
    // Messages: the conversation with one of them, and what they say in a group.
    case 'keepAccounts': return !['posts', 'drafts'].includes(category);
    case 'onlyAccounts': return !OWN.includes(category);
    // Sounds and people have no date in TikTok's lists.
    case 'dates': return !PEOPLE_LISTS.includes(category) && category !== 'sounds';
    case 'people': return PEOPLE_LISTS.includes(category);
    case 'content':
    case 'keepNewest': return true;
  }
}

/** Lists where the author is the user (or, in a conversation, always the same two people). */
const OWN: Category[] = ['posts', 'drafts', 'messages'];

/** The filters set, without those that mean nothing for any of the lists chosen (they are not even shown). */
export function filterInUse(f: ItemFilter, chosen: Category[]): ItemFilter {
  const none = defaultFilter();
  const on = (field: FilterField) => chosen.some(c => applies(field, c));
  return {
    ...f,
    format: on('format') ? f.format : none.format,
    keepAccounts: on('keepAccounts') ? f.keepAccounts : none.keepAccounts,
    onlyAccounts: on('onlyAccounts') ? f.onlyAccounts : none.onlyAccounts,
    ...(on('dates') ? {} : { afterDate: none.afterDate, beforeDate: none.beforeDate }),
    ...(on('people') ? {} : { notMutual: none.notMutual, skipVerified: none.skipVerified }),
    whose: chosen.includes('messages') ? f.whose : none.whose,
  };
}

/**
 * Lists chosen along with others, that a filter in use can tell nothing about: people have no date, my
 * own posts are not "from these accounts"… Emptying them whole is not what was asked for: they are
 * left out, and the user is told. So is the conversation with someone never to be touched.
 */
export function leftOut(filter: ItemFilter, chosen: Category[], conversation?: Source | null): Category[] {
  const f = filterInUse(filter, chosen);
  const other = conversation?.username;
  // Not known (null): it may be with one of them.
  const kept = entries(f.keepAccounts).length > 0 && (other === null || (!!other && parseAccounts(f.keepAccounts).includes(other.toLowerCase())));
  return chosen.filter(c =>
    (c === 'messages' && kept)
    || (f.format !== 'all' && !applies('format', c))
    || (!!(f.afterDate || f.beforeDate) && !applies('dates', c))
    || (entries(f.onlyAccounts).length > 0 && !applies('onlyAccounts', c)));
}

/** Filters set that would leave lists out, but mean nothing for any of those chosen: they are not shown, nor used. */
export function unused(f: ItemFilter, chosen: Category[]): FilterField[] {
  const set: [FilterField, unknown][] = [
    ['format', f.format !== 'all'], ['dates', f.afterDate || f.beforeDate], ['onlyAccounts', entries(f.onlyAccounts).length],
  ];
  return chosen.length ? set.filter(([field, on]) => on && !chosen.some(c => applies(field, c))).map(([field]) => field) : [];
}

export const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** NaN for what is no day. A year typed with two digits (24) is given as 0024: no day either. */
function dayStart(date: string): number {
  const [, y, m, d] = /^(\d{4,6})-(\d{2})-(\d{2})$/.exec(date) ?? [];
  return Number(y) >= 1000 ? new Date(Number(y), Number(m) - 1, Number(d)).getTime() : NaN;
}
export const isBadDay = (date: string | null) => date !== null && Number.isNaN(dayStart(date));

/** The end of a day (the next one's start: days are not always 24 h long). */
function dayEnd(date: string): number {
  const next = new Date(dayStart(date));
  next.setDate(next.getDate() + 1);
  return next.getTime();
}

const entries = (list: string) => list.split(/[\s,;]+/).filter(Boolean);

/**
 * The address of a profile or of one of its videos: the short ones (vm.tiktok.com/…) do not say whose.
 * A second @ further on is another account, stuck to the first.
 */
const PROFILE = /^(?:https?:\/\/)?(?:[\w-]+\.)*tiktok\.com\/@([\w.]*\w)(?:[/?#][^@]*)?$/i;
const NAME = /^(?:@([\w.]*\w)(?:[/?#][^@]*)?|(?!(?:[\w-]+\.)*tiktok\.com$)([\w.]*\w))$/i;

/** The username typed as @name, name or an address, or null when it is none of these. */
function accountIn(entry: string): string | null {
  const m = PROFILE.exec(entry) ?? NAME.exec(entry);
  return (m?.[1] ?? m?.[2])?.toLowerCase() ?? null;
}

/** "@Someone, tiktok.com/@other?lang=fr" → ['someone', 'other'] */
export const parseAccounts = (list: string): string[] => [...new Set(entries(list).flatMap(e => accountIn(e) ?? []))];

/** Entries that name nobody, as they were typed: a filter must not seem to protect someone it does not. */
export const badAccounts = (list: string): string[] => [...new Set(entries(list).filter(e => accountIn(e) === null))];

/** What was typed in the filters in use, and cannot be understood: nothing may be removed with that. */
export function misread(filter: ItemFilter, chosen: Category[]): { accounts: string[]; day: boolean; number: boolean } {
  const f = filterInUse(filter, chosen);
  return {
    accounts: badAccounts(`${f.keepAccounts} ${f.onlyAccounts}`),
    day: isBadDay(f.afterDate) || isBadDay(f.beforeDate),
    number: f.keepNewest === BAD_NUMBER,
  };
}

const words = (content: string) => content.split(',').map(w => normalize(w.trim())).filter(Boolean);

/** Prepares a filter once for a whole run over the lists chosen. What a filter cannot tell is left alone. */
export function makeMatcher(filter: ItemFilter, chosen: Category[], conversation?: Source | null): (item: Item) => boolean {
  const f = filterInUse(filter, chosen);
  // Something to keep was not understood: nobody can tell what may go.
  const bad = misread(filter, chosen);
  if (bad.accounts.length || bad.day || bad.number) return () => false;
  const out = new Set(leftOut(filter, chosen, conversation));
  const needles = words(f.content);
  const keep = new Set(parseAccounts(f.keepAccounts));
  const only = new Set(parseAccounts(f.onlyAccounts));
  const from = f.afterDate ? dayStart(f.afterDate) : null;
  const to = f.beforeDate ? dayEnd(f.beforeDate) : null;

  return item => {
    const on = (field: FilterField) => applies(field, item.category);
    if (out.has(item.category)) return false;
    if (item.category === 'messages' && f.whose === 'mine' && !item.mine) return false;
    if (f.format !== 'all' && item.kind !== f.format) return false;
    if (needles.length) {
      // The author tells items apart, except where it is always the same: my name would match all my posts.
      const author = OWN.includes(item.category) ? null : item.author;
      const text = normalize([item.title, item.text, author?.name, author?.username].filter(Boolean).join('\n'));
      if (!needles.some(n => text.includes(n))) return false;
    }
    if (keep.size || only.size) {
      const who = item.author?.username?.toLowerCase() ?? null;
      if (who && keep.has(who)) return false;
      // Whose it is can't be told: it might be one to keep.
      if (!who && keep.size && on('keepAccounts') && !(item.category === 'messages' && item.mine)) return false;
      if (only.size && on('onlyAccounts') && !(who && only.has(who))) return false;
    }
    if (from !== null || to !== null) {
      // No date known: a date filter can't tell, so the item is left alone.
      if (!(item.createdAt > 0)) return false;
      if ((from !== null && item.createdAt < from) || (to !== null && item.createdAt >= to)) return false;
    }
    // Pinned posts come first whatever their date: how recent they are can't be told either.
    if (f.keepNewest && (item.pinned || item.rank < f.keepNewest)) return false;
    if (on('people')) {
      if (f.notMutual && (item.relation === 'mutual' || item.relation === null)) return false;
      if (f.skipVerified && item.author?.verified) return false;
    }
    return true;
  };
}

/** The action proposed for an item the filter lets through. */
export const proposedAction = (item: Item, o: CleanOptions): Action =>
  item.category === 'messages' && item.mine && o.recall ? 'recall' : 'remove';

/** What a run does with each item: an action, or null to leave it alone. */
export function makeDecider(f: ItemFilter, o: CleanOptions, chosen: Category[], conversation?: Source | null): (item: Item) => Action | null {
  const matches = makeMatcher(f, chosen, conversation);
  return item => (matches(item) ? proposedAction(item, o) : null);
}

/** The actions that make sense for an item in manual review. */
export const possibleActions = (item: Item): Action[] =>
  item.category === 'messages' && item.mine ? ['recall', 'remove'] : ['remove'];
