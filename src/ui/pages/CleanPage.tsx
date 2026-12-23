import type { RunStats } from '../../core/engine';
import { t } from '../../i18n';
import * as S from '../state';
import { FormView } from './FormView';
import { ResultsView } from './ResultsView';
import { ReviewView } from './ReviewView';
import { RunView } from './RunView';

export function CleanPage() {
  const view = S.ui.view.value;
  if (view === 'run') return <RunView />;
  if (view === 'review') return <ReviewView />;
  if (view === 'results') return <ResultsView />;
  return <FormView />;
}

/** How far a run is, in %: null when the end is not known yet. */
export function percentDone(stats: RunStats | null = S.run.stats.value): number | null {
  if (!stats) return null;
  const over = stats.phase === 'done';
  // Stopped, cut short, or a list that could not be read to the end: how far it really went.
  const halted = over && (S.run.halt.value !== null || stats.unread > 0);
  const dealtWith = stats.matched ? (stats.processed / stats.matched) * 100 : halted ? null : 100;
  if (stats.mode === 'selection') return dealtWith;
  // Manual: once everything was read, progress is the items dealt with, whatever the phase.
  if (stats.mode === 'manual' && (over || !stats.reading)) return dealtWith;
  if (over && !halted) return 100;
  // How far in a list we are is only known when TikTok gives its size.
  const counts = S.tiktok.counts.value;
  let total = 0;
  for (const source of S.run.sources.value) {
    const c = counts[source.category];
    if (typeof c !== 'object' || c.more) return null;
    total += c.n;
  }
  // The counts go down as items are removed: what was read and what is left make the whole.
  const whole = total + stats.removed + stats.recalled + stats.gone;
  return whole > 0 ? Math.min(99, (stats.scanned / whole) * 100) : null;
}

export function StatusPill() {
  const status = S.run.status.value;
  if (status === 'idle' || status === 'done') return null;
  const tone = status === 'paused' ? 'warn' : status === 'stopping' ? 'danger' : 'accent';
  return <span class={`pill ${tone}`}><span class={`dot${status === 'running' ? ' pulse' : ''}`} />{t(`status.${status}`)}</span>;
}
