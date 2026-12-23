/**
 * Private messages, through the messaging part of TikTok's page (only there once its Messages were opened).
 * It works on the conversation open in TikTok, and reads it without marking anything as seen.
 */

import { addedSince, CleanError, type Mark } from '../core/engine';
import type { Action, Item, Person, Source } from '../core/types';
import { AbortedError } from '../core/util';
import { moduleFinder, type WebpackRequire } from './client';

/** 64-bit numbers, as TikTok's messaging code handles them (long.js). */
interface Long { toString(): string; constructor: { fromString(s: string): Long } | Function }

export interface RawMessage {
  serverId?: string;
  conversationId: string;
  sender?: string;
  isFromMe?: boolean;
  isRecalled?: boolean;
  visible?: boolean;
  type?: number;
  content?: string;
  createdAt?: Date | number;
}

export interface RawConversation {
  id: string;
  shortId: string;
  type: number;
  inboxType: number;
  isGroupChat?: boolean;
  toParticipantUserId?: string;
  coreInfo?: { name?: string };
  hasMoreMessages?: boolean;
  lastMessageIndex?: Long;
  getMessageList(): RawMessage[];
}

interface MessageRef { conversationId: string; conversationShortId: Long; conversationType: number; serverId: Long; inboxType: number }

export interface MessageServices {
  core: { getMessagesByConversation(o: { conversation: RawConversation; limit: number }): Promise<{ messages: RawMessage[]; hasMore?: boolean }> };
  conversations: { activeConversationId?: string; getConversationArray(): RawConversation[] };
  messages: { delete(conversationId: string, serverId: string): unknown; markRecalled(conversationId: string, serverId: string): unknown };
  api: { RecallMessage(ref: MessageRef): Promise<unknown> };
  extension: { DeleteMessage(ref: MessageRef): Promise<unknown> };
}

type Registry = { services: Map<unknown, Map<string, unknown>> };

/** Finds the messaging services once TikTok has loaded them. Null before that. */
export function messageFinder() {
  const find = moduleFinder('"coreInstance"', 'instanceCount');
  let registry: Registry | null = null;
  return (req: WebpackRequire): MessageServices | null => {
    if (!registry) {
      for (const value of find(req)) {
        const instance = typeof value === 'function' ? (value as unknown as { Instance?: Registry }).Instance : undefined;
        if (instance?.services instanceof Map) registry = instance;
      }
    }
    for (const services of registry?.services.values() ?? []) {
      const get = <T>(name: string) => services.get(name) as T | undefined;
      const core = get<MessageServices['core']>('coreInstance');
      const conversations = get<MessageServices['conversations']>('conversationManager');
      const messages = get<MessageServices['messages']>('messageManager');
      const api = get<MessageServices['api']>('coreApi');
      const extension = get<MessageServices['extension']>('extensionApi');
      if (core && conversations && messages && api && extension) return { core, conversations, messages, api, extension };
    }
    return null;
  };
}

/** What a message holds: its text, and the video it shares. Sent by someone else: nothing else is used. */
export function readContent(type: number | undefined, content: string | undefined): { text: string; videoId: string | null } {
  let c: Record<string, unknown> = {};
  try {
    c = JSON.parse(content ?? '') ?? {};
  } catch { /* unknown format */ }
  if (type === 7) return { text: typeof c.text === 'string' ? c.text : '', videoId: null };
  const id = String(c.itemId ?? '');
  return { text: typeof c.content_name === 'string' ? c.content_name : '', videoId: /^\d{8,25}$/.test(id) ? id : null };
}

/** Notices written by TikTok itself ("you can now chat…"): nothing to remove there. */
const NOTICE = 1;

export function toMessageItem(m: RawMessage, source: string, people: Map<string, Person>, me: Person): Item | null {
  if (!m.serverId || m.serverId === '0' || m.isRecalled || m.visible === false || m.type === NOTICE) return null;
  const { text, videoId } = readContent(m.type, m.content);
  const mine = !!m.isFromMe;
  return {
    key: `${source}:${m.serverId}`, source, category: 'messages', id: m.serverId, kind: 'message', title: '', text,
    createdAt: m.createdAt ? new Date(m.createdAt).getTime() || 0 : 0,
    author: mine ? me : people.get(m.sender ?? '') ?? null,
    link: null, cover: null, media: null, videoId, rank: 0, relation: null, mine, unavailable: false,
    ref: { conversationId: m.conversationId, type: String(m.type ?? '') },
  };
}

/** What the messaging code throws: `args.resp` is the server's answer, when there was one. */
interface SdkError { type?: number; message?: string; args?: { resp?: { status_code?: number; error_desc?: string } } }

/** TikTok's own codes. Expired tokens, then what passes: unknown, server error, degradation, internal error. */
const SESSION = [1, 100, 200005, 1007];
const PASSING = [-1, 6, 16, 500];
const NETWORK = 1008;
const TOO_MANY = 429;

/**
 * Sorts out an error of the messaging code. 'denied' is only for what the server answered about the
 * message itself (17: too old to be removed for everyone): nothing else is a refusal.
 */
export function messageError(err: unknown): CleanError {
  if (err instanceof CleanError) return err;
  const e = (err ?? {}) as SdkError;
  const answer = e.args?.resp?.status_code;
  const is = (codes: number[]) => codes.includes(answer ?? NaN) || codes.includes(e.type ?? NaN);
  if (is([NETWORK])) return new CleanError('retry', 'NETWORK', 'NETWORK');
  if (is([TOO_MANY])) return new CleanError('retry', 'TOO_OFTEN', 'TOO_OFTEN');
  if (is(SESSION)) return new CleanError('session', 'SESSION', 'SESSION');
  const code = answer ?? e.type;
  const text = `${(e.args?.resp?.error_desc || (typeof e.message === 'string' ? e.message : '') || 'error').slice(0, 120)}${code !== undefined ? ` (${code})` : ''}`;
  const error = new CleanError(is(PASSING) ? 'retry' : answer ? 'denied' : 'fatal', text, String(code ?? ''));
  // Something broke over there: before or after the message went, nobody knows.
  error.unsure = is(PASSING);
  return error;
}

/** The server said yes, but left out the details its page expects. */
const acceptedAnyway = (err: unknown) => (err as SdkError | null)?.args?.resp?.status_code === 0;

/**
 * A conversation is on screen: on the Messages page, or in the panel TikTok opens over its other pages
 * without changing the address. TikTok goes on calling it open once that panel is closed, so its word
 * alone is not enough.
 */
export const chatShown = (): boolean =>
  location.pathname.startsWith('/messages') || !!document.querySelector('[data-e2e="dm-new-message-list"]');

export class Messages {
  constructor(
    private services: () => MessageServices | null,
    private whoIs: (ids: string[], signal?: AbortSignal) => Promise<Map<string, Person>>,
    private me: () => Person,
  ) {}

  /** TikTok has loaded its messages (the user opened them). */
  get ready() {
    return !!this.services();
  }

  private conversation(id: string | undefined): RawConversation | null {
    return id ? this.services()?.conversations.getConversationArray().find(c => c.id === id) ?? null : null;
  }

  private open(): RawConversation | null {
    return this.conversation(this.services()?.conversations.activeConversationId);
  }

  /** The conversation open in TikTok right now. */
  openId(): string | null {
    return this.open()?.id ?? null;
  }

  /** …with the name of the group or of the other person. */
  async openSource(): Promise<Source | null> {
    const c = this.open();
    if (!c) return null;
    const id = `messages:${c.id}`;
    if (c.isGroupChat) return { id, category: 'messages', name: c.coreInfo?.name || null };
    const other = c.toParticipantUserId ?? '';
    const p = (await this.whoIs([other]).catch(() => null))?.get(other);
    return { id, category: 'messages', name: p ? p.name || p.username : null, username: p?.username ?? null };
  }

  private find(source: Source): { services: MessageServices; conv: RawConversation } {
    const services = this.services();
    const conv = this.conversation(source.id.slice('messages:'.length));
    if (!services || !conv) throw new CleanError('denied', 'NO_CONVERSATION', 'NO_CONVERSATION');
    return { services, conv };
  }

  private async older({ services, conv }: ReturnType<Messages['find']>): Promise<RawMessage[]> {
    try {
      return (await services.core.getMessagesByConversation({ conversation: conv, limit: 20 })).messages ?? [];
    } catch (err) {
      throw messageError(err);
    }
  }

  /** Where a conversation stands: the date of its latest message. */
  async mark(source: Source): Promise<Mark> {
    const found = this.find(source);
    const { conv } = found;
    const shown = [...conv.getMessageList()];
    if (!shown.length && conv.hasMoreMessages !== false) shown.push(...await this.older(found));
    const ids = new Set(shown.flatMap(m => m.serverId ?? []));
    if (!shown.length && conv.hasMoreMessages === false) return { at: -1, ids };
    return { at: shown.reduce((latest, m) => Math.max(latest, Number(m.createdAt ?? 0)), 0) || Date.now(), ids };
  }

  async scan(source: Source, onPage: (items: Item[]) => Promise<void> | void, between: () => Promise<void>, signal: AbortSignal, since: Mark | null = null) {
    const found = this.find(source);
    const { conv } = found;
    const seen = new Set<string>();
    let rank = 0;
    /** Where it stood when the run, or this reading, began: messages sent since are left alone. */
    let mark = since;
    const give = async (raw: RawMessage[]) => {
      const fresh = raw.filter(m => m.serverId && !seen.has(m.serverId) && seen.add(m.serverId))
        .filter(m => !mark || !addedSince(mark, m.serverId!, Number(m.createdAt ?? 0)));
      fresh.sort((a, b) => Number(b.createdAt ?? 0) - Number(a.createdAt ?? 0));
      const latest = Number(fresh[0]?.createdAt ?? 0);
      if (latest) mark ??= { at: latest, ids: new Set() };
      const people = await this.whoIs(fresh.filter(m => !m.isFromMe).map(m => m.sender ?? ''), signal).catch(() => new Map<string, Person>());
      if (signal.aborted) throw new AbortedError();
      await onPage(fresh.flatMap(m => {
        const item = toMessageItem(m, source.id, people, this.me());
        return item ? [{ ...item, rank: rank++ }] : [];
      }));
      return fresh.length;
    };
    // What TikTok already shows, then the older messages, page after page. TikTok's page loads some
    // too (when the user scrolls up), and ours go on after them: what it holds is looked at each time.
    await give([...conv.getMessageList()]);
    for (let empty = 0; empty < 3;) {
      let older: RawMessage[] = [];
      const more = conv.hasMoreMessages !== false;
      if (more) {
        await between();
        if (signal.aborted) throw new AbortedError();
        older = await this.older(found);
      }
      if (await give([...conv.getMessageList(), ...older])) empty = 0;
      else if (!more) return;
      else empty++;
    }
  }

  private refOf(item: Item): { services: MessageServices; ref: MessageRef } {
    const services = this.services();
    const conv = this.conversation(item.ref.conversationId);
    const long = conv?.lastMessageIndex?.constructor as { fromString?(s: string): Long } | undefined;
    if (!services || !conv || !long?.fromString) throw new CleanError('denied', 'NO_CONVERSATION', 'NO_CONVERSATION');
    return {
      services,
      ref: {
        conversationId: conv.id, conversationShortId: long.fromString(String(conv.shortId)), conversationType: conv.type,
        serverId: long.fromString(item.id), inboxType: conv.inboxType,
      },
    };
  }

  /**
   * recall: asks TikTok to remove the message for everyone, and says so when it refuses. remove:
   * what TikTok's own "Delete for you" does.
   */
  async act(item: Item, action: Action, orForMe: boolean): Promise<Action> {
    const { services, ref } = this.refOf(item);
    if (action === 'recall') {
      try {
        await services.api.RecallMessage(ref).catch(err => {
          if (!acceptedAnyway(err)) throw err;
        });
        // The page follows by itself when it can: showing it late is no failure.
        try {
          services.messages.markRecalled(item.ref.conversationId, item.id);
        } catch { /* no longer in the page */ }
        return 'recall';
      } catch (err) {
        const e = messageError(err);
        if (e.kind !== 'denied' || !orForMe) throw e.kind === 'denied' ? new CleanError('denied', `RECALL_REFUSED ${e.message}`, 'RECALL_REFUSED') : e;
      }
    }
    try {
      await services.extension.DeleteMessage(ref);
    } catch (err) {
      if (!acceptedAnyway(err)) throw messageError(err);
    }
    try {
      services.messages.delete(item.ref.conversationId, item.id);
    } catch { /* no longer in the page */ }
    return 'remove';
  }
}
