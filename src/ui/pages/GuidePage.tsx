import { t } from '../../i18n';
import { SHORTCUT_LABEL } from '../constants';
import { Icon, type IconName } from '../components/Icon';
import { Banner, Section } from '../components/primitives';

const SECTIONS: { key: string; icon: IconName; points: number }[] = [
  { key: 'start', icon: 'play', points: 4 },
  { key: 'lists', icon: 'list', points: 7 },
  { key: 'manual', icon: 'eye', points: 4 },
  { key: 'auto', icon: 'zap', points: 4 },
  { key: 'messages', icon: 'send', points: 4 },
  { key: 'limits', icon: 'info', points: 4 },
  { key: 'safety', icon: 'shield', points: 4 },
];

export function GuidePage() {
  return (
    <>
      <p class="hint" style={{ margin: 0 }}>{t('guide.intro', { shortcut: SHORTCUT_LABEL })}</p>
      {SECTIONS.map(s => (
        <Section title={<><Icon name={s.icon} size="sm" /> {t(`guide.${s.key}.title`)}</>}>
          <ul class="guide">
            {Array.from({ length: s.points }, (_, i) => <li>{t(`guide.${s.key}.${i + 1}`)}</li>)}
          </ul>
        </Section>
      ))}
      <Banner tone="warn" icon="alert" title={t('guide.tosTitle')}>{t('settings.tos')}</Banner>
    </>
  );
}
