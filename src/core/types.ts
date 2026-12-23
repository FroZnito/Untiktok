/** Shared shapes: the account, what can be cleaned (sources) and each thing found in them (items). */

/** Everything the tool can clean, one list of the account each. */
export type Category =
  | 'reposts' | 'favorites' | 'likes' | 'sounds' | 'comments'
  | 'posts' | 'drafts' | 'following' | 'followers' | 'messages';

export const CATEGORIES: Category[] = [
  'reposts', 'favorites', 'likes', 'sounds', 'comments', 'posts', 'drafts', 'following', 'followers', 'messages',
];

/** What an item is, as shown to the user. */
export type ItemKind = 'video' | 'photo' | 'sound' | 'comment' | 'reply' | 'person' | 'message';

/**
 * - remove: takes it off the account (un-repost, unlike, unfollow, delete…). A message is removed
 *   for me only: the other person still sees it.
 * - recall: messages only, asks TikTok to remove it for everyone.
 */
export type Action = 'remove' | 'recall';
export type Decision = Action | 'keep';

export interface Account {
  id: string;
  secUid: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
}

export interface Person {
  id: string;
  name: string;
  username: string | null;
  avatar: string | null;
  verified: boolean;
}

/** One list to read: a category, or for messages the conversation open in TikTok. */
export interface Source {
  /** The category, or `messages:<conversation id>`. */
  id: string;
  category: Category;
  /** Name of the conversation (messages only). */
  name: string | null;
  /** Conversation with one person: their @name, or null when it could not be read. */
  username?: string | null;
}

/** What can be played or shown for an item. Addresses are TikTok's own and expire after some hours. */
export interface Media {
  video: { url: string; width: number | null; height: number | null } | null;
  images: string[];
  sound: { url: string; title: string; author: string; cover: string | null } | null;
  /** Length of the video or of the sound, in seconds. */
  duration: number | null;
}

/** How the account and another person follow each other. */
export type Relation = 'none' | 'iFollow' | 'followsMe' | 'mutual';

export interface Item {
  /** `${source id}:${id}`: unique across the account. */
  key: string;
  source: string;
  category: Category;
  /** Video, sound, comment, person or message id. */
  id: string;
  kind: ItemKind;
  /** Title of a sound, video a comment was written under… '' when there is none. */
  title: string;
  /** Description of a video, text of a comment or a message, bio of a person. */
  text: string;
  /** In ms, 0 when unknown: when the video was published, the comment written, the message sent. */
  createdAt: number;
  /** Who made the video or the sound, wrote the message, or the person themselves. */
  author: Person | null;
  /** Page on tiktok.com. */
  link: string | null;
  cover: string | null;
  /** What is known already (videos and sounds), or null when it has to be asked for. */
  media: Media | null;
  /** The video to ask for when there is no media yet (comments, shared videos). */
  videoId: string | null;
  /** How many items come before it in the list (0: the latest). */
  rank: number;
  /** Posts: pinned to the profile. TikTok lists them first, whatever their date. */
  pinned?: boolean;
  /** Following and followers. */
  relation: Relation | null;
  /** Messages: sent by me. Everything else is always mine to remove. */
  mine: boolean;
  /** The video is gone or private: TikTok only keeps its place in the list. */
  unavailable: boolean;
  /** What TikTok needs besides the id to remove it. */
  ref: Readonly<Record<string, string>>;
}

/** What became of an item in a run. */
export type ItemOutcome = 'done' | 'gone' | 'failed' | 'kept';

export interface ArchiveRecord {
  /** Unique, and in the order they were added. */
  id: string;
  key: string;
  action: Action;
  category: Category;
  kind: ItemKind;
  title: string;
  text: string;
  author: string;
  username: string;
  link: string;
  /** Conversation (messages only). */
  conversation?: string;
  createdAt: string;
  /** When it was removed. */
  at: string;
  /** The account it belongs to (TikTok user id): only that account sees it. */
  owner?: string;
  /** TikTok never clearly answered: it may still be there. */
  uncertain?: true;
  /** Followers: the account stayed blocked, or may have. */
  blocked?: 'yes' | 'maybe';
}
