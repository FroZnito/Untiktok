import { afterEach, describe, expect, it } from 'vitest';
import { CleanError } from '../src/core/engine';
import type { Media } from '../src/core/types';
import { forgetMedia, mediaBusy, mediaFailed, mediaOf, mediaStats, prefetch, retryMedia, setMediaSource } from '../src/ui/media';
import { item, tick } from './helpers';

const video = (url: string): Media => ({ video: { url, width: 9, height: 16 }, images: [], sound: null, duration: 5 });

/** A source whose answers come when the test says so. */
function controlled() {
  const calls: { key: string; done: (m: Media | null) => void; fail: (err?: Error) => void }[] = [];
  setMediaSource(i => new Promise((resolve, reject) => calls.push({ key: i.key, done: resolve, fail: (err = new Error('x')) => reject(err) })));
  return calls;
}
const answerAll = async (calls: ReturnType<typeof controlled>) => {
  for (let i = 0; i < calls.length; i++) {
    calls[i].done(null);
    await tick();
  }
};
afterEach(() => forgetMedia());

describe('what the players show', () => {
  it('uses the addresses of the list, without asking for anything', () => {
    const calls = controlled();
    const i = item(1, { media: video('https://a/1') });
    expect(mediaOf(i, true)).toEqual({ status: 'ready', media: video('https://a/1') });
    prefetch([i]);
    expect(mediaOf(item(2, { videoId: null })).status).toBe('none');
    expect(calls).toEqual([]);
  });

  it('asks once for fresh addresses when the first ones expired, then gives up', async () => {
    const calls = controlled();
    const i = item(1, { media: video('https://a/old') });
    mediaOf(i, true);
    mediaFailed(i);
    // The player may complain twice about the same address.
    mediaFailed(i);
    expect(mediaOf(i).status).toBe('loading');
    calls[0].done(video('https://a/new'));
    await tick();
    expect(mediaOf(i)).toMatchObject({ status: 'ready', media: { video: { url: 'https://a/new' } } });
    mediaFailed(i);
    expect(mediaOf(i).status).toBe('error');
    expect(calls).toHaveLength(1);
    retryMedia(i);
    expect(calls).toHaveLength(2);
    await answerAll(calls);
  });

  it('ignores a late answer once everything was forgotten', async () => {
    const calls = controlled();
    mediaOf(item(1), true);
    forgetMedia();
    mediaOf(item(1), true);
    calls[0].done(video('https://a/old'));
    await tick();
    expect(mediaOf(item(1)).status).toBe('loading');
    calls[1].done(video('https://a/new'));
    await tick();
    expect(mediaOf(item(1))).toMatchObject({ media: { video: { url: 'https://a/new' } } });
  });

  it('keeps a short queue when you skim through, two requests at a time, the one on screen first', async () => {
    const calls = controlled();
    for (let n = 1; n <= 30; n++) mediaOf(item(n), true);
    expect(mediaStats().running).toBe(2);
    expect(mediaStats().waiting).toBeLessThanOrEqual(6);
    calls[0].done(null);
    await tick();
    expect(calls[2].key).toBe('reposts:30');
    await answerAll(calls);
    expect(mediaStats()).toMatchObject({ running: 0, waiting: 0 });
    expect(calls.length).toBeLessThanOrEqual(10);
  });

  it('shows an error, to be tried again, when nothing could be fetched', async () => {
    const calls = controlled();
    mediaOf(item(1), true);
    expect(mediaBusy()).toBe(true);
    calls[0].fail();
    await tick();
    expect(mediaBusy()).toBe(false);
    expect(mediaOf(item(1)).status).toBe('error');
    // Deleted or private: there is nothing to try again.
    for (const [n, kind] of [[2, 'gone'], [3, 'denied']] as const) {
      mediaOf(item(n), true);
      calls.at(-1)!.fail(new CleanError(kind, 'x'));
      await tick();
      expect(mediaOf(item(n)).status, kind).toBe('none');
    }
  });
});
