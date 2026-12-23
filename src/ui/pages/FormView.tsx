import type { ComponentChildren, TargetedEvent } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { BAD_DAY, BAD_NUMBER, badAccounts, IRREVERSIBLE, isBadDay, parseAccounts } from '../../core/filters';
import { CATEGORIES, type Category } from '../../core/types';
import { fmt, t } from '../../i18n';
import { loadCounts, openPreview } from '../controller';
import { badAccountsText, CATEGORY_ICON, categoryLabel, filterLabel } from '../format';
import * as S from '../state';
import { Icon } from '../components/Icon';
import { Banner, Button, Field, Section, Segmented, Switch } from '../components/primitives';

export function FormView() {
  const mode = S.form.mode.value;
  const categories = S.form.categories.value;
  const o = S.form.options.value;
  return (
    <div class="stack">
      <NotReady />
      <LastPreview />
      <Section
        title={t('form.what')}
        aside={<Button small variant="ghost" icon="refresh" disabled={S.tiktok.state.value !== 'ok'} onClick={() => void loadCounts()} title={t('action.refresh')} aria-label={t('action.refresh')} />}
      >
        <div class="cats">
          {CATEGORIES.map(c => <CategoryCard key={c} category={c} on={categories.includes(c)} />)}
        </div>
        {categories.some(c => IRREVERSIBLE.includes(c)) && <p class="hint">{t('form.irreversible')}</p>}
      </Section>

      {categories.includes('messages') && (
        <Section title={t('form.messages')}>
          <OpenConversation />
          <Segmented
            value={S.form.filter.value.whose}
            onChange={whose => S.updateFilter({ whose })}
            label={t('form.messages')}
            options={[{ value: 'mine', label: t('msg.mine') }, { value: 'all', label: t('msg.all') }]}
          />
          <Switch checked={o.recall} onChange={recall => S.updateOptions({ recall })} label={t('msg.recall')} desc={t('msg.recallDesc')} />
          {o.recall && <Switch checked={o.recallOrForMe} onChange={recallOrForMe => S.updateOptions({ recallOrForMe })} label={t('msg.orForMe')} desc={t('msg.orForMeDesc')} />}
        </Section>
      )}

      {categories.includes('followers') && (
        <Section title={categoryLabel('followers')}>
          <Switch checked={o.blockFollowers} onChange={blockFollowers => S.updateOptions({ blockFollowers })} label={t('followers.block')} desc={t('followers.blockDesc')} />
        </Section>
      )}

      <Section title={t('form.how')}>
        <div class="mode-cards">
          <button type="button" class={`mode-card${mode === 'manual' ? ' on' : ''}`} onClick={() => (S.form.mode.value = 'manual')} aria-pressed={mode === 'manual'}>
            <Icon name="eye" />
            <div><b>{t('mode.manual')}</b><span>{t('mode.manualDesc')}</span></div>
          </button>
          <button type="button" class={`mode-card${mode === 'auto' ? ' on' : ''}`} onClick={() => (S.form.mode.value = 'auto')} aria-pressed={mode === 'auto'}>
            <Icon name="zap" />
            <div><b>{t('mode.auto')}</b><span>{t('mode.autoDesc')}</span></div>
          </button>
        </div>
      </Section>

      {categories.length > 0 && <Filters />}
      <LeftOut />
      <Unused />
    </div>
  );
}

/** A preview not used yet can be gone back to. */
function LastPreview() {
  S.run.found.version.value;
  const n = S.run.found.items.length;
  if (!n || S.isActive.value) return null;
  return (
    <div class="current open-conv">
      <Icon name="list" class="muted" />
      <div class="meta">
        <span>{t('form.lastPreview')}</span>
        <b>{t('run.foundShort', { n: fmt(n) })}</b>
      </div>
      <Button small onClick={openPreview}>{t('action.seeResults')}</Button>
    </div>
  );
}

function NotReady() {
  const state = S.tiktok.state.value;
  if (state === 'ok') return null;
  if (state === 'loggedOut') return <Banner tone="warn" icon="user" title={t('account.loggedOut')}>{t('account.loggedOutHint')}</Banner>;
  if (state === 'switched') return <Banner tone="danger" icon="user" title={t('account.switched')}>{t('account.switchedHint')}</Banner>;
  if (state === 'unsupported') return <Banner tone="danger" icon="alert" title={t('account.unsupported')}>{t('account.unsupportedHint')}</Banner>;
  return <Banner tone="info" icon="refresh" title={t('account.detecting')}>{t('account.detectingHint')}</Banner>;
}

function CategoryCard({ category, on }: { category: Category; on: boolean }) {
  return (
    <button type="button" class={`cat${on ? ' on' : ''}`} onClick={() => S.toggleCategory(category)} aria-pressed={on} title={t(`cat.${category}Desc`)}>
      <span class="cat-icon"><Icon name={CATEGORY_ICON[category]} /></span>
      <span class="cat-text">
        <b>{categoryLabel(category)}</b>
        <span><CategoryCount category={category} /></span>
      </span>
      <span class={`tick${on ? ' on' : ''}`}><Icon name="check" size="sm" /></span>
    </button>
  );
}

function CategoryCount({ category }: { category: Category }): ComponentChildren {
  if (category === 'messages') {
    const open = S.tiktok.conversation.value;
    return open ? <span class="priv">{open.name ?? t('msg.open')}</span> : t('msg.openShort');
  }
  const c = S.tiktok.counts.value[category];
  if (c === 'loading') return <span class="shimmer" aria-label={t('form.counting')} />;
  if (c === 'error') return t('form.countError');
  if (!c) return t(`cat.${category}Desc`);
  if (c.n === 0) return t('form.countNone');
  return t(`count.${category}`, { n: `${fmt(c.n)}${c.more ? '+' : ''}` });
}

/** Messages: the conversation open in TikTok is the only one worked on. */
function OpenConversation() {
  const open = S.tiktok.conversation.value;
  return open ? (
    <div class="current open-conv">
      <Icon name="send" class="muted" />
      <div class="meta">
        <span>{t('msg.openNow')}</span>
        <b class="priv">{open.name ?? t('msg.open')}</b>
      </div>
    </div>
  ) : (
    <Banner tone="info" icon="message" title={t('msg.noOpen')}>{t('msg.noOpenHint')}</Banner>
  );
}

/** Seen even when the filters are folded: a list ticked above will not be touched. */
function LeftOut() {
  const out = S.listsLeftOut();
  if (!out.length) return null;
  return <Banner tone="warn" title={t('filter.leftOut', { what: out.map(categoryLabel).join(', ') })}>{t('filter.leftOutHint')}</Banner>;
}

/** Set for other lists, and hidden now: what is ticked will be dealt with whole. */
function Unused() {
  const fields = S.filtersUnused();
  if (!fields.length) return null;
  return (
    <Banner tone="warn" title={t('filter.unused', { what: fields.map(filterLabel).join(', ') })} actions={<Button small onClick={S.dropUnused}>{t('filter.drop')}</Button>}>
      {t('filter.unusedHint')}
    </Banner>
  );
}

/** Under an accounts field: how it was understood, or what cannot be an account. */
function accountsHint(typed: string, empty: 'filter.keepAccountsHint' | 'filter.onlyAccountsHint') {
  const bad = badAccounts(typed);
  if (bad.length) return { error: badAccountsText(bad) };
  const names = parseAccounts(typed);
  return { hint: names.length ? <span class="priv">{names.map(a => `@${a}`).join(', ')}</span> : t(empty) };
}

/**
 * A field the browser reads itself. What it cannot read, it gives as nothing at all while still
 * showing it: `bad` stands for that. Some of it is only known once the field is left.
 */
function ReadField(props: {
  type: 'date' | 'number';
  label: string;
  hint?: string;
  error: string;
  /** What to show, or null when it cannot be read: the field then stays as it was typed. */
  shown: string | null;
  bad: boolean;
  onRead: (value: string, unreadable: boolean) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [typing, setTyping] = useState(false);
  const read = (e: TargetedEvent<HTMLInputElement>) => props.onRead(e.currentTarget.value, e.currentTarget.validity.badInput);
  // Emptied from elsewhere ("Reset"): what could not be read must go too.
  useLayoutEffect(() => {
    if (props.shown === '' && input.current?.validity.badInput) input.current.value = '';
  }, [props.shown]);
  return (
    <Field label={props.label} hint={props.hint} error={props.bad && !typing ? props.error : null}>
      <input
        ref={input} type={props.type} class="input" {...(props.type === 'date' ? { max: '9999-12-31' } : { min: 0 })}
        value={props.shown ?? undefined} onInput={read} onFocus={() => setTyping(true)}
        onBlur={e => {
          read(e);
          setTyping(false);
        }}
      />
    </Field>
  );
}

function DayField({ label, day, onChange }: { label: string; day: string | null; onChange: (day: string | null) => void }) {
  return (
    <ReadField
      type="date" label={label} error={t('filter.badDay')} shown={day === BAD_DAY ? null : day ?? ''} bad={isBadDay(day)}
      onRead={(value, unreadable) => onChange(unreadable ? BAD_DAY : value || null)}
    />
  );
}

function Filters() {
  const f = S.form.filter.value;
  const categories = S.form.categories.value;
  const open = S.ui.filtersOpen.value;
  const n = S.activeFilterCount(f, categories);
  const shown = (field: Parameters<typeof S.fieldShown>[0]) => S.fieldShown(field, categories);
  return (
    <Section
      title={<>{t('form.filters')}{n > 0 && <span class="pill accent" style={{ marginLeft: '8px' }}>{n}</span>}</>}
      open={open}
      onToggle={() => (S.ui.filtersOpen.value = !open)}
      aside={n > 0 && <Button small variant="ghost" onClick={S.clearFilters}>{t('action.reset')}</Button>}
    >
      {shown('format') && (
        <Field label={t('filter.format')}>
          <Segmented
            value={f.format}
            onChange={format => S.updateFilter({ format })}
            label={t('filter.format')}
            options={[
              { value: 'all', label: t('filter.formatAll') },
              { value: 'video', label: t('kind.videos'), icon: 'film' },
              { value: 'photo', label: t('kind.photos'), icon: 'image' },
            ]}
          />
        </Field>
      )}
      <Field label={t('filter.content')} hint={t('filter.contentHint')}>
        <input class="input" value={f.content} onInput={e => S.updateFilter({ content: e.currentTarget.value })} placeholder={t('filter.contentPlaceholder')} />
      </Field>
      {shown('keepAccounts') && (
        <div class={shown('onlyAccounts') ? 'grid-2' : undefined}>
          <Field label={t('filter.keepAccounts')} {...accountsHint(f.keepAccounts, 'filter.keepAccountsHint')}>
            <input class="input priv" value={f.keepAccounts} onInput={e => S.updateFilter({ keepAccounts: e.currentTarget.value })} placeholder="@…, @…" />
          </Field>
          {shown('onlyAccounts') && (
            <Field label={t('filter.onlyAccounts')} {...accountsHint(f.onlyAccounts, 'filter.onlyAccountsHint')}>
              <input class="input priv" value={f.onlyAccounts} onInput={e => S.updateFilter({ onlyAccounts: e.currentTarget.value })} placeholder="@…, @…" />
            </Field>
          )}
        </div>
      )}
      {shown('people') && (
        <>
          <Switch checked={f.notMutual} onChange={notMutual => S.updateFilter({ notMutual })} label={t('filter.notMutual')} desc={t('filter.notMutualDesc')} />
          <Switch checked={f.skipVerified} onChange={skipVerified => S.updateFilter({ skipVerified })} label={t('filter.skipVerified')} desc={t('filter.skipVerifiedDesc')} />
        </>
      )}
      {shown('dates') && (
        <div>
          <div class="grid-2">
            <DayField label={t('filter.after')} day={f.afterDate} onChange={afterDate => S.updateFilter({ afterDate })} />
            <DayField label={t('filter.before')} day={f.beforeDate} onChange={beforeDate => S.updateFilter({ beforeDate })} />
          </div>
          <p class="hint">{t('filter.datesHint')}</p>
        </div>
      )}
      <ReadField
        type="number" label={t('filter.keepNewest')} hint={t('filter.keepNewestHint')} error={t('filter.badNumber')}
        shown={f.keepNewest === BAD_NUMBER ? null : String(f.keepNewest ?? '')} bad={f.keepNewest === BAD_NUMBER}
        onRead={(value, unreadable) => {
          const n = Math.floor(Number(value));
          S.updateFilter({ keepNewest: unreadable || n < 0 ? BAD_NUMBER : n || null });
        }}
      />
    </Section>
  );
}
