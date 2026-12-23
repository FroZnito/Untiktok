/** How things are written and drawn in the window. */

import { settings, type LogEntry } from './state';
import type { FilterField } from '../core/filters';
import type { Category, Decision, Item, ItemKind } from '../core/types';
import { currentLang, t } from '../i18n';
import type { IconName } from './components/Icon';

export const CATEGORY_ICON: Record<Category, IconName> = {
  reposts: 'repost',
  favorites: 'bookmark',
  likes: 'heart',
  sounds: 'music',
  comments: 'message',
  posts: 'film',
  drafts: 'draft',
  following: 'userMinus',
  followers: 'users',
  messages: 'send',
};

export const KIND_ICON: Record<ItemKind, IconName> = {
  video: 'film',
  photo: 'image',
  sound: 'music',
  comment: 'message',
  reply: 'message',
  person: 'user',
  message: 'send',
};

/** The name of a filter that can be left without effect. */
export const filterLabel = (field: FilterField) => t(field === 'dates' ? 'filter.dates' : field === 'format' ? 'filter.format' : 'filter.onlyAccounts');
export const categoryLabel = (c: Category) => t(`cat.${c}`);
export const kindLabel = (k: ItemKind) => t(`kind.${k}`);
/** A list as it is named in a sentence: "Reposts", "Messages · Name". */
export const sourceLabel = (category: Category, name?: string | null) => (name ? `${categoryLabel(category)} · ${name}` : categoryLabel(category));

export const ACTION_ICON: Record<Decision, IconName> = { remove: 'trash', recall: 'users', keep: 'check' };

/** What the button does, said for this list: "Ne plus aimer", "Se désabonner"… */
export const actionLabel = (a: Decision, category: Category) =>
  a === 'keep' ? t('action.keep') : a === 'recall' ? t('action.recall') : t(`remove.${category}`);
/** Once it is done: "Repost retiré", "Commentaire supprimé"… */
export const doneLabel = (a: Decision, category: Category) =>
  a === 'keep' ? t('done.keep') : a === 'recall' ? t('done.recall') : t(`done.${category}`);

export const initials = (name: string) =>
  name.replace(/^@/, '').split(/[\s._]+/).filter(Boolean).slice(0, 2).map(w => [...w][0]?.toUpperCase() ?? '').join('') || '?';

export const truncate = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

/** The name an item goes by in a list. */
export function headline(item: Item): string {
  if (item.kind === 'person') return item.author?.name || item.author?.username || '?';
  if (item.kind === 'sound') return item.title || t('kind.sound');
  if (item.category === 'messages') return item.text || t(item.videoId ? 'msg.video' : 'msg.other');
  return item.text || item.title || t('item.noText');
}

export const handle = (item: Item) => (item.author?.username ? `@${item.author.username}` : item.author?.name ?? '');

export const formatDate = (ms: number) =>
  ms ? new Date(ms).toLocaleString(currentLang.value, { dateStyle: 'short', timeStyle: 'short' }) : '';

export const formatDay = (ms: number) =>
  ms ? new Date(ms).toLocaleDateString(currentLang.value, { dateStyle: 'medium' }) : '';

/** 75 → "1:15" */
export function clock(seconds: number | null | undefined): string {
  if (seconds === null || seconds === undefined || !Number.isFinite(seconds)) return '0:00';
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(s % 60).padStart(2, '0')}`;
}

const KNOWN_ERRORS: Record<string, string> = {
  TIMEOUT: 'error.timeout', timeout: 'error.timeout', NETWORK: 'error.network', EMPTY: 'error.empty', VERIFY: 'error.verify',
  TOO_OFTEN: 'error.tooOften', SESSION: 'error.session', INVALID: 'error.invalid', NOT_REMOVED: 'error.notRemoved',
  NO_FOLLOWER_REMOVAL: 'error.noFollowerRemoval', STILL_BLOCKED: 'error.stillBlocked', MAYBE_BLOCKED: 'error.maybeBlocked', NO_CONVERSATION: 'error.noConversation',
  NO_STATUS: 'error.noStatus', 'account changed': 'error.accountChanged',
};

/** Names typed that cannot be accounts. They stay hidden in discreet mode, like any other name. */
export const badAccountsText = (names: string[]) => t('filter.badAccounts', { what: settings.value.privacy ? '…' : names.join(', ') });

/** Errors in words. Unknown ones stay as they are (useful in bug reports). */
export function errorText(error: string | undefined): string {
  if (!error) return '';
  const key = KNOWN_ERRORS[error];
  if (key) return t(key);
  if (error.startsWith('RECALL_REFUSED')) return `${t('error.recallRefused')}${truncate(error.slice(14), 120)}`;
  return truncate(error, 160);
}

/** A line of the log: lists and errors are written in the current language. */
export function logText(e: Pick<LogEntry, 'key' | 'params'>): string {
  const p = e.params;
  if (!p) return t(e.key);
  return t(e.key, {
    ...p,
    ...(p.category !== undefined ? { what: sourceLabel(p.category as Category, String(p.name ?? '')) } : {}),
    ...(p.error !== undefined ? { error: errorText(String(p.error)) } : {}),
  });
}
