import { useState } from 'preact/hooks';
import type { Item } from '../../core/types';
import { KIND_ICON } from '../format';
import { Icon } from './Icon';
import { Avatar } from './primitives';

/** The small picture of an item in a list: a face for a person, the cover for the rest. */
export function Thumb({ item }: { item: Item }) {
  const [failed, setFailed] = useState(false);
  if (item.kind === 'person' || (item.category === 'messages' && item.author)) {
    return <Avatar url={item.author?.avatar} name={item.author?.name || '?'} />;
  }
  return (
    <span class={`thumb priv${item.kind === 'sound' ? ' square' : ''}`} aria-hidden="true">
      {item.cover && !failed ? <img src={item.cover} alt="" loading="lazy" onError={() => setFailed(true)} /> : <Icon name={KIND_ICON[item.kind]} size="sm" />}
    </span>
  );
}
