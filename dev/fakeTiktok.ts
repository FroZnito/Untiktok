/**
 * A fake TikTok for the playground and the tests: the same webpack registry, HTTP client and
 * messaging services as the real page, answering from memory with the same shapes.
 */

type Raw = Record<string, any>;

export interface FakeMedia {
  image(label: string, hue: number, square?: boolean): string;
  video(hue: number): string | Promise<string>;
  audio(seconds: number): string;
}

/** For the tests: addresses that are never opened. */
const plainMedia: FakeMedia = {
  image: (label, hue) => `https://cdn.test/image/${encodeURIComponent(label)}-${Math.round(hue)}.jpg`,
  video: hue => `https://cdn.test/video/${Math.round(hue)}.mp4`,
  audio: seconds => `https://cdn.test/sound/${seconds}.mp3`,
};

export interface FakeOptions {
  media?: FakeMedia;
  seed?: number;
  /** ms per request. */
  latency?: number;
  /** Items in each list. */
  size?: number;
  /** Every Nth removal fails (0: never)… */
  failEvery?: number;
  /** …with this status code (or an empty answer for 'EMPTY'). */
  failStatus?: number | 'EMPTY';
  /** Logged out after N removals. */
  sessionAfter?: number;
  loggedOut?: boolean;
  /** Which value of `action` removes a saved sound: none when TikTok ignores them all. */
  soundAction?: number | null;
  /** Whether /api/commit/remove/ works: true, refused (false), or accepted without doing anything. */
  followerRemoval?: boolean | 'ignored';
  /** Removing a message for everyone: works, or refused when older than this many minutes. */
  recallWithin?: number;
  /** Lists go on showing a removed item for this many reads. */
  lag?: number;
  /** Addresses given by the lists no longer work: only the fresh ones do. */
  expired?: boolean;
  /** Old posts pinned to the profile: TikTok gives them first. */
  pinned?: number;
  /** Drafts in TikTok Studio. */
  drafts?: number;
}

interface Entry { id: string; at: number; raw: () => Raw | Promise<Raw>; goneFor?: number; removed?: boolean; pinned?: boolean }

function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Stand-in for long.js: what the messaging services expect as 64-bit numbers. */
export class FakeLong {
  constructor(private s: string) {}
  static fromString(s: string) {
    return new FakeLong(s);
  }
  toString() {
    return this.s;
  }
}

const NAMES = ['Léa Moreau', 'Nassim', 'Chloé · cuisine', 'Studio Kiwi', 'Mateo', 'Inès B.', 'Le Labo des sons', 'Yuki', 'Tom & Zoé', 'Atelier Nord', 'Sarah K', 'Max', 'Les Chats Perchés', 'Ambre', 'Hugo Run'];
const TEXTS = ['Recette de pancakes en 3 minutes 🥞 #cuisine #facile', 'Le chat a encore gagné #chat #fyp', 'Tuto montage : la transition que tout le monde demande', 'Une semaine à Lisbonne ✈️ #voyage', 'POV : le lundi matin', 'Astuce rangement #maison #diy', 'Coucher de soleil au Pilat', 'Répétition avant le concert 🎸', 'On teste le meilleur kebab de la ville', '', 'Avant / après du salon #deco', 'Trois exercices pour le dos #sport'];
const SOUNDS = ['son original', 'Nuit bleue', 'Sunset Drive (sped up)', 'Petit matin', 'Ça tourne', 'Lo-fi pour réviser', 'Rythme 128', 'Au bord de l’eau'];
const COMMENTS = ['Trop drôle 😂', 'Quelqu’un a le lien ?', 'Je valide à 100 %', 'Première !', 'Merci pour l’astuce, ça marche vraiment bien', '🔥🔥🔥', 'Mdr c’est moi tous les matins', '@Nassim regarde ça'];
const CHATS = ['Tu as vu la dernière ?', 'Haha oui', 'On se voit samedi ?', 'Regarde cette vidéo', 'Je t’envoie l’adresse', 'Ok ça marche', 'Bonne nuit !', 'C’était super hier'];

const DAY = 86_400_000;

export function createFakeTiktok(options: FakeOptions = {}) {
  const o = { media: plainMedia, seed: 7, latency: 0, size: 70, failEvery: 0, failStatus: 2150 as number | 'EMPTY', sessionAfter: 0, loggedOut: false, soundAction: 2 as number | null, followerRemoval: true as boolean | 'ignored', recallWithin: 60, lag: 0, expired: false, pinned: 0, ...options };
  const rnd = random(o.seed);
  const pick = <T>(xs: T[]): T => xs[Math.floor(rnd() * xs.length)];
  let nextId = 7_300_000_000_000_000_000n + BigInt(Math.floor(rnd() * 1e9)) * 1000n;
  const newId = () => String((nextId += BigInt(1 + Math.floor(rnd() * 1e6))));
  const now = Date.now();
  const listeners = new Set<() => void>();
  const changed = () => listeners.forEach(f => f());

  const me: Raw = { uid: '6800000000000000001', secUid: 'MS4wLjABAAAA-me', uniqueId: 'compte.demo', nickName: 'Compte Démo', avatarUri: [o.media.image('CD', 330, true)] };
  let user: Raw | null = o.loggedOut ? null : me;

  // ---- people, videos, sounds ----
  const persons: Raw[] = Array.from({ length: Math.max(24, o.size) }, (_, i) => {
    const nickname = i < NAMES.length ? NAMES[i] : `${pick(NAMES)} ${i}`;
    const uniqueId = nickname.normalize('NFD').replace(/[^\w ]/g, '').trim().replace(/\s+/g, '.').toLowerCase();
    return { id: newId(), secUid: `MS4wLjABAAAA-${i}`, uniqueId, nickname, avatarThumb: o.media.image(nickname.slice(0, 1), (i * 47) % 360, true), verified: i % 9 === 3, signature: i % 3 ? '' : 'Vidéos tous les jours ✨' };
  });
  const byUid = new Map(persons.map(p => [p.id as string, p]));

  const soundsById = new Map<string, Raw>();
  const newSound = (): Raw => {
    const title = pick(SOUNDS);
    const duration = 6 + Math.floor(rnd() * 24);
    const author = pick(persons);
    const sound = { id: newId(), title, authorName: author.nickname, duration, coverThumb: o.media.image(title.slice(0, 2), rnd() * 360, true), playUrl: () => o.media.audio(duration) };
    soundsById.set(sound.id, sound);
    return sound;
  };
  const soundRaw = (m: Raw, fresh = false): Raw => ({ ...m, playUrl: o.expired && !fresh ? 'https://cdn.test/expired.mp3' : m.playUrl(), coverMedium: m.coverThumb });

  interface Video { id: string; desc: string; at: number; author: Raw; hue: number; photos: number; dead: boolean; sound: Raw; duration: number }
  const videos = new Map<string, Video>();
  const newVideo = (author = pick(persons)): Video => {
    const v: Video = { id: newId(), desc: pick(TEXTS), at: now - Math.floor(rnd() * 700) * DAY, author, hue: rnd() * 360, photos: rnd() < 0.16 ? 2 + Math.floor(rnd() * 4) : 0, dead: rnd() < 0.06, sound: newSound(), duration: 8 + Math.floor(rnd() * 80) };
    videos.set(v.id, v);
    return v;
  };
  const cover = (v: Video) => o.media.image(v.desc.slice(0, 18) || '…', v.hue);
  async function videoRaw(v: Video, fresh = false): Promise<Raw> {
    const base: Raw = { id: v.id, desc: v.desc, createTime: Math.floor(v.at / 1000), author: v.author, music: soundRaw(v.sound, fresh), stats: {} };
    if (v.dead) return { ...base, video: { cover: '', playAddr: '' } };
    if (v.photos) {
      return { ...base, video: { cover: cover(v), playAddr: '' }, imagePost: { title: '', images: Array.from({ length: v.photos }, (_, i) => ({ imageURL: { urlList: [o.media.image(`Photo ${i + 1}`, v.hue + i * 50)] }, imageWidth: 1080, imageHeight: 1920 })) } };
    }
    return { ...base, video: { cover: cover(v), duration: v.duration, width: 576, height: 1024, playAddr: o.expired && !fresh ? 'https://cdn.test/expired.mp4' : await o.media.video(v.hue) } };
  }

  const list = (n: number, make: (i: number) => { id: string; raw: Entry['raw'] }): Entry[] =>
    Array.from({ length: n }, (_, i) => ({ ...make(i), at: now - i * 3_600_000 - Math.floor(rnd() * 3_000_000) }));
  const videoEntry = (author?: Raw) => {
    const v = newVideo(author);
    return { id: v.id, raw: () => videoRaw(v) };
  };
  const commentEntry = (at: number, reply: boolean) => {
    const v = newVideo();
    const id = newId();
    const text = pick(COMMENTS);
    return { id, raw: () => ({ Cid: id, GroupId: v.id, Text: text, CreateTimestamp: Math.floor(at / 1000), Level: reply ? 2 : 1, Item: { desc: v.desc, aweme_type: v.photos ? 150 : 0, author: { uid: v.author.id, nickname: v.author.nickname }, status: { is_delete: v.dead }, video: { cover: { url_list: [cover(v)] } } } }) };
  };
  const mine = { id: me.uid, secUid: me.secUid, uniqueId: me.uniqueId, nickname: me.nickName, avatarThumb: me.avatarUri[0] };
  const lists: Record<string, Entry[]> = {
    reposts: list(o.size, () => videoEntry()),
    favorites: list(Math.round(o.size * 1.6), () => videoEntry()),
    likes: list(o.size, () => videoEntry()),
    sounds: list(Math.round(o.size / 2), () => {
      const s = newSound();
      return { id: s.id, raw: () => ({ music: soundRaw(s), author: pick(persons), stats: {} }) };
    }),
    comments: list(o.size, i => commentEntry(now - i * 7_200_000, i % 5 === 2)),
    posts: list(Math.round(o.size / 4), i => {
      const v = newVideo(mine);
      v.at = now - (i + 1) * 5 * DAY;
      return { id: v.id, raw: () => videoRaw(v) };
    }),
    drafts: list(o.drafts ?? Math.min(5, o.size), i => {
      const v = newVideo(mine);
      return { id: v.id, raw: async () => ({ draft_id: v.id, title: `Brouillon ${i + 1}`, caption: v.desc, duration: v.duration, cover_url: cover(v), play_url: await o.media.video(v.hue), draft_type: 1, update_time: Math.floor(v.at / 1000), expire_time: now + 20 * DAY }) };
    }),
    following: list(Math.min(persons.length, o.size), i => ({ id: persons[i].id, raw: () => ({ user: { ...persons[i], relation: i % 3 === 0 ? 2 : 1 }, stats: {} }) })),
    followers: list(Math.min(persons.length, Math.round(o.size * 0.7)), i => ({ id: persons[i].id, raw: () => ({ user: { ...persons[i], relation: i % 3 === 0 ? 2 : 6 }, stats: {} }) })),
  };

  for (const e of o.pinned ? lists.posts.slice(-o.pinned) : []) e.pinned = true;
  lists.posts.sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));

  // ---- requests ----
  const requests: { method: string; url: string; query: Raw; body?: string }[] = [];
  const actions: { list: string; id: string; result: string }[] = [];
  const blocked = new Set<string>();
  let captcha: Promise<void> | null = null;
  let posts = 0;
  let added = 0;
  const wait = (signal?: AbortSignal) => new Promise<void>((resolve, reject) => {
    signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')), { once: true });
    if (o.latency) setTimeout(resolve, o.latency);
    else resolve();
  });

  /** What a list shows now: removed items linger for `lag` reads. */
  const visible = (name: string) => {
    const shown = lists[name].filter(e => !e.removed || (e.goneFor ?? 0) > 0);
    for (const e of lists[name]) if (e.removed && e.goneFor) e.goneFor--;
    return shown;
  };
  const offsetPage = async (name: string, from: number, count: number) => {
    const all = visible(name);
    const rows = all.slice(from, from + count);
    return { rows: await Promise.all(rows.map(e => e.raw())), next: from + rows.length, more: from + count < all.length };
  };
  const timePage = async (name: string, cursor: number, count: number) => {
    const shown = visible(name);
    const all = shown.filter(e => !e.pinned && (!cursor || e.at < cursor));
    const rows = all.slice(0, count);
    const first = cursor ? [] : shown.filter(e => e.pinned);
    return { rows: await Promise.all([...first, ...rows].map(async e => (e.pinned ? { ...await e.raw(), isPinnedItem: true } : e.raw()))), next: rows.at(-1)?.at ?? cursor, more: all.length > count, total: lists[name].filter(e => !e.removed).length };
  };
  const videoPage = async (name: string, q: Raw, offset = false) => {
    const p = offset ? await offsetPage(name, Number(q.cursor), Number(q.count)) : await timePage(name, Number(q.cursor), Number(q.count));
    return { statusCode: 0, ...(p.rows.length ? { itemList: p.rows } : {}), hasMore: p.more, cursor: String(p.next), ...(name === 'favorites' ? { total: (p as Raw).total } : {}) };
  };

  async function get(url: string, { query: q = {}, signal }: Raw = {}): Promise<unknown> {
    requests.push({ method: 'GET', url, query: q });
    await captcha;
    await wait(signal);
    if (!user) return { statusCode: 8, statusMsg: 'login required' };
    switch (url) {
      case '/api/repost/item_list/': return videoPage('reposts', q, true);
      case '/api/user/collect/item_list/': return videoPage('favorites', q);
      case '/api/favorite/item_list/': return videoPage('likes', q);
      case '/api/post/item_list/': return videoPage('posts', q);
      case '/api/user/collect/music_list/': {
        const p = await timePage('sounds', Number(q.cursor), Number(q.count));
        return { statusCode: 0, musicList: p.rows, hasMore: p.more, cursor: String(p.next) };
      }
      case '/tiktok/comment/history/list/v1/': {
        if (Number(q.count) > 20) return { status_code: 5, status_msg: 'invalid' };
        const p = await offsetPage('comments', Number(q.offset), Number(q.count));
        return { status_code: 0, comment_list: p.rows, has_more: p.more, offset: p.next };
      }
      case '/tiktok/creator/draft/list/v1/': {
        const p = await offsetPage('drafts', Number(q.cursor), Number(q.count));
        return { status_code: 0, drafts: p.rows, has_more: p.more, cursor: p.next, total_count: lists.drafts.filter(e => !e.removed).length };
      }
      case '/api/user/list/': {
        const p = await timePage(Number(q.scene) === 21 ? 'following' : 'followers', Number(q.minCursor), Number(q.count));
        return { statusCode: 0, userList: p.rows, hasMore: p.more, minCursor: p.next, total: p.total };
      }
      case '/api/item/detail/': {
        const v = videos.get(String(q.itemId));
        return v && !v.dead ? { statusCode: 0, itemInfo: { itemStruct: await videoRaw(v, true) } } : { statusCode: 10204, statusMsg: "item doesn't exist" };
      }
      case '/api/music/detail/': {
        if (q.language === undefined) throw { status: 400 };
        const s = soundsById.get(String(q.musicId));
        return s ? { statusCode: 0, musicInfo: { music: soundRaw(s, true) } } : { statusCode: 10218 };
      }
      case '/api/im/multi_user/':
        return { statusCode: 0, userMap: Object.fromEntries(String(q.uids).split(',').flatMap(id => (byUid.has(id) ? [[id, byUid.get(id)]] : []))) };
    }
    return '';
  }

  const drop = (name: string, id: string) => {
    const e = lists[name].find(x => x.id === id && !x.removed);
    if (!e) {
      actions.push({ list: name, id, result: 'missing' });
      return { statusCode: 0 };
    }
    e.removed = true;
    e.goneFor = o.lag;
    actions.push({ list: name, id, result: 'ok' });
    changed();
    return { statusCode: 0 };
  };

  async function post(url: string, { query: q = {}, body, headers = {} }: Raw = {}): Promise<unknown> {
    requests.push({ method: 'POST', url, query: q, body });
    await captcha;
    await wait();
    posts++;
    if (o.sessionAfter && posts > o.sessionAfter) user = null;
    if (!user) return { statusCode: 8, statusMsg: 'login required' };
    if (o.failEvery && posts % o.failEvery === 0) {
      actions.push({ list: url, id: '', result: String(o.failStatus) });
      changed();
      return o.failStatus === 'EMPTY' ? '' : { statusCode: o.failStatus, statusMsg: 'simulated' };
    }
    if (headers['tt-csrf-token'] !== 'csrf-demo') return { statusCode: 10101 };
    switch (url) {
      case '/tiktok/v1/upvote/delete': return drop('reposts', q.item_id);
      case '/api/item/collect/': return Number(q.action) === 2 ? drop('favorites', q.itemId) : { statusCode: 0 };
      case '/api/commit/item/digg/': return Number(q.type) === 0 ? drop('likes', q.aweme_id) : { statusCode: 0 };
      case '/api/music/collect/': return Number(q.action) === o.soundAction ? drop('sounds', q.musicId) : { statusCode: 0 };
      case '/api/comment/delete/': return drop('comments', q.cid);
      case '/api/aweme/delete/': return q.tt_csrf_token ? drop('posts', q.aweme_id) : { statusCode: 5 };
      case '/tiktok/creator/draft/delete/v1/': return drop('drafts', JSON.parse(body ?? '{}').draft_id);
      case '/api/commit/follow/user/': return Number(q.type) === 0 ? drop('following', q.user_id) : { statusCode: 0 };
      case '/api/commit/remove/':
        if (o.followerRemoval === 'ignored') return { statusCode: 0 };
        return o.followerRemoval ? drop('followers', q.user_id) : { statusCode: 5, statusMsg: 'invalid' };
      case '/api/user/block/': {
        const p = persons.find(x => x.secUid === q.sec_user_id)!;
        if (Number(q.block_type) === 1) {
          blocked.add(p.id);
          drop('followers', p.id);
          if (lists.following.some(e => e.id === p.id && !e.removed)) drop('following', p.id);
        } else blocked.delete(p.id);
        changed();
        return { statusCode: 0 };
      }
    }
    return '';
  }

  const http = { get, post, csrfToken: 'csrf-demo', get appContext() { return { user }; } };

  // ---- messages ----
  interface FakeMessage { serverId: string; clientId: string; conversationId: string; sender: string; isFromMe: boolean; isRecalled: boolean; visible: boolean; type: number; content: string; createdAt: Date }
  interface FakeConversation { id: string; shortId: string; type: number; inboxType: number; isGroupChat: boolean; toParticipantUserId?: string; coreInfo: { name: string }; hasMoreMessages: boolean; lastMessageIndex: FakeLong; getMessageList(): FakeMessage[] }
  const older = new Map<string, FakeMessage[]>();
  const loaded = new Map<string, FakeMessage[]>();
  const conversations: FakeConversation[] = Array.from({ length: 6 }, (_, i) => {
    const id = `0:1:${me.uid}:${persons[i].id}`;
    const isGroupChat = i === 4;
    const all: FakeMessage[] = Array.from({ length: Math.round(o.size * 0.8) + 25 }, (_, k) => {
      const isFromMe = rnd() < 0.55;
      const shared = k % 7 === 3 ? newVideo() : null;
      const type = k === 0 ? 1 : shared ? 8 : k % 11 === 5 ? 1802 : 7;
      return {
        serverId: newId(), clientId: `c${k}`, conversationId: id, sender: isFromMe ? me.uid : persons[isGroupChat ? 5 + (k % 3) : i].id, isFromMe, isRecalled: false, visible: true, type,
        content: JSON.stringify(shared ? { itemId: shared.id, content_name: shared.desc, cover_url: { url_list: ['https://tracker.test/x.jpg'] } } : type === 7 ? { text: pick(CHATS) } : {}),
        createdAt: new Date(now - k * 25 * 60_000),
      };
    });
    loaded.set(id, all.slice(0, 20));
    older.set(id, all.slice(20));
    return {
      id, shortId: newId(), type: isGroupChat ? 2 : 1, inboxType: 0, isGroupChat, toParticipantUserId: isGroupChat ? undefined : persons[i].id, coreInfo: { name: isGroupChat ? 'Vacances 🏖️' : '' },
      get hasMoreMessages() { return older.get(id)!.length > 0; }, lastMessageIndex: new FakeLong('1'), getMessageList: () => loaded.get(id)!,
    };
  });
  const messageActions: { how: 'recall' | 'delete'; id: string; result: string }[] = [];
  /** What the next requests about messages fail with, one after the other. */
  const messageErrors: { type?: number; message?: string; args?: Raw }[] = [];
  const failMaybe = (how: 'recall' | 'delete', id: string) => {
    const err = messageErrors.shift();
    if (!err) return;
    messageActions.push({ how, id, result: 'error' });
    throw Object.assign(new Error(err.message ?? 'failed'), err);
  };
  const findMessage = (ref: Raw) => {
    if (!(ref.serverId instanceof FakeLong) || !(ref.conversationShortId instanceof FakeLong)) throw new TypeError('Long expected');
    return [...loaded.get(ref.conversationId)!, ...older.get(ref.conversationId)!].find(m => m.serverId === String(ref.serverId));
  };
  const services = new Map<string, unknown>(Object.entries({
    coreInstance: {
      async getMessagesByConversation({ conversation, limit }: { conversation: FakeConversation; limit: number }) {
        await wait();
        const messages = older.get(conversation.id)!.splice(0, limit);
        loaded.get(conversation.id)!.push(...messages);
        return { messages, hasMore: older.get(conversation.id)!.length > 0 };
      },
    },
    conversationManager: { activeConversationId: undefined as string | undefined, getConversationArray: () => conversations },
    messageManager: {
      delete(conversationId: string, serverId: string) {
        loaded.set(conversationId, loaded.get(conversationId)!.filter(m => m.serverId !== serverId));
        changed();
      },
      markRecalled(conversationId: string, serverId: string) {
        const m = loaded.get(conversationId)!.find(x => x.serverId === serverId);
        if (m) m.isRecalled = true;
        changed();
      },
    },
    coreApi: {
      async RecallMessage(ref: Raw) {
        await wait();
        failMaybe('recall', String(ref.serverId));
        const m = findMessage(ref);
        const ok = !!m && m.isFromMe && now - m.createdAt.getTime() <= o.recallWithin * 60_000;
        messageActions.push({ how: 'recall', id: String(ref.serverId), result: ok ? 'ok' : 'refused' });
        if (!ok) throw Object.assign(new Error('recall failed'), { type: 1001, args: { resp: { status_code: 7196, error_desc: 'message too old' } } });
      },
    },
    extensionApi: {
      async DeleteMessage(ref: Raw) {
        await wait();
        failMaybe('delete', String(ref.serverId));
        messageActions.push({ how: 'delete', id: String(ref.serverId), result: findMessage(ref) ? 'ok' : 'missing' });
      },
    },
  }));
  function Registry() {}
  Registry.Instance = { services: new Map<unknown, Map<string, unknown>>([[{}, services]]) };

  // ---- the page's bundle ----
  const modules: Record<string, Function> = {
    11: new Function('return "something else"'),
    12: new Function('throw new Error("not loaded yet: \\"fetch@tiktok/webapp-common\\"")'),
    13: new Function('return "fetch@tiktok/webapp-common"'),
    14: new Function('return ["coreInstance"]'),
  };
  const req = Object.assign((id: string): Raw => {
    if (id === '12') throw new Error('not loaded yet');
    return id === '13' ? { a: () => 0, b: http } : id === '14' ? { X: Registry } : {};
  }, { m: modules });

  return {
    http, lists, videos, persons, requests, actions, conversations, messageActions, messageErrors, blocked, me,
    messagesOf: (id: string) => loaded.get(id)!,
    left: (name: string) => lists[name].filter(e => !e.removed).map(e => e.id),
    entries: (name: string) => lists[name].filter(e => !e.removed),
    openConversation(id: string | undefined) {
      (services.get('conversationManager') as Raw).activeConversationId = id;
      changed();
    },
    /** The user reposts, comments, posts… from elsewhere, or someone follows them, while a cleanup runs. */
    add(name: 'reposts' | 'comments' | 'posts' | 'followers') {
      const at = Date.now() + 60_000 + added++;
      const follower = { ...persons[0], id: newId() };
      const made = name === 'comments' ? commentEntry(at, false) : name === 'followers' ? { id: follower.id as string, raw: () => ({ user: { ...follower, relation: 6 }, stats: {} }) } : videoEntry();
      if (name === 'posts') Object.assign(videos.get(made.id)!, { author: mine, at });
      lists[name].unshift({ ...made, at });
      changed();
      return made.id;
    },
    /** TikTok's page loads older messages by itself (the user scrolls up). */
    scrollUp: (id: string, n = 20) => void loaded.get(id)!.push(...older.get(id)!.splice(0, n)),
    /** A message sent while a cleanup runs. */
    say(id: string) {
      const m = { ...loaded.get(id)!.find(x => x.type === 7)!, serverId: newId(), isFromMe: true, sender: me.uid, createdAt: new Date(Date.now() + 60_000) };
      loaded.get(id)!.unshift(m);
      return m.serverId;
    },
    onChange(f: () => void) {
      listeners.add(f);
    },
    login: (u: Raw | null) => (user = u),
    /** Every request waits until the returned function is called. */
    askCaptcha() {
      let solve = () => undefined as void;
      captcha = new Promise(resolve => (solve = () => {
        captcha = null;
        resolve();
      }));
      return () => solve();
    },
    installInto(root: Record<string, unknown>) {
      const chunks: unknown[] = [];
      chunks.push = (...added: unknown[]) => {
        for (const c of added) (c as [unknown, unknown, ((r: unknown) => void) | undefined])[2]?.(req);
        return 0;
      };
      root.__LOADABLE_LOADED_CHUNKS__ = chunks;
    },
  };
}
export type FakeTiktok = ReturnType<typeof createFakeTiktok>;
