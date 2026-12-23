import { t } from '../../i18n';
import { requestNotificationPermission } from '../../platform/notify';
import { loadCounts, toast } from '../controller';
import * as S from '../state';
import { APP_NAME, AUTHOR, REPO_URL, SHORTCUT_LABEL, VERSION } from '../constants';
import { Icon } from '../components/Icon';
import { Avatar, Banner, Button, Field, RangeField, Section, Segmented, Switch } from '../components/primitives';

/** The delays in use: the preset's, or the user's own. */
export function speedValues() {
  const s = S.settings.value;
  return s.speed === 'custom' ? { actionDelay: s.actionDelay, pageDelay: s.pageDelay } : S.SPEED_PRESETS[s.speed];
}

export function SettingsPage() {
  const s = S.settings.value;
  const set = S.updateSettings;
  const speed = speedValues();
  const choose = (v: S.SpeedPreset) => set(v === 'custom' ? { speed: v, ...speed } : { speed: v, ...S.SPEED_PRESETS[v] });

  return (
    <>
      <Section title={t('settings.account')}>
        <AccountCard />
      </Section>

      <Section title={t('settings.speed')}>
        {S.isActive.value && <p class="hint">{t('settings.nextRun')}</p>}
        <div class="card stack">
          <Segmented
            full
            value={s.speed}
            onChange={choose}
            options={[
              { value: 'safe', label: t('speed.safe'), icon: 'shield' },
              { value: 'balanced', label: t('speed.balanced') },
              { value: 'fast', label: t('speed.fast'), icon: 'zap' },
              { value: 'custom', label: t('speed.custom'), icon: 'sliders' },
            ]}
          />
          <div class="grid-2">
            <RangeField
              label={t('settings.actionDelay')}
              value={speed.actionDelay}
              min={300}
              max={15000}
              step={100}
              onChange={v => set({ speed: 'custom', actionDelay: v, pageDelay: speed.pageDelay })}
            />
            <RangeField
              label={t('settings.pageDelay')}
              value={speed.pageDelay}
              min={100}
              max={5000}
              step={50}
              onChange={v => set({ speed: 'custom', pageDelay: v, actionDelay: speed.actionDelay })}
            />
          </div>
          <span class="hint">{t('settings.speedDesc')}</span>
          {speed.actionDelay < 700 && <Banner tone="warn" title={t('settings.speedWarning')} />}
          <Switch checked={s.adaptive} onChange={v => set({ adaptive: v })} label={t('settings.adaptive')} desc={t('settings.adaptiveDesc')} />
          <RangeField label={t('settings.maxAttempts')} value={s.maxAttempts} min={1} max={8} step={1} unit="" onChange={v => set({ maxAttempts: v })} />
        </div>
      </Section>

      <Section title={t('settings.cooldown')}>
        <div class="card stack">
          <p class="hint" style={{ margin: 0 }}>{t('settings.cooldownDesc')}</p>
          <div class="grid-2">
            <RangeField label={t('settings.cooldownEvery')} value={s.cooldownEvery} min={0} max={1000} step={10} unit="" onChange={v => set({ cooldownEvery: v })} />
            <RangeField label={t('settings.cooldownMinutes')} value={s.cooldownMinutes} min={1} max={60} step={1} unit=" min" onChange={v => set({ cooldownMinutes: v })} />
          </div>
          {s.cooldownEvery === 0 && <Banner tone="warn" title={t('settings.cooldownOff')} />}
        </div>
      </Section>

      <Section title={t('settings.safety')}>
        <div class="card stack tight">
          <Switch checked={s.confirm} onChange={v => set({ confirm: v })} label={t('settings.confirm')} desc={t('settings.confirmDesc')} />
          <Switch checked={s.privacy} onChange={v => set({ privacy: v })} label={t('settings.privacy')} desc={t('settings.privacyDesc')} />
          <Switch checked={s.archive} onChange={v => set({ archive: v })} label={t('settings.archive')} desc={t('settings.archiveDesc')} />
        </div>
      </Section>

      <Section title={t('settings.players')}>
        <div class="card stack tight">
          <Switch checked={s.autoplay} onChange={v => set({ autoplay: v })} label={t('settings.autoplay')} desc={t('settings.autoplayDesc')} />
          <Switch checked={s.muted} onChange={v => set({ muted: v })} label={t('settings.muted')} desc={t('settings.mutedDesc')} />
          <RangeField label={t('settings.volume')} value={Math.round(s.volume * 100)} min={0} max={100} step={5} unit=" %" onChange={v => set({ volume: v / 100 })} />
        </div>
      </Section>

      <Section title={t('settings.end')}>
        <div class="card stack tight">
          <Switch
            checked={s.notify}
            onChange={async v => {
              set({ notify: v });
              if (v && !(await requestNotificationPermission())) {
                // Refused (or not possible): the switch must not say it will notify.
                set({ notify: false });
                toast('warn', t('settings.notifyDenied'));
              }
            }}
            label={t('settings.notify')}
            desc={t('settings.notifyDesc')}
          />
          <Switch checked={s.sound} onChange={v => set({ sound: v })} label={t('settings.sound')} />
        </div>
      </Section>

      <Section title={t('settings.general')}>
        <div class="card stack">
          <div class="grid-2">
            <Field label={t('settings.lang')}>
              <Segmented
                value={s.lang}
                onChange={v => set({ lang: v })}
                options={[
                  { value: 'auto', label: t('lang.auto') },
                  { value: 'fr', label: 'Français' },
                  { value: 'en', label: 'English' },
                ]}
              />
            </Field>
            <Field label={t('settings.theme')}>
              <Segmented
                value={s.theme}
                onChange={v => set({ theme: v })}
                options={[
                  { value: 'auto', label: t('theme.auto') },
                  { value: 'dark', label: t('theme.dark') },
                  { value: 'light', label: t('theme.light') },
                ]}
              />
            </Field>
          </div>
          <Switch checked={s.fab} onChange={v => set({ fab: v })} label={t('settings.fab')} desc={t('settings.fabDesc')} />
          <div class="row">
            <span class="grow">{t('settings.shortcutDesc')}</span>
            <kbd>{SHORTCUT_LABEL}</kbd>
          </div>
        </div>
      </Section>

      <Section title={t('settings.about')}>
        <div class="card stack tight">
          <div class="row">
            <div class="logo"><Icon name="brand" size="sm" /></div>
            <div class="grow">
              <b>{APP_NAME}</b> <span class="muted small">v{VERSION}</span>
              <div class="small">{t('settings.madeBy', { author: AUTHOR })}</div>
              <div class="hint">{t('settings.aboutDesc')}</div>
            </div>
          </div>
          <Banner tone="warn" icon="shield">{t('settings.tos')}</Banner>
          <div class="row end">
            <a class="btn sm ghost" href={REPO_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="external" size="sm" />GitHub
            </a>
            <Button
              small
              variant="ghost"
              icon="refresh"
              onClick={() => {
                S.resetSettings();
                toast('success', t('toast.resetDone'));
              }}
            >
              {t('settings.reset')}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

function AccountCard() {
  const me = S.tiktok.me.value;
  const state = S.tiktok.state.value;
  return (
    <div class="card stack">
      <div class="row">
        <Avatar url={me?.avatarUrl} name={me?.displayName || me?.username || '?'} size="lg" icon={me ? undefined : 'user'} />
        <div class="grow">
          <b class="priv">{me ? me.displayName || me.username : t(`account.${state}`)}</b>
          {me?.username && <div class="small priv">@{me.username}</div>}
          <div class="hint">
            {state === 'ok' ? (
              <span class="pill success"><Icon name="check" size="sm" />{t('account.ok')}</span>
            ) : (
              <span class={`pill${state === 'detecting' ? '' : ' warn'}`}>{t(`account.${state}`)}</span>
            )}
          </div>
        </div>
        <Button small icon="refresh" disabled={state !== 'ok'} onClick={() => void loadCounts()}>{t('settings.reloadList')}</Button>
      </div>
      <p class="hint" style={{ margin: 0 }}><Icon name="shield" size="sm" class="muted" /> {t('settings.accountDesc')}</p>
    </div>
  );
}
