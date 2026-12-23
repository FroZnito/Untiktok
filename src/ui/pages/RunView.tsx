import { formatDuration } from '../../core/util';
import { fmt, t } from '../../i18n';
import { ACTION_ICON, actionLabel, categoryLabel, doneLabel, errorText, handle, headline, sourceLabel } from '../format';
import { openPreview, reviewFailed } from '../controller';
import * as S from '../state';
import { Icon } from '../components/Icon';
import { Thumb } from '../components/Thumb';
import { Banner, Button, Empty, Progress, Section, Stat, useLongWait } from '../components/primitives';
import { percentDone } from './CleanPage';

/** Preview, automatic run, or removal of the ticked ones. */
export function RunView() {
  const stats = S.run.stats.value;
  const mode = S.run.mode.value;
  const active = S.isActive.value;
  S.run.results.version.value;
  const pct = percentDone(stats);
  const recent = S.run.results.items.slice(-60).reverse();
  const waitS = useLongWait(stats?.waitUntil);
  return (
    <div class="stack">
      <div class="card hero">
        <div class="hero-top">
          <div class="hero-pct">{pct !== null ? `${Math.floor(pct)}%` : stats ? fmt(mode === 'preview' ? stats.matched : stats.processed) : '…'}</div>
          <div class="hero-sub">
            {stats?.current ? <span class="priv">{t('run.reading', { what: sourceLabel(stats.current.category, stats.current.name) })}</span> : t(active ? 'run.working' : `run.over.${S.run.halt.value ?? (stats?.unread ? 'incomplete' : 'done')}`)}
            {waitS !== null && <div>{t('run.pauseUntil', { s: waitS })}</div>}
          </div>
        </div>
        {(active || pct !== null) && <Progress value={pct} tone={mode === 'preview' ? undefined : 'danger'} paused={S.run.status.value === 'paused'} />}
        {stats && (
          <div class="stats">
            {mode !== 'selection' && <Stat label={t('stat.lists')} value={`${fmt(stats.sourcesDone)} / ${fmt(stats.sourcesTotal)}`} />}
            {mode !== 'selection' && <Stat label={t('stat.scanned')} value={fmt(stats.scanned)} />}
            <Stat label={t('stat.found')} value={fmt(stats.matched)} />
            {mode !== 'preview' && <Stat label={t('stat.removed')} value={fmt(stats.removed)} tone="success" />}
            {stats.forMeOnly > 0 && <Stat label={t('stat.forMeOnly')} value={fmt(stats.forMeOnly)} tone="danger" />}
            {stats.recalled > 0 && <Stat label={t('stat.recalled')} value={fmt(stats.recalled)} tone="success" />}
            {stats.failed > 0 && <Stat label={t('stat.failed')} value={fmt(stats.failed)} tone="danger" />}
            {stats.etaMs !== null && active && <Stat label={t('stat.eta')} value={`~${formatDuration(stats.etaMs)}`} />}
          </div>
        )}
      </div>
      <Halted />
      <Unread n={stats?.unread} />
      <AfterRun />
      {mode !== 'preview' && (
        <Section title={t('run.activity')}>
          {recent.length === 0 ? <Empty icon="clock">{t('run.noActivity')}</Empty> : (
            <div class="card flat">
              {recent.map(r => <ResultRow key={`${r.item.key}:${r.at}`} r={r} />)}
            </div>
          )}
        </Section>
      )}
      {!active && <Button variant="ghost" icon="chevronLeft" onClick={() => (S.ui.view.value = 'form')}>{t('action.newCleanup')}</Button>}
    </div>
  );
}

/** Once a run is over: what is left of the preview it came from, and what could not be removed. */
export function AfterRun() {
  S.run.found.version.value;
  S.run.failed.version.value;
  const failed = S.run.failed.items.length;
  const found = S.run.found.items.length;
  if (S.isActive.value || (!failed && !found)) return null;
  return (
    <div class="row wrap">
      {found > 0 && <Button icon="list" onClick={openPreview}>{t('action.seeResults')} ({fmt(found)})</Button>}
      {failed > 0 && <Button icon="refresh" disabled={S.tiktok.state.value !== 'ok'} onClick={() => void reviewFailed()}>{t('action.reviewFailed', { n: fmt(failed) })}</Button>}
    </div>
  );
}

export function Halted() {
  const halt = S.run.halt.value;
  if (!halt || halt === 'stopped' || S.isActive.value) return null;
  return <Banner tone="danger" icon="alert" title={t(`halt.${halt}`)}>{t(`halt.${halt}Hint`)}</Banner>;
}

/** Lists TikTok stopped giving on the way: what is shown is not all there is. */
export const Unread = ({ n }: { n: number | undefined }) =>
  n ? <Banner tone="warn" icon="alert" title={t('run.unread', { n: fmt(n) })}>{t('run.unreadHint')}</Banner> : null;

function ResultRow({ r }: { r: S.Result }) {
  const failed = r.outcome === 'failed';
  const { item } = r;
  return (
    <div class="feed-item">
      <Thumb item={item} />
      <div class="body">
        <div class={`text priv${failed ? '' : ' strike'}`}>{headline(item)}</div>
        <div class="where"><span>{categoryLabel(item.category)}</span>{handle(item) && <span class="priv ellipsis">{handle(item)}</span>}</div>
        {failed && <div class="hint error">{errorText(r.error)}</div>}
        {r.outcome === 'gone' && <div class="hint">{t('run.alreadyGone')}</div>}
      </div>
      <span class={`pill tiny ${failed ? 'danger' : 'success'}`}>
        <Icon name={failed ? 'xCircle' : ACTION_ICON[r.decision]} size="sm" />{failed ? actionLabel(r.decision, item.category) : doneLabel(r.decision, item.category)}
      </span>
    </div>
  );
}
