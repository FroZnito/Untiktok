/** The players: a video, a sound with its slider, or the pictures of a photo post. One plays at a time. */

import { useEffect, useRef, useState } from 'preact/hooks';
import type { Item, Media } from '../../core/types';
import { t } from '../../i18n';
import { quietPage } from '../../platform/page';
import { clock, KIND_ICON } from '../format';
import { mediaFailed, mediaOf, mediaVersion, retryMedia } from '../media';
import * as S from '../state';
import { Icon } from './Icon';
import { Button } from './primitives';

let playing: HTMLMediaElement | null = null;

/** Called when one of our players starts: the others stop, TikTok's own included. */
function takeOver(el: HTMLMediaElement) {
  if (playing && playing !== el) playing.pause();
  playing = el;
  quietPage();
}

/** Lets go of the file: a player taken off the page would otherwise keep downloading (and playing). */
function unload(el: HTMLMediaElement | null) {
  if (!el) return;
  el.pause();
  el.removeAttribute('src');
  el.load();
  if (playing === el) playing = null;
}

/** Starts by itself with the volume the user last chose; without sound when the browser insists. */
async function autoStart(el: HTMLMediaElement, forced: { current: boolean }) {
  try {
    await el.play();
  } catch (err) {
    if ((err as Error)?.name !== 'NotAllowedError' || !(el instanceof HTMLVideoElement)) return;
    forced.current = true;
    el.muted = true;
    await el.play().catch(() => undefined);
  }
}

function VideoPlayer({ item, video }: { item: Item; video: NonNullable<Media['video']> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const forced = useRef(false);
  useEffect(() => {
    const el = ref.current!;
    const { volume, muted, autoplay } = S.settings.peek();
    el.volume = volume;
    el.muted = muted;
    if (autoplay) void autoStart(el, forced);
    return () => unload(el);
  }, []);
  const ratio = video.width && video.height ? `${video.width} / ${video.height}` : '9 / 16';
  return (
    <div class="media priv" style={{ aspectRatio: ratio }}>
      <video
        ref={ref}
        src={video.url}
        poster={item.cover ?? undefined}
        controls
        loop
        playsInline
        preload="auto"
        onPlay={e => takeOver(e.currentTarget)}
        onVolumeChange={e => {
          const { volume, muted } = e.currentTarget;
          // Muted by the browser, not by the user: their choice stays.
          if (forced.current && muted) return;
          forced.current = false;
          const s = S.settings.peek();
          if (s.volume !== volume || s.muted !== muted) S.updateSettings({ volume, muted });
        }}
        onError={() => mediaFailed(item)}
      />
    </div>
  );
}

/** A sound: play, and a slider to move through it. */
export function SoundPlayer({ item, sound, duration, autoplay = false, bare = false }: {
  item: Item; sound: NonNullable<Media['sound']>; duration: number | null; autoplay?: boolean;
  /** Without the cover and the title (the row around it shows them). */
  bare?: boolean;
}) {
  const ref = useRef<HTMLAudioElement>(null);
  const forced = useRef(false);
  const [on, setOn] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(duration ?? 0);
  const { volume, muted } = S.settings.value;

  useEffect(() => {
    const el = ref.current!;
    if (autoplay && S.settings.peek().autoplay) void autoStart(el, forced);
    return () => unload(el);
  }, []);
  useEffect(() => {
    ref.current!.volume = volume;
    ref.current!.muted = muted;
  }, [volume, muted]);

  const toggle = () => {
    const el = ref.current!;
    if (el.paused) void el.play().catch(() => undefined);
    else el.pause();
  };
  const seek = (to: number) => {
    setAt(to);
    ref.current!.currentTime = to;
  };
  return (
    <div class={`sound${bare ? ' bare' : ''}`} onClick={e => e.stopPropagation()}>
      {/* Many rows can be on screen: nothing is downloaded before the first play. */}
      <audio
        ref={ref}
        src={sound.url}
        preload={autoplay ? 'auto' : 'none'}
        loop={false}
        onPlay={e => {
          takeOver(e.currentTarget);
          setOn(true);
        }}
        onPause={() => setOn(false)}
        onEnded={() => setOn(false)}
        onTimeUpdate={e => setAt(e.currentTarget.currentTime)}
        onLoadedMetadata={e => Number.isFinite(e.currentTarget.duration) && setLength(e.currentTarget.duration)}
        onError={() => mediaFailed(item)}
      />
      {!bare && (
        <div class="sound-head">
          <span class={`disc priv${on ? ' on' : ''}`}>{sound.cover ? <img src={sound.cover} alt="" /> : <Icon name="music" size="sm" />}</span>
          <div class="grow">
            <b class="priv ellipsis">{sound.title || t('kind.sound')}</b>
            <span class="priv ellipsis">{sound.author}</span>
          </div>
        </div>
      )}
      <div class="sound-bar">
        <button type="button" class="play" onClick={toggle} aria-label={t(on ? 'player.pause' : 'player.play')} title={t(on ? 'player.pause' : 'player.play')}>
          <Icon name={on ? 'pause' : 'play'} size="sm" />
        </button>
        <span class="time">{clock(at)}</span>
        <input
          type="range"
          class="seek"
          min={0}
          max={Math.max(length, 0.1)}
          step={0.1}
          value={Math.min(at, length)}
          style={{ '--at': `${length ? Math.min(100, (at / length) * 100) : 0}%` }}
          aria-label={t('player.seek')}
          aria-valuetext={`${clock(at)} / ${clock(length)}`}
          onInput={e => seek(Number(e.currentTarget.value))}
        />
        <span class="time">{clock(length)}</span>
        {!bare && (
          <button type="button" class="play quiet" onClick={() => S.updateSettings({ muted: !muted })} aria-pressed={muted} aria-label={t(muted ? 'player.unmute' : 'player.mute')} title={t(muted ? 'player.unmute' : 'player.mute')}>
            <Icon name={muted ? 'volumeOff' : 'volume'} size="sm" />
          </button>
        )}
      </div>
    </div>
  );
}

function Photos({ images }: { images: string[] }) {
  const [at, setAt] = useState(0);
  const n = images.length;
  const go = (by: number) => setAt((at + by + n) % n);
  // The next one is ready when the user gets to it.
  useEffect(() => {
    if (n > 1) new Image().src = images[(at + 1) % n];
  }, [at]);
  return (
    <div class="media photos priv">
      <img src={images[at]} alt={t('player.photo', { i: at + 1, n })} draggable={false} />
      {n > 1 && (
        <>
          <button type="button" class="turn left" onClick={() => go(-1)} aria-label={t('player.prevPhoto')}><Icon name="chevronLeft" /></button>
          <button type="button" class="turn right" onClick={() => go(1)} aria-label={t('player.nextPhoto')}><Icon name="chevronLeft" /></button>
          <span class="pager">{at + 1} / {n}</span>
        </>
      )}
    </div>
  );
}

/** Whatever an item has to play or to look at. */
export function MediaPreview({ item }: { item: Item }) {
  mediaVersion.value;
  const m = mediaOf(item, true);
  if (m.status === 'loading') {
    return <div class="media-wrap"><div class="media loading" aria-busy="true"><span class="spinner" /><span class="muted">{t('player.loading')}</span></div></div>;
  }
  if (m.status !== 'ready') {
    return (
      <div class="media-wrap">
        <div class="media failed">
          {item.cover ? <img class="ghost-cover priv" src={item.cover} alt="" /> : <Icon name={KIND_ICON[item.kind]} />}
          <span class="muted">{t(m.status === 'error' ? 'player.error' : 'player.none')}</span>
          {m.status === 'error' && <Button small variant="ghost" icon="refresh" onClick={() => retryMedia(item)}>{t('action.retry')}</Button>}
        </div>
      </div>
    );
  }
  const { video, images, sound, duration } = m.media;
  return (
    <div class="media-wrap">
      {video && <VideoPlayer key={video.url} item={item} video={video} />}
      {images.length > 0 && <Photos key={images[0]} images={images} />}
      {/* A video has its own sound: the player is for sounds and photo posts. */}
      {!video && sound && <SoundPlayer key={sound.url} item={item} sound={sound} duration={duration} autoplay />}
    </div>
  );
}
