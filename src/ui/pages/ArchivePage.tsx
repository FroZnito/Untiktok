import { useMemo, useState } from 'preact/hooks';
import { archiveToCsv, archiveToHtml, archiveToJson, type ArchiveFormat } from '../../core/archive';
import { normalize } from '../../core/filters';
import { CATEGORIES, type ArchiveRecord, type Category } from '../../core/types';
import { downloadFile, timestampForFile } from '../../core/util';
import { currentLang, fmt, t } from '../../i18n';
import { BRAND, REPO_URL } from '../constants';
import { CATEGORY_ICON, categoryLabel, doneLabel, formatDate, kindLabel } from '../format';
import * as S from '../state';
import { Icon } from '../components/Icon';
import { Banner, Button, Chip, Empty } from '../components/primitives';

const PAGE = 300;

export function exportArchive(records: ArchiveRecord[], format: ArchiveFormat) {
  const credit = { text: BRAND, url: REPO_URL };
  const name = `untiktok-archive-${timestampForFile()}`;
  if (format === 'json') downloadFile(archiveToJson(records, credit), `${name}.json`, 'application/json');
  else if (format === 'csv') downloadFile(archiveToCsv(records, currentLang.value === 'fr' ? ';' : ','), `${name}.csv`, 'text/csv;charset=utf-8');
  else {
    const categories = Object.fromEntries(CATEGORIES.map(c => [c, categoryLabel(c)]));
    const html = archiveToHtml(records, { title: t('archive.fileTitle'), categories, open: t('item.open'), maybe: t('archive.maybe'), blocked: t('archive.blocked'), maybeBlocked: t('archive.maybeBlocked') }, credit);
    downloadFile(html, `${name}.html`, 'text/html;charset=utf-8');
  }
}

export function ArchivePage() {
  const version = S.archive.version.value;
  const [query, setQuery] = useState('');
  const [only, setOnly] = useState<Category | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const [sure, setSure] = useState(false);
  const all = S.myArchive();
  const problem = S.archiveProblem.value;

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    const list = all.filter(r => (!only || r.category === only) && (!q || normalize([r.title, r.text, r.author, r.username, r.conversation].join('\n')).includes(q)));
    return [...list].reverse();
  }, [version, all, query, only]);

  const present = CATEGORIES.map(c => [c, all.filter(r => r.category === c).length] as const).filter(([, n]) => n > 0);
  const records = () => [...filtered].reverse();

  return (
    <>
      {!S.settings.value.archive && <Banner tone="warn" title={t('archive.disabled')} />}
      {problem && <Banner tone="danger" title={t(problem === 'full' ? 'archive.full' : 'archive.trimmed', { n: fmt(S.ARCHIVE_MAX) })} />}
      <p class="hint" style={{ margin: 0 }}>{t('archive.desc')}</p>
      <div class="row wrap">
        <input class="input grow" style={{ minWidth: '180px' }} value={query} placeholder={t('archive.search')} onInput={e => setQuery(e.currentTarget.value)} />
        <span class="pill">{t('archive.count', { n: fmt(filtered.length) })}</span>
      </div>
      <div class="row wrap">
        {present.length > 1 && present.map(([c, n]) => (
          <Chip key={c} on={only === c} icon={CATEGORY_ICON[c]} onClick={() => setOnly(only === c ? null : c)}>{categoryLabel(c)} · {fmt(n)}</Chip>
        ))}
        <div class="spacer" />
        <Button small icon="download" disabled={!filtered.length} onClick={() => exportArchive(records(), 'html')}>HTML</Button>
        <Button small icon="download" disabled={!filtered.length} onClick={() => exportArchive(records(), 'json')}>JSON</Button>
        <Button small icon="download" disabled={!filtered.length} onClick={() => exportArchive(records(), 'csv')}>CSV</Button>
        {sure
          ? <Button small variant="danger" icon="trash" onClick={() => { S.clearMyArchive(); setSure(false); }}>{t('archive.clearSure')}</Button>
          : <Button small variant="ghost" icon="trash" disabled={!all.length} onClick={() => setSure(true)}>{t('action.clear')}</Button>}
      </div>
      {filtered.length < all.length && <p class="hint" style={{ margin: 0 }}>{t('archive.onlyShown', { n: fmt(filtered.length), all: fmt(all.length) })}</p>}
      <div class="card flat">
        {filtered.length === 0 ? <Empty icon="archive">{t('archive.empty')}</Empty> : (
          <div class="scroll" style={{ maxHeight: '480px' }}>
            {filtered.slice(0, limit).map(r => (
              <div class="feed-item" key={r.id}>
                <Icon name={CATEGORY_ICON[r.category] ?? 'trash'} class="muted" />
                <div class="body">
                  <div class="where">
                    {(r.username || r.author) && <span class="priv ellipsis">{r.username ? `@${r.username}` : r.author}</span>}
                    {r.conversation && <span class="priv ellipsis">{r.conversation}</span>}
                    {r.createdAt && <span class="nowrap">{formatDate(Date.parse(r.createdAt))}</span>}
                  </div>
                  <div class="text priv">{r.text || r.title || <i class="muted">{kindLabel(r.kind)}</i>}</div>
                </div>
                {r.link.startsWith('https://www.tiktok.com/') && (
                  <a class="btn sm ghost icon-only" href={r.link} target="_blank" rel="noopener noreferrer" title={t('item.open')} aria-label={t('item.open')}><Icon name="external" size="sm" /></a>
                )}
                {r.blocked ? <span class="pill tiny warn" title={t('archive.blockedHint')}>{t(r.blocked === 'yes' ? 'archive.blocked' : 'archive.maybeBlocked')}</span>
                  : r.uncertain ? <span class="pill tiny warn" title={t('archive.maybeHint')}>{t('archive.maybe')}</span>
                  : <span class="pill tiny" title={formatDate(Date.parse(r.at))}>{doneLabel(r.action, r.category)}</span>}
              </div>
            ))}
            {filtered.length > limit && (
              <div class="list-foot"><Button small onClick={() => setLimit(limit + PAGE)}>{t('action.showMore')}</Button></div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
