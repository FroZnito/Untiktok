/** Copies of what was removed, kept in this browser and exportable. */

import type { Action, ArchiveRecord, Item } from './types';
import { csvCell, escapeHtml, uid } from './util';

export type ArchiveFormat = 'json' | 'csv' | 'html';

/** Who made the export, shown in the files ("Untiktok by …"). */
export interface ExportCredit {
  text: string;
  url: string;
}

export function toRecord(item: Item, action: Action, at: number, owner?: string, conversation?: string): ArchiveRecord {
  return {
    id: uid(at),
    owner,
    key: item.key,
    action,
    category: item.category,
    kind: item.kind,
    title: item.title,
    text: item.text,
    author: item.author?.name ?? '',
    username: item.author?.username ?? '',
    link: item.link ?? '',
    ...(conversation ? { conversation } : {}),
    createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : '',
    at: new Date(at).toISOString(),
  };
}

export function archiveToJson(records: ArchiveRecord[], credit?: ExportCredit): string {
  return JSON.stringify({
    exportedWith: credit ? `${credit.text} (${credit.url})` : undefined,
    exportedAt: new Date().toISOString(),
    count: records.length,
    items: records.map(({ id, ...r }) => r),
  }, null, 2);
}

const resultOf = (r: ArchiveRecord) =>
  r.blocked === 'yes' ? 'removed, still blocked' : r.blocked ? 'maybe, maybe blocked' : r.uncertain ? 'maybe' : 'removed';

/** `separator`: Excel wants ';' where the comma writes decimals, as in French. */
export function archiveToCsv(records: ArchiveRecord[], separator: ',' | ';' = ','): string {
  const header = ['category', 'kind', 'action', 'title', 'text', 'author', 'username', 'link', 'conversation', 'dated', 'removed_at', 'result'];
  const rows = records.map(r => [
    r.category, r.kind, r.action, r.title, r.text, r.author, r.username, r.link, r.conversation ?? '', r.createdAt, r.at, resultOf(r),
  ].map(csvCell).join(separator));
  // BOM so Excel opens accents correctly.
  return `\uFEFF${header.join(separator)}\n${rows.join('\n')}`;
}

export interface HtmlLabels {
  title: string;
  categories: Record<string, string>;
  open: string;
  /** Said of what may still be there. */
  maybe: string;
  /** Said of accounts that stayed blocked, or may have. */
  blocked: string;
  maybeBlocked: string;
}

export function archiveToHtml(records: ArchiveRecord[], labels: HtmlLabels, credit?: ExportCredit): string {
  const groups = new Map<string, ArchiveRecord[]>();
  for (const r of records) {
    const group = groups.get(r.category);
    if (group) group.push(r);
    else groups.set(r.category, [r]);
  }
  const sections = [...groups].map(([category, list]) => {
    const items = [...list].reverse().map(r => {
      const who = r.author || r.username ? `<b>${escapeHtml(r.author || r.username)}</b>${r.username ? `<span class="u">@${escapeHtml(r.username)}</span>` : ''}` : '';
      const when = r.createdAt ? `<time>${escapeHtml(new Date(r.createdAt).toLocaleString())}</time>` : '';
      // Only links to TikTok are made clickable.
      const link = r.link.startsWith('https://www.tiktok.com/') ? `<a href="${escapeHtml(r.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.open)}</a>` : '';
      const title = r.title ? `<p class="t">${escapeHtml(r.title)}</p>` : '';
      const conv = r.conversation ? `<span class="u">${escapeHtml(r.conversation)}</span>` : '';
      const text = r.text ? `<p>${escapeHtml(r.text).replace(/\n/g, '<br>')}</p>` : '';
      const state = r.blocked === 'yes' ? labels.blocked : r.blocked ? labels.maybeBlocked : r.uncertain ? labels.maybe : '';
      const maybe = state ? `<span class="u">${escapeHtml(state)}</span>` : '';
      return `<div class="it">${who}${conv}${when}${maybe}${link}${title}${text}</div>`;
    }).join('\n');
    return `<section><h2>${escapeHtml(labels.categories[category] ?? category)} <small>${list.length}</small></h2>${items}</section>`;
  }).join('\n');

  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(labels.title)}</title><style>
body{margin:0;background:#121212;color:#f5f5f5;font:15px/1.45 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif}
main{max-width:860px;margin:0 auto;padding:24px 16px}h1{font-size:22px}
h2{font-size:16px;margin:28px 0 8px;border-bottom:1px solid #2a2a2a;padding-bottom:6px}
small,time,.u{color:#a8a8a8;font-weight:400;font-size:12.5px}.it{padding:8px 12px;border-radius:8px}.it:hover{background:#1c1c1c}
b,time,.u{margin-right:8px}p{margin:2px 0;white-space:pre-wrap;word-wrap:break-word}.t{color:#c9c9c9;font-size:13.5px}
a{color:#25f4ee}footer{margin-top:40px;padding-top:14px;border-top:1px solid #2a2a2a;color:#a8a8a8;font-size:13px}
</style></head><body><main><h1>${escapeHtml(labels.title)}</h1><p>${records.length} · ${escapeHtml(new Date().toLocaleString())}</p>
${sections}${credit ? `<footer>Export : <a href="${escapeHtml(credit.url)}" target="_blank" rel="noopener">${escapeHtml(credit.text)}</a></footer>` : ''}</main></body></html>`;
}
