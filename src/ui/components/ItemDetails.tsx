/** What is known about an item, in words: shared by the manual review and the large view of the preview. */

import type { Item } from '../../core/types';
import { t } from '../../i18n';
import { clock, formatDate, headline, KIND_ICON, kindLabel } from '../format';
import { mediaOf, mediaVersion, playable } from '../media';
import * as S from '../state';
import { Icon } from './Icon';
import { MediaPreview } from './Player';
import { Avatar } from './primitives';

/** Who it comes from: the author of a video or a sound, the person, the sender of a message. */
export function ItemHead({ item }: { item: Item }) {
  const p = item.author;
  const me = S.tiktok.me.value;
  const mine = item.category === 'messages' ? item.mine : item.category === 'posts' || item.category === 'drafts';
  // Comments: mine, under someone's video.
  const who = item.category === 'comments' ? t('item.under', { name: p?.name || p?.username || '?' }) : p?.name || p?.username || (mine ? me?.displayName ?? '' : t('item.unknownAuthor'));
  return (
    <div class="review-head">
      <Avatar url={p?.avatar ?? (mine ? me?.avatarUrl : null)} name={p?.name || me?.displayName || '?'} />
      <div class="meta">
        <b class="priv">{who}{p?.verified && <Icon name="checkCircle" size="sm" class="verified" />}</b>
        <span>
          {p?.username && <span class="priv">@{p.username}</span>}
          {p?.username && item.createdAt ? ' · ' : ''}
          {formatDate(item.createdAt)}
        </span>
      </div>
      <span class="pill"><Icon name={KIND_ICON[item.kind]} size="sm" />{kindLabel(item.kind)}</span>
    </div>
  );
}

/** The text, then what matters to decide: relation, private or deleted video… */
export function ItemText({ item }: { item: Item }) {
  mediaVersion.value;
  const m = playable(item) ? mediaOf(item) : null;
  const duration = m?.status === 'ready' ? m.media.duration : null;
  // A sound's title is on its player.
  const main = item.kind === 'person' ? item.text : item.kind === 'sound' && duration !== null ? '' : headline(item);
  return (
    <>
      {item.kind === 'comment' || item.kind === 'reply' || item.category === 'messages'
        ? <div class="bubble priv mine">{main}</div>
        : main && <p class="caption priv">{main}</p>}
      {(item.kind === 'comment' || item.kind === 'reply') && item.title && <p class="hint priv">{t('item.videoTitle', { title: item.title })}</p>}
      <div class="chips">
        {item.relation && <span class={`pill${item.relation === 'mutual' ? ' success' : ''}`}>{t(`relation.${item.relation}`)}</span>}
        {item.category === 'messages' && <span class="pill">{t(item.mine ? 'msg.sentByMe' : 'msg.received')}</span>}
        {duration !== null && item.kind !== 'sound' && <span class="pill"><Icon name="clock" size="sm" />{clock(duration)}</span>}
        {item.unavailable && <span class="pill warn">{t('item.unavailable')}</span>}
      </div>
      {item.link && (
        <a class="link small" href={item.link} target="_blank" rel="noopener noreferrer"><Icon name="external" size="sm" /> {t('item.open')}</a>
      )}
    </>
  );
}

/** The item with its player on the left when it has one. `children`: what can be done with it. */
export function ItemCard({ item, children }: { item: Item; children: preact.ComponentChildren }) {
  const media = playable(item);
  const side = (
    <div class="review-side">
      <ItemText item={item} />
      {children}
    </div>
  );
  return (
    <>
      <ItemHead item={item} />
      <div class={`review-body${item.kind === 'sound' ? ' column' : ''}`}>
        {media && <MediaPreview item={item} />}
        {!media && item.cover && <div class="media-wrap"><div class="media priv"><img src={item.cover} alt="" /></div></div>}
        {side}
      </div>
    </>
  );
}
