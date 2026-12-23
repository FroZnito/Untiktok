import { useEffect, useRef, useState } from 'preact/hooks';
import { VIDEO_LISTS } from '../../core/filters';
import type { Category, Item } from '../../core/types';
import { fmt, t } from '../../i18n';
import { tickAll, toggleTick } from '../controller';
import { CATEGORY_ICON, categoryLabel, clock, formatDate, handle, headline } from '../format';
import { mediaOf, mediaVersion, playable } from '../media';
import * as S from '../state';
import { Icon } from '../components/Icon';
import { ItemCard } from '../components/ItemDetails';
import { SoundPlayer } from '../components/Player';
import { Banner, Button, Empty, Segmented } from '../components/primitives';
import { Thumb } from '../components/Thumb';
import { Unread } from './RunView';

/** How many are drawn at first, and with each "show more". */
const STEP = 60;

/** Preview: everything found, ticked, before anything is removed. */
export function ResultsView() {
  S.run.found.version.value;
  S.run.unticked.version.value;
  const { unticked } = S.run;
  const [only, setOnly] = useState<Category | 'all'>('all');
  const all = S.run.found.items;
  const lists = new Map<Category, S.Found[]>();
  for (const f of all) {
    const list = lists.get(f.item.category);
    if (list) list.push(f);
    else lists.set(f.item.category, [f]);
  }
  const shown = [...lists].filter(([c]) => only === 'all' || !lists.has(only) || c === only);
  const count = all.reduce((n, f) => n + (unticked.has(f.item.key) ? 0 : 1), 0);
  const made = S.run.preview.value;
  if (!all.length) {
    return (
      <div class="stack">
        <Unread n={made?.unread} />
        <Empty icon="checkCircle">{t('results.none')}</Empty>
        <Button variant="ghost" icon="chevronLeft" onClick={() => (S.ui.view.value = 'form')}>{t('action.back')}</Button>
      </div>
    );
  }
  const keys = shown.flatMap(([, list]) => list.map(f => f.item.key));
  return (
    <div class="stack">
      <Unread n={made?.unread} />
      {made?.changed && <Banner tone="info" icon="info" title={t('results.changed')}>{t('results.changedHint')}</Banner>}
      <div class="row wrap">
        {lists.size > 1 && (
          <Segmented<Category | 'all'>
            value={lists.has(only as Category) ? only : 'all'}
            onChange={setOnly}
            label={t('form.what')}
            options={[
              { value: 'all', label: t('results.all', { n: fmt(all.length) }) },
              ...[...lists].map(([c, list]) => ({ value: c, label: fmt(list.length), icon: CATEGORY_ICON[c], title: categoryLabel(c) })),
            ]}
          />
        )}
        <div class="spacer" />
        <div class="row" style={{ gap: '4px' }}>
          <span class="hint">{t('results.ticked', { n: fmt(count) })}</span>
          <Button small variant="ghost" onClick={() => tickAll(true, keys)}>{t('action.all')}</Button>
          <Button small variant="ghost" onClick={() => tickAll(false, keys)}>{t('action.none')}</Button>
        </div>
      </div>
      {shown.map(([c, list]) => <ResultList key={c} category={c} list={list} />)}
      <Viewer />
    </div>
  );
}

function ResultList({ category, list }: { category: Category; list: S.Found[] }) {
  const [limit, setLimit] = useState(STEP);
  const grid = VIDEO_LISTS.includes(category);
  return (
    <section class="section">
      <div class="section-head"><Icon name={CATEGORY_ICON[category]} size="sm" class="muted" /><h3>{categoryLabel(category)} · {fmt(list.length)}</h3></div>
      {grid
        ? <div class="tiles">{list.slice(0, limit).map(f => <Tile key={f.item.key} item={f.item} />)}</div>
        : <div class="card flat">{list.slice(0, limit).map(f => <Row key={f.item.key} item={f.item} />)}</div>}
      {list.length > limit && (
        <div class="row">
          <span class="hint">{t('results.more', { n: fmt(list.length - limit) })}</span>
          <Button small onClick={() => setLimit(limit + STEP * 2)}>{t('action.showMore')}</Button>
        </div>
      )}
    </section>
  );
}

const ticked = (item: Item) => {
  S.run.unticked.version.value;
  return !S.run.unticked.has(item.key);
};

const Tick = ({ item }: { item: Item }) => (
  <input
    type="checkbox"
    class="check"
    checked={ticked(item)}
    aria-label={headline(item)}
    onClick={e => e.stopPropagation()}
    onChange={() => toggleTick(item.key)}
  />
);

const view = (item: Item) => (S.ui.viewing.value = item.key);

/** A video or a photo post: its cover, which plays (muted) under the mouse. A click opens it large. */
function Tile({ item }: { item: Item }) {
  const [over, setOver] = useState(false);
  const [noCover, setNoCover] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leave = () => {
    if (timer.current) clearTimeout(timer.current);
    setOver(false);
  };
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);
  const video = item.media?.video;
  return (
    <div class={`tile${ticked(item) ? '' : ' off'}`} onPointerEnter={() => (timer.current = setTimeout(() => setOver(true), 250))} onPointerLeave={leave}>
      <button type="button" class="tile-open priv" onClick={() => view(item)} aria-label={t('results.open', { name: headline(item) })}>
        {item.cover && !noCover ? <img src={item.cover} alt="" loading="lazy" onError={() => setNoCover(true)} /> : <Icon name={item.kind === 'photo' ? 'image' : 'film'} />}
        {over && video && <video src={video.url} muted autoPlay loop playsInline />}
        <span class="tile-foot">
          <b>{handle(item)}</b>
          <span>{headline(item)}</span>
        </span>
        <span class="tile-tag">{item.kind === 'photo' ? <Icon name="image" size="sm" /> : item.unavailable ? t('item.unavailableShort') : clock(item.media?.duration)}</span>
      </button>
      <Tick item={item} />
    </div>
  );
}

/** A sound (with its player), a comment, a person or a message. */
function Row({ item }: { item: Item }) {
  mediaVersion.value;
  const sound = item.kind === 'sound' ? mediaOf(item) : null;
  const player = sound?.status === 'ready' && sound.media.sound;
  return (
    <div class={`msg-row${ticked(item) ? '' : ' off'}`} onClick={() => toggleTick(item.key)}>
      <Tick item={item} />
      <Thumb item={item} />
      <div class="body">
        <div class="text priv">{headline(item)}</div>
        <div class="top">
          <span class="priv ellipsis">{item.kind === 'comment' || item.kind === 'reply' ? t('item.under', { name: handle(item) || '?' }) : handle(item)}</span>
          {item.createdAt > 0 && <span class="nowrap">{formatDate(item.createdAt)}</span>}
          {item.relation && <span class="nowrap">{t(`relation.${item.relation}`)}</span>}
        </div>
        {player && <SoundPlayer key={player.url} item={item} sound={player} duration={sound.media.duration} bare />}
      </div>
      {(playable(item) || item.link) && item.kind !== 'sound' && (
        <Button small variant="ghost" icon={playable(item) ? 'play' : 'eye'} title={t('results.look')} aria-label={t('results.look')} onClick={e => {
          e.stopPropagation();
          view(item);
        }} />
      )}
    </div>
  );
}

/** One item, large, with its player. The arrows go through the list; the tick decides. */
function Viewer() {
  const key = S.ui.viewing.value;
  const ref = useRef<HTMLDivElement>(null);
  const items = S.run.found.items;
  const at = key ? items.findIndex(f => f.item.key === key) : -1;
  const item = items[at]?.item;
  // Each item has its own card: the tick or the player that had the focus goes with the previous one.
  useEffect(() => ref.current?.focus(), [item?.key]);
  useEffect(() => () => void (S.ui.viewing.value = null), []);
  if (!item) return null;
  const close = () => (S.ui.viewing.value = null);
  const go = (by: number) => {
    const next = items[at + by];
    if (next) view(next.item);
  };
  return (
    <div class="overlay" onClick={e => e.target === e.currentTarget && close()}>
      <div
        ref={ref}
        class="dialog viewer"
        role="dialog"
        aria-modal="true"
        aria-label={headline(item)}
        tabIndex={-1}
        onKeyDown={e => {
          const el = e.target as HTMLElement;
          const inPlayer = /^(VIDEO|AUDIO)$/.test(el.tagName) || (el as HTMLInputElement).type === 'range';
          if (e.key === 'Escape') close();
          else if (e.key === 'ArrowRight' && !inPlayer) go(1);
          else if (e.key === 'ArrowLeft' && !inPlayer) go(-1);
          else return;
          e.preventDefault();
        }}
      >
        <div class="scroll viewer-body">
          <ItemCard key={item.key} item={item}>
            <label class="row" style={{ cursor: 'pointer' }}>
              <Tick item={item} />
              {t('results.tickThis')}
            </label>
          </ItemCard>
        </div>
        <div class="row">
          <Button small variant="ghost" icon="chevronLeft" disabled={at <= 0} onClick={() => go(-1)}>{t('review.prev')}</Button>
          <Button small variant="ghost" disabled={at >= items.length - 1} onClick={() => go(1)}>{t('review.next')}<Icon name="arrowRight" size="sm" /></Button>
          <span class="hint">{fmt(at + 1)} / {fmt(items.length)}</span>
          <div class="spacer" />
          <Button small onClick={close}>{t('action.close')}</Button>
        </div>
      </div>
    </div>
  );
}
