import { useEffect } from 'preact/hooks';
import { possibleActions } from '../../core/filters';
import type { Decision } from '../../core/types';
import { fmt, t } from '../../i18n';
import { canDecide, decide, decideRest, goTo, nextUndecided } from '../controller';
import { ACTION_ICON, actionLabel, categoryLabel, doneLabel, errorText } from '../format';
import { prefetch } from '../media';
import * as S from '../state';
import { Icon } from '../components/Icon';
import { ItemCard } from '../components/ItemDetails';
import { Banner, Button, Empty } from '../components/primitives';
import { AfterRun, Halted, Unread } from './RunView';

/** The event comes from our window (the shadow host #untiktok). */
const isOurs = (e: Event) => e.composedPath().some(n => n instanceof HTMLElement && n.id === 'untiktok');

/** The first item was opened by a click, so a click anywhere else in the page takes the keys away. */
let lastClickOurs = true;

/** Manual review: every item found, one by one. */
export function ReviewView() {
  S.run.review.version.value;
  const at = S.run.reviewAt.value;
  const items = S.run.review.items;
  S.run.decisions.version.value;
  S.run.outcomes.version.value;
  const { decisions, outcomes } = S.run;
  const stats = S.run.stats.value;
  const active = S.isActive.value;
  const scanning = active && !!stats?.reading;
  const cur = items[at] ?? null;
  // What the next ones need is asked for while this one is looked at.
  useEffect(() => prefetch(items.slice(at + 1, at + 4).map(f => f.item)), [at, items.length]);
  useReviewKeys();
  const reviewedAll = items.length > 0 && items.every(f => decisions.has(f.item.key));
  const done = stats ? stats.removed + stats.recalled : 0;

  return (
    <div class="stack">
      <div class="row wrap">
        <span class="pill accent">{t('review.position', { i: fmt(Math.min(at + 1, items.length)), n: `${fmt(items.length)}${scanning ? '+' : ''}` })}</span>
        {cur && <span class="pill">{categoryLabel(cur.item.category)}</span>}
        {scanning && <span class="pill"><span class="spinner tiny" />{t('review.stillReading')}</span>}
        {done > 0 && <span class="pill success">{t('review.doneCount', { n: fmt(done) })}</span>}
        {stats && stats.failed > 0 && <span class="pill danger">{t('review.failedCount', { n: fmt(stats.failed) })}</span>}
      </div>
      <Halted />
      <Unread n={stats?.unread} />
      <AfterRun />

      {/* A new card for each item: focus never stays on a button of the previous one (Enter would decide this one). */}
      {cur ? <ReviewCard key={cur.item.key} f={cur} decision={decisions.get(cur.item.key)} result={outcomes.get(cur.item.key)} active={active} />
        : items.length === 0
          ? <Empty icon={scanning ? 'search' : 'checkCircle'}>{scanning ? t('review.searching') : active ? t('review.nothing') : t('review.nothingFound')}</Empty>
          : <Empty icon="checkCircle">{reviewedAll ? t(scanning ? 'review.searchingMore' : active ? 'review.allDecidedRunning' : 'review.allDone') : t('review.end')}</Empty>}

      <div class="row wrap">
        <Button small variant="ghost" icon="chevronLeft" disabled={at <= 0} onClick={() => goTo(at - 1)}>{t('review.prev')}</Button>
        <Button small variant="ghost" disabled={at >= items.length} onClick={() => goTo(at + 1)}>{t('review.next')}<Icon name="arrowRight" size="sm" /></Button>
        <Button small variant="ghost" disabled={reviewedAll || !items.length} onClick={() => goTo(nextUndecided())}>{t('review.nextUndecided')}</Button>
        <div class="spacer" />
        {canDecide() && items.length > 0 && (!reviewedAll || scanning) && (
          <>
            <Button small onClick={() => void decideRest('keep')}>{t('review.keepRest')}</Button>
            <Button small variant="danger" onClick={() => void decideRest('proposed')}>{t('review.applyRest')}</Button>
          </>
        )}
      </div>
      <p class="hint">{t(cur && possibleActions(cur.item).includes('recall') ? 'review.keysMessages' : 'review.keys')}</p>
      {!active && <Button variant="ghost" icon="chevronLeft" onClick={() => (S.ui.view.value = 'form')}>{t('action.newCleanup')}</Button>}
    </div>
  );
}

/**
 * Keys: ← → to move, K keep, D / Delete remove, E remove for everyone (messages). They work while
 * the last click was in our window (even when the focus went back to the page), never in a text field.
 */
function useReviewKeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Not while a confirmation is open: its keys belong to it.
      if (!S.ui.open.peek() || S.ui.captcha.peek() || S.confirmDialog.peek() || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.composedPath()[0] as HTMLElement | undefined;
      const slider = el instanceof HTMLInputElement && el.type === 'range';
      if (el && !slider && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return;
      if (!isOurs(e)) {
        // The focus left our window without a click elsewhere (the button pressed went away): the
        // keys are still ours. After a click in TikTok, they are TikTok's.
        const focused = document.activeElement;
        if (!lastClickOurs || (focused && focused !== document.body && focused !== document.documentElement)) return;
      }
      const k = e.key.toLowerCase();
      // A focused player or slider keeps its arrows: they move in the video or the sound.
      if ((k === 'arrowright' || k === 'arrowleft') && el && (slider || /^(AUDIO|VIDEO)$/.test(el.tagName))) return;
      const decision: Decision | null = k === 'k' ? 'keep' : k === 'd' || k === 'delete' ? 'remove' : k === 'e' ? 'recall' : null;
      if (k === 'arrowright') goTo(S.run.reviewAt.peek() + 1);
      else if (k === 'arrowleft') goTo(S.run.reviewAt.peek() - 1);
      else if (decision) {
        // Holding a key down must not decide for a whole row of items.
        if (!e.repeat) decide(decision);
      } else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    lastClickOurs = true;
    const onPointer = (e: PointerEvent) => (lastClickOurs = isOurs(e));
    window.addEventListener('pointerdown', onPointer, true);
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('pointerdown', onPointer, true);
      window.removeEventListener('keydown', onKey, true);
    };
  }, []);
}

const KEY: Record<Decision, string> = { keep: 'K', remove: 'D', recall: 'E' };

function ReviewCard({ f, decision, result, active }: { f: S.Found; decision?: Decision; result?: { outcome: S.Result['outcome']; decision: Decision; error?: string }; active: boolean }) {
  const { item } = f;
  const c = item.category;
  // Decisions can be taken while the review runs, not while it stops (they would never be carried out).
  const open = active && canDecide();
  let state = '';
  if (decision !== undefined) {
    if (result?.outcome === 'failed') state = t('review.failed', { error: errorText(result.error) });
    else if (result?.outcome === 'gone') state = t('run.alreadyGone');
    else if (result) state = doneLabel(result.decision, c) + (decision === 'recall' && result.decision === 'remove' ? ` ${t('review.onlyForMe')}` : '');
    else if (decision === 'keep') state = doneLabel('keep', c);
    else state = t(active ? 'review.queued' : 'review.notDone', { action: actionLabel(decision, c) });
  }
  const failed = result?.outcome === 'failed';
  // Refused by TikTok: the choice can be made again.
  const choose = decision === undefined || (failed && open);
  return (
    <div class={`card review${choose ? '' : ' decided'}`}>
      <ItemCard item={item}>
        {decision !== undefined && (
          <Banner tone={failed ? 'danger' : 'info'} icon={failed ? 'xCircle' : ACTION_ICON[result?.decision ?? decision]}>{state}</Banner>
        )}
        {choose && (
          <div class="review-actions">
            <Button icon="check" disabled={!open} onClick={() => decide('keep')}>{t('action.keep')} <kbd>{KEY.keep}</kbd></Button>
            {possibleActions(item).map(a => (
              <Button key={a} variant="danger" icon={ACTION_ICON[a]} disabled={!open} onClick={() => decide(a)}>
                {c === 'messages' && a === 'remove' ? t('action.forMe') : actionLabel(a, c)} <kbd>{KEY[a]}</kbd>
              </Button>
            ))}
          </div>
        )}
      </ItemCard>
    </div>
  );
}
