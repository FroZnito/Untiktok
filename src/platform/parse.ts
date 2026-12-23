/** TikTok's answers turned into items. Pure: no request, no page. */

import type { Category, Item, Media, Person, Relation } from '../core/types';

type Raw = Record<string, any>;

const text = (v: unknown): string => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '');
const number = (v: unknown): number | null => {
  const n = typeof v === 'string' && v !== '' ? Number(v) : v;
  return typeof n === 'number' && Number.isFinite(n) ? n : null;
};
/** Seconds (or already ms) to ms, 0 when unknown. */
const toMs = (v: unknown): number => {
  const n = number(v) ?? 0;
  return n > 0 ? (n < 1e12 ? n * 1000 : n) : 0;
};

/** Pictures, videos and sounds: only over https (blob: in the playground). */
export function safeUrl(v: unknown): string | null {
  const s = text(v);
  return /^(https:\/\/|blob:)/i.test(s) ? s : null;
}
const firstUrl = (...vs: unknown[]): string | null => {
  for (const v of vs) {
    const url = Array.isArray(v) ? firstUrl(...v) : safeUrl(v);
    if (url) return url;
  }
  return null;
};

const SITE = 'https://www.tiktok.com';
/** TikTok finds the video by its id: the name only has to be there. */
export const videoLink = (username: string | null, id: string, photo = false) =>
  `${SITE}/@${encodeURIComponent(username ?? '')}/${photo ? 'photo' : 'video'}/${id}`;
export const profileLink = (username: string) => `${SITE}/@${encodeURIComponent(username)}`;
export function soundLink(title: string, id: string) {
  const slug = title.normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_-]+/g, '-').toLowerCase();
  return `${SITE}/music/${slug || 'sound'}-${id}`;
}

export function parsePerson(u: Raw | null | undefined): Person | null {
  if (!u || typeof u !== 'object') return null;
  const username = text(u.uniqueId ?? u.unique_id) || null;
  const id = text(u.id ?? u.uid);
  const name = text(u.nickname) || username || '';
  if (!id && !name) return null;
  return { id, name, username, avatar: firstUrl(u.avatarThumb, u.avatar_thumb?.url_list, u.avatarMedium), verified: !!u.verified };
}

/** A picture's addresses: https ones only, the first is enough. */
const imageUrl = (img: Raw): string | null => firstUrl(img?.imageURL?.urlList, img?.imageUrl?.urlList);

function parseSound(m: Raw | null | undefined): Media['sound'] {
  const url = safeUrl(m?.playUrl);
  return m && url ? { url, title: text(m.title), author: text(m.authorName), cover: firstUrl(m.coverThumb, m.coverMedium, m.coverLarge) } : null;
}

/** What to play for a video or a photo post. Null when TikTok gives nothing to play. */
export function parseMedia(v: Raw): Media | null {
  const images: string[] = (Array.isArray(v.imagePost?.images) ? v.imagePost.images : []).map(imageUrl).filter((u: string | null) => u !== null);
  if (images.length) return { video: null, images, sound: parseSound(v.music), duration: number(v.music?.duration) };
  const video = v.video as Raw | undefined;
  const url = firstUrl(video?.playAddr, video?.bitrateInfo?.[0]?.PlayAddr?.UrlList);
  if (!url) return null;
  const sound = parseSound(v.music);
  return {
    video: { url, width: number(video!.width) || null, height: number(video!.height) || null }, images: [],
    sound, duration: number(video!.duration) || null,
  };
}

const base = (category: Category, id: string): Item => ({
  key: `${category}:${id}`, source: category, category, id, kind: 'video', title: '', text: '', createdAt: 0, author: null,
  link: null, cover: null, media: null, videoId: null, rank: 0, relation: null, mine: true, unavailable: false, ref: {},
});

/** A video or a photo post, from any of the video lists. */
export function parseVideo(category: Category, v: Raw): Item | null {
  const id = text(v?.id);
  if (!id) return null;
  const author = parsePerson(typeof v.author === 'object' ? v.author : { uniqueId: v.author });
  const photo = !!v.imagePost;
  const media = parseMedia(v);
  return {
    ...base(category, id),
    kind: photo ? 'photo' : 'video',
    text: text(v.desc) || text(v.imagePost?.title),
    createdAt: toMs(v.createTime),
    author,
    link: videoLink(author?.username ?? null, id, photo),
    cover: firstUrl(v.video?.cover, v.video?.originCover, v.video?.dynamicCover) ?? imageUrl(v.imagePost?.cover ?? {}) ?? media?.images[0] ?? null,
    media,
    videoId: id,
    unavailable: !media,
    ...(v.isPinnedItem ? { pinned: true } : {}),
    ref: { authorSecUid: text(v.author?.secUid) },
  };
}

export function parseSoundItem(entry: Raw): Item | null {
  const m = entry?.music as Raw | undefined;
  const id = text(m?.id);
  if (!m || !id) return null;
  const sound = parseSound(m);
  const title = text(m.title);
  const author = parsePerson(entry.author) ?? (text(m.authorName) ? { id: '', name: text(m.authorName), username: null, avatar: null, verified: false } : null);
  return {
    ...base('sounds', id),
    kind: 'sound',
    title,
    author,
    link: soundLink(title, id),
    cover: firstUrl(m.coverMedium, m.coverLarge, m.coverThumb),
    media: sound ? { video: null, images: [], sound, duration: number(m.duration) } : null,
    unavailable: !sound,
  };
}

/** `people`: accounts by id, when they could be asked for (the comments only give a name). */
export function parseComment(c: Raw, people: Map<string, Person>): Item | null {
  const id = text(c?.Cid);
  if (!id) return null;
  const videoId = text(c.GroupId);
  const video = (c.Item ?? {}) as Raw;
  const uid = text(video.author?.uid);
  const author = people.get(uid) ?? parsePerson(video.author);
  const gone = !!(video.status?.is_delete || video.status?.is_private) || !video.author;
  return {
    ...base('comments', id),
    kind: Number(c.Level) === 2 ? 'reply' : 'comment',
    title: text(video.desc),
    text: text(c.Text),
    createdAt: toMs(c.CreateTimestamp),
    author,
    link: videoId ? videoLink(author?.username ?? null, videoId, Number(video.aweme_type) === 150) : null,
    cover: firstUrl(video.video?.cover?.url_list),
    videoId: videoId && !gone ? videoId : null,
    unavailable: gone,
  };
}

/** TikTok: 1 I follow, 2 both ways, 6 follows me, 0 none. */
const RELATIONS: Record<number, Relation> = { 0: 'none', 1: 'iFollow', 2: 'mutual', 6: 'followsMe' };

export function parsePersonItem(category: 'following' | 'followers', entry: Raw): Item | null {
  const u = entry?.user as Raw | undefined;
  const person = parsePerson(u);
  if (!u || !person?.id) return null;
  return {
    ...base(category, person.id),
    kind: 'person',
    text: text(u.signature),
    author: person,
    link: person.username ? profileLink(person.username) : null,
    relation: RELATIONS[number(u.relation) ?? -1] ?? null,
    ref: { secUid: text(u.secUid) },
  };
}

/** A draft kept by TikTok Studio. */
export function parseDraft(d: Raw): Item | null {
  const id = text(d?.draft_id);
  if (!id) return null;
  const photo = Number(d.draft_type) === 2;
  const url = safeUrl(d.play_url);
  const cover = safeUrl(d.cover_url);
  return {
    ...base('drafts', id),
    kind: photo ? 'photo' : 'video',
    title: text(d.title),
    text: text(d.caption),
    createdAt: toMs(d.update_time),
    cover,
    media: url && !photo ? { video: { url, width: null, height: null }, images: [], sound: null, duration: number(d.duration) || null }
      : photo && cover ? { video: null, images: [cover], sound: null, duration: null } : null,
    unavailable: !url && !cover,
  };
}
