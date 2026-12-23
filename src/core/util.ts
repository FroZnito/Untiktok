export class AbortedError extends Error {
  constructor() {
    super('Aborted');
    this.name = 'AbortError';
  }
}

export const isAbortError = (err: unknown) =>
  err instanceof Error && (err.name === 'AbortError' || err instanceof AbortedError);

export function throwIfAborted(signal?: AbortSignal) {
  if (signal?.aborted) throw new AbortedError();
}

/** setTimeout as a promise, rejecting early with AbortError when `signal` fires. */
export function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new AbortedError());
    if (ms <= 0) return resolve();
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new AbortedError());
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export type Sleeper = typeof sleep;

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return '—';
  const s = Math.round(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h) return `${h}h ${String(m).padStart(2, '0')}m`;
  if (m) return `${m}m ${String(sec).padStart(2, '0')}s`;
  return `${sec}s`;
}

let counter = 0;
const pad36 = (n: number, width: number) => n.toString(36).padStart(width, '0');
/** Unique, even between two tabs, and sorted by time then by order of creation. */
export const uid = (at = Date.now()) => `${pad36(at, 9)}-${pad36(counter++, 5)}-${Math.random().toString(36).slice(2, 8)}`;

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Always between quotes. A text starting with "=" would run as a formula once opened in Excel. */
export const csvCell = (v: unknown) => {
  const s = String(v ?? '')
    .replace(/^[=+\-@\t\r]/, "'$&")
    // Read with the other separator, the quotes no longer protect: neither does the middle of a text.
    .replace(/([,;\t\r\n])([=+\-@])/g, "$1'$2");
  return `"${s.replace(/"/g, '""')}"`;
};

export function downloadFile(content: BlobPart, filename: string, type = 'application/octet-stream') {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export const timestampForFile = (d = new Date()) =>
  d.toISOString().slice(0, 19).replace(/[:T]/g, '-');
