import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { formatDuration } from '../core/util';
import { fmt, t } from '../i18n';
import { IRREVERSIBLE } from '../core/filters';
import type { Category } from '../core/types';
import { chosenSources, dismissToast, pause, resume, reviewSelection, runSelection, start, stop } from './controller';
import { CATEGORY_ICON, categoryLabel, filterLabel } from './format';
import * as S from './state';
import { APP_NAME, AUTHOR, BRAND, SHORTCUT_LABEL } from './constants';
import { Icon, type IconName } from './components/Icon';
import { Avatar, Button, Progress, useLongWait } from './components/primitives';
import { ArchivePage } from './pages/ArchivePage';
import { CleanPage, percentDone, StatusPill } from './pages/CleanPage';
import { GuidePage } from './pages/GuidePage';
import { LogsPage } from './pages/LogsPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  const s = S.settings.value;
  const rect = S.ui.rect.value;
  const classes = ['root', rect.w < 660 && 'compact', rect.w < 560 && 'narrow', s.privacy && 'privacy'].filter(Boolean).join(' ');
  const captcha = S.ui.captcha.value;
  return (
    <div class={classes} data-theme={S.isLight.value ? 'light' : 'dark'}>
      {captcha ? <CaptchaCard /> : S.ui.open.value && <Window />}
      {!captcha && <Fab />}
      <Toasts />
    </div>
  );
}

/** TikTok asks for a verification: our window leaves the place, everything goes on once it is solved. */
function CaptchaCard() {
  return (
    <div class="captcha-card" role="status">
      <div class="logo"><Icon name="brand" size="sm" /></div>
      <div class="grow">
        <b>{t('captcha.title')}</b>
        <span>{t('captcha.text')}</span>
      </div>
      {S.isActive.value && <Button small icon="stop" onClick={stop} disabled={S.run.status.value === 'stopping'}>{t('action.stop')}</Button>}
    </div>
  );
}

export const toggleWindow = () => (S.ui.open.value = !S.ui.open.value);

// ---- window shell ---------------------------------------------------------------------------------

const NAV: { tab: S.Tab; icon: IconName; label: string }[] = [
  { tab: 'clean', icon: 'trash', label: 'nav.clean' },
  { tab: 'archive', icon: 'archive', label: 'nav.archive' },
  { tab: 'logs', icon: 'log', label: 'nav.logs' },
  { tab: 'settings', icon: 'sliders', label: 'nav.settings' },
  { tab: 'guide', icon: 'help', label: 'nav.guide' },
];

function startPointerDrag(e: PointerEvent, onMove: (dx: number, dy: number) => void, onEnd: () => void = S.saveRect) {
  const el = e.currentTarget as HTMLElement;
  const x0 = e.clientX;
  const y0 = e.clientY;
  el.setPointerCapture(e.pointerId);
  const move = (ev: PointerEvent) => onMove(ev.clientX - x0, ev.clientY - y0);
  const end = () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerup', end);
    el.removeEventListener('pointercancel', end);
    onEnd();
  };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

function Window() {
  const rect = S.ui.rect.value;
  const tab = S.ui.tab.value;

  useLayoutEffect(() => {
    const onResize = () => (S.ui.rect.value = S.clampRect(S.ui.rect.value));
    // The page may have shrunk while the window was closed.
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const onHeaderDown = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as Element).closest('button')) return;
    const startRect = S.ui.rect.value;
    startPointerDrag(e, (dx, dy) => (S.ui.rect.value = S.clampRect({ ...startRect, x: startRect.x + dx, y: startRect.y + dy })));
  };
  const onResizeDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const startRect = S.ui.rect.value;
    startPointerDrag(e, (dx, dy) => (S.ui.rect.value = S.clampRect({ ...startRect, w: startRect.w + dx, h: startRect.h + dy })));
  };

  return (
    <div
      class="win"
      style={{ left: `${rect.x}px`, top: `${rect.y}px`, width: `${rect.w}px`, height: `${rect.h}px` }}
      role="dialog"
      aria-label={BRAND}
      // Where overflow: clip is not known, a scrolled window goes back at once (only its pages scroll).
      onScroll={e => {
        const el = e.currentTarget;
        if (el.scrollTop || el.scrollLeft) el.scrollTo(0, 0);
      }}
    >
      <header class="win-header" onPointerDown={onHeaderDown}>
        <div class="logo"><Icon name="brand" size="sm" /></div>
        <div class="win-title">
          <b>{APP_NAME}</b>
          <span>by {AUTHOR} · {t('app.tagline')}</span>
        </div>
        <StatusPill />
        <div class="spacer" />
        <kbd title={t('settings.shortcutDesc')} class="muted" style={{ fontSize: '11px' }}>{SHORTCUT_LABEL}</kbd>
        <Button small variant="ghost" icon="x" title={t('action.close')} aria-label={t('action.close')} onClick={() => (S.ui.open.value = false)} />
      </header>

      <div class="win-body">
        <nav class="nav" aria-label={APP_NAME}>
          {NAV.map(n => (
            <button type="button" class={`nav-item${tab === n.tab ? ' active' : ''}`} onClick={() => (S.ui.tab.value = n.tab)} title={t(n.label)} aria-current={tab === n.tab ? 'page' : undefined}>
              <Icon name={n.icon} />
              <span class="nav-label">{t(n.label)}</span>
              <NavCount tab={n.tab} />
            </button>
          ))}
          <AccountChip />
        </nav>
        <main class="content scroll" key={tab}>
          {tab === 'clean' && <CleanPage />}
          {tab === 'archive' && <ArchivePage />}
          {tab === 'logs' && <LogsPage />}
          {tab === 'settings' && <SettingsPage />}
          {tab === 'guide' && <GuidePage />}
        </main>
      </div>

      <Footer />
      <div class="resize" onPointerDown={onResizeDown} aria-hidden="true" />
      <ConfirmDialog />
    </div>
  );
}

function NavCount({ tab }: { tab: S.Tab }) {
  if (tab === 'archive') {
    const n = S.myArchive().length;
    return n ? <span class="count">{n > 999 ? `${Math.floor(n / 1000)}k` : n}</span> : null;
  }
  if (tab === 'logs') {
    S.logs.version.value;
    const errors = S.logs.items.filter(e => e.level === 'error').length;
    return errors ? <span class="count" style={{ background: 'var(--danger-soft)', color: 'var(--danger-text)' }}>{errors}</span> : null;
  }
  return null;
}

function AccountChip() {
  const me = S.tiktok.me.value;
  const state = S.tiktok.state.value;
  const color = state === 'ok' ? 'var(--success)' : state === 'loggedOut' || state === 'switched' ? 'var(--danger)' : 'var(--warn)';
  const name = me ? me.displayName || me.username : 'TikTok';
  return (
    <div class="account" onClick={() => (S.ui.tab.value = 'settings')} title={me ? t('account.as', { name }) : t(`account.${state}`)}>
      <Avatar url={me?.avatarUrl} name={name || '?'} size="sm" icon={me ? undefined : 'user'} />
      <div class="who">
        <b class="priv">{name}</b>
        <span><span class="dot" style={{ display: 'inline-block', color, marginRight: '5px', width: '7px', height: '7px' }} />
          {state === 'ok' ? (me?.username ? <span class="priv">@{me.username}</span> : 'TikTok') : t(`account.${state}`)}</span>
      </div>
    </div>
  );
}

// ---- footer ---------------------------------------------------------------------------------------

function Footer() {
  const active = S.isActive.value;
  const tab = S.ui.tab.value;
  const view = S.ui.view.value;
  let content = null;
  if (active) content = <RunBar />;
  else if (tab === 'clean' && view === 'form') content = <FormActions />;
  else if (tab === 'clean' && view === 'results') content = <ResultsActions />;
  if (!content) return null;
  return <footer class="win-footer">{content}</footer>;
}

function RunBar() {
  const status = S.run.status.value;
  const stats = S.run.stats.value;
  const mode = S.run.mode.value;
  S.run.decisions.version.value;
  const pct = percentDone(stats);
  const waitS = useLongWait(stats?.waitUntil);
  return (
    <div class="runbar">
      <Progress value={pct} tone={mode === 'preview' ? undefined : 'danger'} paused={status === 'paused'} />
      <span class="txt">
        {stats && (mode === 'preview'
          ? t('run.foundShort', { n: fmt(stats.matched) })
          : mode === 'manual'
            // Examined = decided by the user (the actions themselves follow at their own pace).
            ? t('run.reviewShort', { done: fmt(S.run.decisions.size), n: fmt(stats.matched) })
            : `${fmt(stats.processed)}${stats.mode === 'selection' ? ` / ${fmt(stats.matched)}` : ''}`)}
        {waitS !== null ? ` · ${t('run.waiting')} ${waitS} s` : stats?.etaMs ? ` · ~${formatDuration(stats.etaMs)}` : ''}
      </span>
      {status === 'paused'
        ? <Button small variant="primary" icon="play" onClick={resume}>{t('action.resume')}</Button>
        : <Button small icon="pause" onClick={pause} disabled={status !== 'running'}>{t('action.pause')}</Button>}
      <Button small variant="danger" icon="stop" onClick={stop} disabled={status === 'stopping'}>{t('action.stop')}</Button>
      {(S.ui.tab.value !== 'clean' || S.ui.view.value === 'form') && (
        <Button small variant="ghost" title={t('action.details')} icon="chevronLeft" onClick={() => {
          S.ui.tab.value = 'clean';
          S.ui.view.value = mode === 'manual' ? 'review' : 'run';
        }} />
      )}
    </div>
  );
}

function FormActions() {
  const ready = S.tiktok.state.value === 'ok';
  const mode = S.form.mode.value;
  const chosen = S.form.categories.value;
  const sources = chosenSources();
  // Nothing left to work on: no conversation open in TikTok, or lists the filters leave out.
  const missing = chosen.length > 0 && !sources.length;
  const why = S.listsLeftOut().length === chosen.length ? 'toast.allLeftOut' : 'toast.noConversation';
  const disabled = !ready || !sources.length;
  return (
    <>
      <Icon name={disabled ? 'info' : 'checkCircle'} class="muted" />
      <span class="summary grow">
        {!chosen.length ? t('form.pickCategory') : missing ? t(why) : sources.map((s, i) => (
          <>{i > 0 && ', '}{categoryLabel(s.category)}{s.name && <> (<span class="priv">{s.name}</span>)</>}</>
        ))}
      </span>
      <Button icon="eye" disabled={disabled} onClick={() => void start('preview')}>{t('action.preview')}</Button>
      <Button variant={mode === 'auto' ? 'danger' : 'primary'} icon={mode === 'auto' ? 'zap' : 'play'} disabled={disabled} onClick={() => void start(mode)}>
        {t(mode === 'auto' ? 'action.startAuto' : 'action.startManual')}
      </Button>
    </>
  );
}

function ResultsActions() {
  S.run.found.version.value;
  S.run.unticked.version.value;
  const n = S.run.found.items.reduce((sum, f) => sum + (S.run.unticked.has(f.item.key) ? 0 : 1), 0);
  const ready = S.tiktok.state.value === 'ok';
  return (
    <>
      <Button variant="ghost" icon="chevronLeft" onClick={() => (S.ui.view.value = 'form')}>{t('action.back')}</Button>
      <div class="spacer" />
      <Button icon="eye" disabled={!n || !ready} onClick={() => void reviewSelection()}>{t('action.reviewN', { n: fmt(n) })}</Button>
      <Button variant="danger" icon="zap" disabled={!n || !ready} onClick={() => void runSelection()}>{t('action.applyN', { n: fmt(n) })}</Button>
    </>
  );
}

// ---- confirm dialog -----------------------------------------------------------------------------------

function ConfirmDialog() {
  const d = S.confirmDialog.value;
  const [typed, setTyped] = useState('');
  const cancelRef = useRef<HTMLButtonElement>(null);
  const wordRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setTyped('');
    // The word field when there is one: typing the word must go there, not anywhere else.
    if (d) (wordRef.current ?? cancelRef.current)?.focus();
  }, [!!d]);
  if (!d) return null;
  const word = t('confirm.word');
  const canConfirm = !d.word || typed.trim().toUpperCase() === word;
  const has = (c: Category) => d.lists.some(l => l.source.category === c);
  const o = S.form.options.value;
  const lost = d.lists.filter(l => IRREVERSIBLE.includes(l.source.category)).map(l => categoryLabel(l.source.category));
  return (
    <div class="overlay" onClick={e => e.target === e.currentTarget && d.resolve(false)} onKeyDown={e => e.key === 'Escape' && d.resolve(false)}>
      <div class="dialog scroll" role="alertdialog" aria-modal="true" aria-labelledby="untiktok-confirm-title">
        <h2 id="untiktok-confirm-title"><span class="danger-icon"><Icon name="trash" /></span>{t('confirm.title')}</h2>
        <ul class="confirm-list">
          {d.lists.map(l => (
            <li key={l.source.id}>
              <Icon name={CATEGORY_ICON[l.source.category]} size="sm" class="muted" />
              <span class="grow ellipsis">{categoryLabel(l.source.category)}{l.source.name && <> · <span class="priv">{l.source.name}</span></>}</span>
              <b>{l.count !== null ? fmt(l.count) : t('confirm.allMatching')}</b>
            </li>
          ))}
        </ul>
        {!!d.leftOut?.length && <p>{t('confirm.leftOut', { what: d.leftOut.map(categoryLabel).join(', ') })}</p>}
        {!!d.unused?.length && <p>{t('confirm.unused', { what: d.unused.map(filterLabel).join(', ') })}</p>}
        {lost.length > 0 && <p>{t('confirm.irreversible', { what: lost.join(', ') })}</p>}
        {has('messages') && <p>{t(d.messages === 'forMe' ? 'confirm.forMe' : o.recallOrForMe ? 'confirm.recallOrForMe' : 'confirm.recall')}</p>}
        {has('messages') && d.messages === 'both' && <p>{t('confirm.received')}</p>}
        {has('followers') && o.blockFollowers && <p>{t('confirm.block')}</p>}
        <label class="row small" style={{ cursor: 'pointer' }}>
          <input type="checkbox" class="check" checked={S.settings.value.archive} onChange={e => S.updateSettings({ archive: e.currentTarget.checked })} />
          {t('confirm.archive')}
        </label>
        {d.word && (
          <div class="field">
            <label>{t('confirm.typeToConfirm', { word })}</label>
            <input ref={wordRef} class="input mono" value={typed} placeholder={word} onInput={e => setTyped(e.currentTarget.value)} onKeyDown={e => e.key === 'Enter' && canConfirm && d.resolve(true)} />
          </div>
        )}
        <div class="row end">
          <button type="button" ref={cancelRef} class="btn" onClick={() => d.resolve(false)}>{t('action.cancel')}</button>
          <Button variant="danger" icon="zap" disabled={!canConfirm} onClick={() => d.resolve(true)}>{t('action.confirm')}</Button>
        </div>
      </div>
    </div>
  );
}

// ---- floating button & toasts -------------------------------------------------------------------------

const FAB = 48;
const FAB_MARGIN = 14;
const unit = (n: number) => Math.min(1, Math.max(0, n));

/** Opens and closes the window. Can be dragged anywhere, where it stays. */
function Fab() {
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const { fab, fabX, fabY } = S.settings.value;
  if (!fab) return null;
  const { x, y } = at ?? { x: fabX, y: fabY };
  const place = (v: number, side: string) => `calc(${FAB_MARGIN}px + (100${side} - ${FAB + 2 * FAB_MARGIN}px) * ${v})`;
  const drag = (e: PointerEvent) => {
    if (e.button !== 0) return;
    dragged.current = false;
    let last: { x: number; y: number } | null = null;
    startPointerDrag(e, (dx, dy) => {
      // A click with a shaky hand is still a click.
      if (!last && Math.hypot(dx, dy) < 5) return;
      dragged.current = true;
      last = {
        x: unit(x + dx / (window.innerWidth - FAB - 2 * FAB_MARGIN)),
        y: unit(y + dy / (window.innerHeight - FAB - 2 * FAB_MARGIN)),
      };
      setAt(last);
    }, () => {
      if (last) S.updateSettings({ fabX: last.x, fabY: last.y });
      setAt(null);
    });
  };
  const click = () => {
    if (!dragged.current) toggleWindow();
    dragged.current = false;
  };
  const status = S.run.status.value;
  const active = status === 'running' || status === 'paused';
  const pct = active ? percentDone(S.run.stats.value) : null;
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <button
      type="button" class={`fab${at ? ' moving' : ''}`} style={{ left: place(x, '%'), top: place(y, '%') }}
      title={`${BRAND} (${SHORTCUT_LABEL})`} aria-label={BRAND} onPointerDown={drag} onClick={click}
    >
      <Icon name="brand" />
      {active && (
        <svg class="ring" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r={r} stroke="rgba(255,255,255,.2)" />
          <circle
            cx="28" cy="28" r={r} stroke="#25f4ee" stroke-linecap="round" transform="rotate(-90 28 28)"
            stroke-dasharray={`${c}`} stroke-dashoffset={`${c * (1 - (pct ?? 15) / 100)}`}
          >
            {pct === null && <animateTransform attributeName="transform" type="rotate" from="0 28 28" to="360 28 28" dur="1.2s" repeatCount="indefinite" />}
          </circle>
        </svg>
      )}
    </button>
  );
}

const TOAST_ICON: Record<S.Toast['kind'], IconName> = { info: 'info', success: 'checkCircle', warn: 'alert', error: 'xCircle' };

function Toasts() {
  return (
    <div class="toasts" role="status" aria-live="polite">
      {S.toasts.value.map(x => (
        <div class={`toast ${x.kind}`} key={x.id} onClick={() => dismissToast(x.id)}>
          <Icon name={TOAST_ICON[x.kind]} />
          {x.text}
        </div>
      ))}
    </div>
  );
}
