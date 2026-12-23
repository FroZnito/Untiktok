/**
 * What the players show. Most items come with their addresses; a comment or a shared video has to be
 * asked for, and addresses expire after some hours: a player that fails asks for fresh ones, once.
 */

import { signal } from '@preact/signals';
import { CleanError } from '../core/engine';
import type { Item, Media } from '../core/types';

export type MediaState =
  | { status: 'loading' }
  | { status: 'ready'; media: Media }
  | { status: 'none' }
  | { status: 'error' };

const MAX_KEPT = 300;
/** At most this many requests at once. */
const AT_ONCE = 2;
/** Requests waiting their turn: when you skim through, the ones you went past are dropped. */
const MAX_WAITING = 6;

const asked = new Map<string, MediaState>();
/** Items whose first addresses failed: the next failure is final. */
const refreshed = new Set<string>();
/** Bumped when an answer arrives: components showing it render again. */
export const mediaVersion = signal(0);

let running = 0;
let waiting: { key: string; run: () => void }[] = [];

/** Where fresh addresses come from: the bridge, set by the controller. */
let source: (item: Item) => Promise<Media | null> = async () => null;
export function setMediaSource(get: (item: Item) => Promise<Media | null>) {
  source = get;
}

/** The item has something to play or to look at. */
export const playable = (item: Item) => !!(item.media || item.videoId);

function next() {
  while (running < AT_ONCE && waiting.length) waiting.shift()!.run();
}

function ask(item: Item, first: boolean): MediaState {
  const loading: MediaState = { status: 'loading' };
  asked.set(item.key, loading);
  const settle = (state: MediaState) => {
    // Forgotten or asked again meanwhile: this answer is for nobody.
    if (asked.get(item.key) !== loading) return;
    asked.set(item.key, state);
    mediaVersion.value++;
  };
  const run = () => {
    running++;
    source(item)
      .then(media => settle(media ? { status: 'ready', media } : { status: 'none' }), err => settle({
        // Deleted or private: trying again would change nothing.
        status: err instanceof CleanError && (err.kind === 'gone' || err.kind === 'denied') ? 'none' : 'error',
      }))
      .finally(() => {
        running--;
        next();
      });
  };
  if (first) waiting.unshift({ key: item.key, run });
  else waiting.push({ key: item.key, run });
  for (const dropped of waiting.splice(MAX_WAITING)) asked.delete(dropped.key);
  next();
  for (const key of asked.keys()) {
    if (asked.size <= MAX_KEPT) break;
    if (asked.get(key)!.status !== 'loading') asked.delete(key);
  }
  return loading;
}

/** What to show for an item right now. Asks for it the first time (`first`: it is on screen). */
export function mediaOf(item: Item, first = false): MediaState {
  const had = asked.get(item.key);
  if (had) {
    // Now on screen while still waiting its turn (it was prepared ahead): it goes first.
    const at = first && had.status === 'loading' ? waiting.findIndex(w => w.key === item.key) : -1;
    if (at > 0) waiting.unshift(...waiting.splice(at, 1));
    return had;
  }
  if (item.media) return { status: 'ready', media: item.media };
  return item.videoId ? ask(item, first) : { status: 'none' };
}

/** Ask now for what the next items need, so it is there when the user gets to them. */
export function prefetch(items: Item[]) {
  for (const item of items) if (!item.media && item.videoId && !asked.has(item.key)) ask(item, false);
}

/** A player could not play its address: ask for a fresh one the first time, give up after that. */
export function mediaFailed(item: Item) {
  if (asked.get(item.key)?.status === 'loading') return;
  if (refreshed.has(item.key) || !(item.videoId || item.category === 'sounds')) asked.set(item.key, { status: 'error' });
  else {
    refreshed.add(item.key);
    ask(item, true);
  }
  mediaVersion.value++;
}

/** The user asks to try again. */
export function retryMedia(item: Item) {
  refreshed.add(item.key);
  if (item.videoId || item.category === 'sounds') ask(item, true);
  else asked.delete(item.key);
  mediaVersion.value++;
}

/** A new run or another account: every answer goes, those still on their way included. */
export function forgetMedia() {
  waiting = [];
  asked.clear();
  refreshed.clear();
  mediaVersion.value++;
}

/** TikTok is being asked for something to play. */
export const mediaBusy = () => running > 0;

/** For the tests: what is kept and what is waiting. */
export const mediaStats = () => ({ kept: asked.size, waiting: waiting.length, running });
