/**
 * Settings live in the page's localStorage under our own prefix. We grab the
 * reference at document-start (falling back to a hidden iframe's storage,
 * then to memory) so a page that blocks or replaces storage cannot break us.
 */

const PREFIX = 'untiktok:';
let store: Storage | null = null;
const memory = new Map<string, string>();
/** What no longer fits in the storage: newer than what is stored, for this tab at least. */
const unsaved = new Map<string, string>();

export function initStorage() {
  if (store) return;
  try {
    store = window.localStorage;
    store.getItem(`${PREFIX}probe`);
    return;
  } catch {
    store = null;
  }
  try {
    const frame = document.createElement('iframe');
    frame.style.display = 'none';
    frame.setAttribute('aria-hidden', 'true');
    (document.body ?? document.documentElement).appendChild(frame);
    store = frame.contentWindow?.localStorage ?? null;
  } catch {
    store = null;
  }
}

/** Raw read without our prefix. */
export function readStorageRaw(key: string): string | null {
  try {
    return store?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = unsaved.get(key) ?? (store ? store.getItem(PREFIX + key) : memory.get(key) ?? null);
    if (raw == null) return fallback;
    const parsed = JSON.parse(raw);
    // Merge objects so new settings get their defaults after an update.
    if (fallback && typeof fallback === 'object' && !Array.isArray(fallback) && parsed && typeof parsed === 'object') {
      return { ...fallback, ...parsed };
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

/**
 * False when it could not be kept: no room left, or storage gone. This tab still goes by it (a rule
 * switched off must not come back on), unless `forget` is set: then nothing changes at all.
 */
export function save(key: string, value: unknown, forget = false): boolean {
  let raw = '';
  try {
    raw = JSON.stringify(value);
    if (store) store.setItem(PREFIX + key, raw);
    else memory.set(key, raw);
    unsaved.delete(key);
    return true;
  } catch {
    if (raw && !forget) unsaved.set(key, raw);
    return false;
  }
}

/** Calls back when another tab changes this key. */
export function onStored(key: string, changed: () => void) {
  window.addEventListener?.('storage', e => {
    if (e.key !== PREFIX + key || e.newValue === null) return;
    unsaved.delete(key);
    changed();
  });
}

export function remove(key: string) {
  unsaved.delete(key);
  try {
    if (store) store.removeItem(PREFIX + key);
    else memory.delete(key);
  } catch { /* ignore */ }
}

// ---- the archive: IndexedDB, which has room (localStorage holds ~5 MB, shared with TikTok) -------
// One entry per record, written at once: several tabs can add theirs without losing the others'.

const DB_NAME = 'untiktok';
const DB_STORE = 'archive';
export interface Stored { id: string }
let dbOpening: Promise<IDBDatabase | null> | null = null;

function db(): Promise<IDBDatabase | null> {
  return (dbOpening ??= new Promise<IDBDatabase | null>(resolve => {
    try {
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(DB_STORE)) req.result.createObjectStore(DB_STORE, { keyPath: 'id' });
      };
      req.onsuccess = () => {
        // Another tab runs a newer version: leave it the place.
        req.result.onversionchange = () => req.result.close();
        resolve(req.result);
      };
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  }));
}

/** Every record, oldest first. Without IndexedDB, they are kept together in localStorage. */
export async function loadRecords<T extends Stored>(): Promise<T[]> {
  const d = await db();
  if (!d) return load<T[]>(DB_STORE, []);
  try {
    return await new Promise<T[]>((resolve, reject) => {
      const req = d.transaction(DB_STORE, 'readonly').objectStore(DB_STORE).getAll();
      req.onsuccess = () => resolve(req.result as T[]);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

/** Adds (or replaces) and removes records, and tells the other tabs. False when it could not be kept. */
export async function changeRecords<T extends Stored>(put: T[], drop: string[]): Promise<boolean> {
  const d = await db();
  let kept: boolean;
  if (!d) {
    const all = new Map(load<T[]>(DB_STORE, []).map(r => [r.id, r]));
    for (const r of put) all.set(r.id, r);
    for (const id of drop) all.delete(id);
    kept = save(DB_STORE, [...all.values()]);
  } else {
    kept = await new Promise<boolean>(resolve => {
      try {
        const tx = d.transaction(DB_STORE, 'readwrite');
        const store = tx.objectStore(DB_STORE);
        for (const r of put) store.put(r);
        for (const id of drop) store.delete(id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = tx.onabort = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }
  if (kept) tell({ kind: 'archive', put, drop });
  return kept;
}

// ---- between the tabs -----------------------------------------------------------------------------

/** What tabs tell each other. */
export type Message =
  | { kind: 'archive'; put: Stored[]; drop: string[] }
  /** The account this tab found when it connected. */
  | { kind: 'account'; id: string };

let channel: BroadcastChannel | null | undefined;
function tabs(): BroadcastChannel | null {
  if (channel === undefined) {
    try {
      channel = new BroadcastChannel(DB_NAME);
    } catch {
      channel = null;
    }
  }
  return channel;
}

export function tell(message: Message) {
  try {
    tabs()?.postMessage(message);
  } catch { /* the other tabs will see it once reloaded */ }
}

export function onTold(heard: (message: Message) => void) {
  tabs()?.addEventListener('message', e => {
    const message = (e as MessageEvent<Message | undefined>).data;
    if (message && typeof message === 'object') heard(message);
  });
}
