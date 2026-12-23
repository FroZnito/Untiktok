import { render } from 'preact';
import { initStorage } from './platform/storage';
import { shieldEventsFrom, stopBubblingFrom, watchTheme } from './platform/page';
import { App, toggleWindow } from './ui/App';
import { APP_NAME, AUTHOR, BRAND, isShortcut, REPO_URL, SHORTCUT_LABEL, VERSION } from './ui/constants';
import { initTikTok, log } from './ui/controller';
import * as S from './ui/state';
import css from './ui/styles.css';

function boot(setHost: (el: HTMLElement) => void) {
  S.initState();

  const host = document.createElement('div');
  host.id = 'untiktok';
  setHost(host);
  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = css;
  const mount = document.createElement('div');
  shadow.append(style, mount);
  document.body.appendChild(host);
  stopBubblingFrom(host);
  render(<App />, mount);

  // TikTok may re-render <body> children; make sure we stay attached.
  setInterval(() => {
    if (!host.isConnected) document.body.appendChild(host);
  }, 2000);

  watchTheme(light => (S.ui.pageLight.value = light));

  window.addEventListener('keydown', e => {
    if (!isShortcut(e)) return;
    e.preventDefault();
    e.stopPropagation();
    toggleWindow();
  }, true);

  log('info', 'log.ready', { brand: BRAND, version: VERSION, shortcut: SHORTCUT_LABEL });
  void initTikTok();
  console.info(
    `%c ${APP_NAME} %c by ${AUTHOR} %c v${VERSION} · ${REPO_URL}`,
    'background:#fe2c55;color:#fff;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px',
    'background:#111;color:#fff;border-radius:0 4px 4px 0;padding:2px 4px',
    'color:#8e8e8e',
  );
}

const flag = window as unknown as { __untiktok?: boolean };

if (!flag.__untiktok) {
  flag.__untiktok = true;
  // Runs at document-start, before TikTok's scripts.
  initStorage();

  let host: HTMLElement | null = null;
  shieldEventsFrom(e => !!host && e.composedPath().includes(host));

  const start = () => boot(el => (host = el));
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start, { once: true });
}
