/**
 * TikTok's own HTTP client, borrowed from the page. TikTok signs each request its site sends; going
 * through the same client means nothing has to be copied, guessed or stored here.
 */

import { CleanError } from '../core/engine';
import { AbortedError, sleep } from '../core/util';

export interface RequestOptions {
  query?: Record<string, string | number>;
  body?: string;
  headers?: Record<string, string>;
  /** 2: www.tiktok.com, whatever the page. */
  baseUrlType?: number;
  signal?: AbortSignal;
}

export interface RawUser {
  uid?: string;
  secUid?: string;
  uniqueId?: string;
  nickName?: string;
  avatarUri?: string[];
}

export interface SiteHttp {
  get(url: string, options: RequestOptions): Promise<unknown>;
  post(url: string, options: RequestOptions): Promise<unknown>;
  readonly csrfToken: string;
  readonly appContext?: { user?: RawUser };
}

/** webpack's `require`, with the modules it knows. */
export interface WebpackRequire {
  (id: string): Record<string, unknown>;
  m: Record<string, unknown>;
}

type ChunkList = { push(chunk: [string[], Record<string, unknown>, (req: WebpackRequire) => void]): unknown };

const CHUNKS = '__LOADABLE_LOADED_CHUNKS__';

/** Asks webpack for its `require`. Works before its start too: the request then waits in the list. */
export function requestWebpack(root: Record<string, unknown>, got: (req: WebpackRequire) => void) {
  const chunks = (root[CHUNKS] ??= []) as ChunkList;
  chunks.push([[`untiktok-${Math.random().toString(36).slice(2)}`], {}, got]);
}

/**
 * What the modules whose source holds one of these texts export. Each source is read once; a module
 * that is not ready yet (it needs another one still loading) is asked again next time.
 */
export function moduleFinder(...needles: string[]) {
  const seen = new Set<string>();
  const found = new Set<string>();
  return (req: WebpackRequire): unknown[] => {
    for (const id of Object.keys(req.m)) {
      if (seen.has(id)) continue;
      seen.add(id);
      const source = Function.prototype.toString.call(req.m[id]);
      if (needles.some(n => source.includes(n))) found.add(id);
    }
    return [...found].flatMap(id => {
      try {
        return Object.values(req(id) ?? {});
      } catch {
        return [];
      }
    });
  };
}

/** Finds the client once its module is there. Returns null when it is not loaded yet. */
export function httpFinder() {
  const find = moduleFinder('"fetch@tiktok/webapp-common"');
  return (req: WebpackRequire): SiteHttp | null => {
    const isHttp = (v: unknown): v is SiteHttp =>
      !!v && typeof (v as SiteHttp).get === 'function' && typeof (v as SiteHttp).post === 'function';
    return find(req).find(isHttp) ?? null;
  };
}

// ---- answers ----------------------------------------------------------------------------------------

/** TikTok's status codes that call for something else than "it failed". */
const SESSION = new Set([8, 10102, 20003]);
const RETRY = new Set([-1, 10000, 10101, 10111, 10113, 10114, 2150, 2210]);
const TOO_OFTEN = new Set([2150, 2210]);
const GONE = new Set([2054, 10202, 10203, 10204, 10241, 204003]);

export interface Reply {
  [key: string]: unknown;
}

export function statusOf(reply: Reply): number | null {
  const code = reply.statusCode ?? reply.status_code ?? reply.StatusCode;
  return typeof code === 'number' ? code : typeof code === 'string' && code !== '' ? Number(code) : null;
}

/** The answer when TikTok says all went well, a CleanError otherwise. */
export function checkReply(raw: unknown): Reply {
  // A request it does not like gets an empty answer, without any error.
  if (!raw || typeof raw !== 'object') throw new CleanError('retry', 'EMPTY', 'EMPTY');
  const reply = raw as Reply;
  const status = statusOf(reply);
  if (status === 0) return reply;
  if (status === null) throw new CleanError('fatal', 'NO_STATUS', 'NO_STATUS');
  const text = [reply.statusMsg, reply.status_msg, reply.StatusMsg].find(m => typeof m === 'string' && m) as string | undefined;
  const message = `${text ? `${text.slice(0, 120)} ` : ''}(${status})`;
  if (SESSION.has(status)) throw new CleanError('session', 'SESSION', 'SESSION');
  if (TOO_OFTEN.has(status)) throw new CleanError('retry', 'TOO_OFTEN', 'TOO_OFTEN');
  if (status === 10000 || status === -1) throw new CleanError('retry', 'VERIFY', 'VERIFY');
  if (RETRY.has(status)) throw new CleanError('retry', message, String(status));
  if (GONE.has(status)) throw new CleanError('gone', message, String(status));
  if (status === 5) throw new CleanError('denied', 'INVALID', 'INVALID');
  throw new CleanError('denied', message, String(status));
}

function fromFailure(err: unknown): CleanError {
  if (err instanceof CleanError) return err;
  const status = typeof (err as Response | null)?.status === 'number' ? (err as Response).status : null;
  if (status === 401) return new CleanError('session', 'SESSION', 'SESSION');
  if (status === 429) return new CleanError('retry', 'TOO_OFTEN', 'TOO_OFTEN');
  // A 200 lands here too: its answer could not be read.
  if (status !== null) return new CleanError(status === 403 || status === 404 ? 'denied' : 'retry', `HTTP ${status}`, `HTTP ${status}`);
  return new CleanError('retry', 'NETWORK', 'NETWORK');
}

/** How long an answer is waited for. */
const TIMEOUT = 25_000;

/** Calls to TikTok, with the errors sorted out. */
export class Client {
  constructor(private http: SiteHttp, private blocked: () => boolean, private timeout = TIMEOUT) {}

  /** The account of the page, as TikTok's client knows it. */
  get user(): RawUser | null {
    return this.http.appContext?.user ?? null;
  }

  get csrfToken(): string {
    return this.http.csrfToken ?? '';
  }

  async get(url: string, query: Record<string, string | number>, signal?: AbortSignal): Promise<Reply> {
    return this.call(() => this.http.get(url, { query, baseUrlType: 2, signal }), signal);
  }

  /** `json`: sent as the body. `patience`: how many times longer than usual to wait for the answer. */
  async post(url: string, query: Record<string, string | number>, json?: unknown, patience = 1): Promise<Reply> {
    const headers: Record<string, string> = { 'tt-csrf-token': this.csrfToken };
    if (json !== undefined) headers['Content-Type'] = 'application/json';
    return this.call(() => this.http.post(url, {
      query, baseUrlType: 2, headers, ...(json !== undefined ? { body: JSON.stringify(json) } : {}),
    }), undefined, patience);
  }

  /**
   * A request, given up after a while. TikTok's client waits as long as a verification is on screen,
   * then sends the request again by itself: that time does not count.
   */
  private async call(send: () => Promise<unknown>, signal?: AbortSignal, patience = 1): Promise<Reply> {
    if (signal?.aborted) throw new AbortedError();
    const timer = new AbortController();
    const giveUp = (async (): Promise<never> => {
      do await sleep(this.timeout * patience, timer.signal);
      while (this.blocked());
      throw new CleanError('retry', 'TIMEOUT', 'TIMEOUT');
    })();
    const stopped = new Promise<never>((_, reject) => signal?.addEventListener('abort', () => reject(new AbortedError()), { once: true, signal: timer.signal }));
    giveUp.catch(() => undefined);
    stopped.catch(() => undefined);
    try {
      return checkReply(await Promise.race([send(), giveUp, stopped]));
    } catch (err) {
      // Given up by TikTok's page, not by us: a failure like another.
      if (signal?.aborted) throw new AbortedError();
      throw fromFailure(err);
    } finally {
      timer.abort();
    }
  }
}
