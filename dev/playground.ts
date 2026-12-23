/**
 * Playground: a fake TikTok to try the userscript locally, with no account (dev/fakeTiktok.ts).
 *
 * URL options: ?size=70 (items per list) · ?latency=120 (ms per request) · ?fail=9 (every Nth
 * removal fails, 0: never) · ?status=2150 (how it fails) · ?session=N (logged out after N removals) ·
 * ?loggedOut=1 · ?sounds=none · ?followers=refuse · ?recall=60 (minutes) · ?lag=2 · ?expired=1 · ?pinned=2
 */

import { createFakeTiktok, type FakeMedia } from './fakeTiktok';

const params = new URLSearchParams(location.search);
const num = (name: string, fallback: number) => (params.has(name) ? Number(params.get(name)) : fallback);
const kept = <A extends unknown[], T>(make: (...a: A) => T, key: (...a: A) => string) => {
  const cache = new Map<string, T>();
  return (...a: A): T => {
    const k = key(...a);
    if (!cache.has(k)) cache.set(k, make(...a));
    return cache.get(k)!;
  };
};

const image = kept((label: string, hue: number, square = false) => {
  const h = square ? 360 : 640;
  const esc = label.replace(/[<>&"]/g, c => `&#${c.charCodeAt(0)};`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="${h}" viewBox="0 0 360 ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 65% 55%)"/><stop offset="1" stop-color="hsl(${(hue + 70) % 360} 60% 28%)"/></linearGradient></defs><rect width="360" height="${h}" fill="url(#g)"/><circle cx="260" cy="${h / 4}" r="90" fill="rgba(255,255,255,.14)"/><text x="180" y="${h / 2 + (square ? 40 : 0)}" font-family="sans-serif" font-size="${square ? 130 : 30}" font-weight="700" fill="#fff" text-anchor="middle">${esc}</text></svg>`;
  return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
}, (label, hue, square) => `${label}:${Math.round(hue / 12)}:${square}`);

/** A small tune, as a WAV file. */
const audio = kept((seconds: number) => {
  const rate = 8000;
  const n = rate * seconds;
  const buf = new DataView(new ArrayBuffer(44 + n * 2));
  const str = (at: number, s: string) => [...s].forEach((c, i) => buf.setUint8(at + i, c.charCodeAt(0)));
  str(0, 'RIFF');
  buf.setUint32(4, 36 + n * 2, true);
  str(8, 'WAVEfmt ');
  buf.setUint32(16, 16, true);
  buf.setUint16(20, 1, true);
  buf.setUint16(22, 1, true);
  buf.setUint32(24, rate, true);
  buf.setUint32(28, rate * 2, true);
  buf.setUint16(32, 2, true);
  buf.setUint16(34, 16, true);
  str(36, 'data');
  buf.setUint32(40, n * 2, true);
  const notes = [262, 330, 392, 523, 392, 330];
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    const beat = Math.floor(t * 3);
    buf.setInt16(44 + i * 2, Math.sin(t * 2 * Math.PI * notes[(beat + seconds) % 6]) * 7000 * Math.exp(-(t * 3 - beat) * 2), true);
  }
  return URL.createObjectURL(new Blob([buf.buffer], { type: 'audio/wav' }));
}, String);

/** A short video drawn on a canvas, with sound (one per colour, kept). */
const video = kept(async (hue: number) => {
  const canvas = Object.assign(document.createElement('canvas'), { width: 360, height: 640 });
  const g = canvas.getContext('2d')!;
  const rec = new MediaRecorder(canvas.captureStream(24), { mimeType: 'video/webm' });
  const parts: Blob[] = [];
  rec.ondataavailable = e => parts.push(e.data);
  const done = new Promise(resolve => (rec.onstop = resolve));
  const start = performance.now();
  rec.start();
  await new Promise<void>(resolve => {
    const frame = () => {
      const t = (performance.now() - start) / 1000;
      g.fillStyle = `hsl(${(hue + t * 40) % 360} 60% 38%)`;
      g.fillRect(0, 0, 360, 640);
      g.fillStyle = 'rgba(255,255,255,.35)';
      g.beginPath();
      g.arc(180 + Math.sin(t * 3) * 100, 300 + Math.cos(t * 2) * 60, 56, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff';
      g.font = 'bold 44px sans-serif';
      g.textAlign = 'center';
      g.fillText(`${t.toFixed(1)} s`, 180, 520);
      if (t < 3) setTimeout(frame, 40);
      else resolve();
    };
    frame();
  });
  rec.stop();
  await done;
  return URL.createObjectURL(new Blob(parts, { type: 'video/webm' }));
}, hue => String(Math.floor(hue / 90)));
const media: FakeMedia = { image, audio, video: hue => video(Math.floor(hue / 90) * 90 + 20) };

const fake = createFakeTiktok({
  media,
  seed: num('seed', 7),
  size: num('size', 70),
  latency: num('latency', 120),
  failEvery: num('fail', 9),
  failStatus: params.get('status') === 'EMPTY' ? 'EMPTY' : num('status', 2150),
  sessionAfter: num('session', 0),
  loggedOut: params.get('loggedOut') === '1',
  soundAction: params.get('sounds') === 'none' ? null : num('sounds', 2),
  followerRemoval: params.get('followers') === 'ignored' ? 'ignored' : params.get('followers') !== 'refuse',
  recallWithin: num('recall', 60),
  lag: num('lag', 0),
  expired: params.get('expired') === '1',
  pinned: num('pinned', 2),
});
// TikTok's bundle is there before its page is drawn.
fake.installInto(window as unknown as Record<string, unknown>);
(window as unknown as Record<string, unknown>).__fakeTiktok = fake;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
const go = (path: string) => {
  history.pushState(null, '', path + location.search);
  if (!path.startsWith('/messages')) fake.openConversation(undefined);
  void draw();
};
const link = (path: string, label: string, on: boolean) => {
  const a = el('a', on ? 'on' : '', label);
  a.href = path;
  a.onclick = e => {
    e.preventDefault();
    go(path);
  };
  return a;
};

const TABS: [string, string][] = [['reposts', 'Reposts'], ['favorites', 'Favoris'], ['likes', 'J’aime'], ['sounds', 'Sons'], ['comments', 'Commentaires'], ['posts', 'Vidéos'], ['drafts', 'Brouillons'], ['following', 'Abonnements'], ['followers', 'Followers']];

function verification() {
  const solve = fake.askCaptcha();
  const box = el('div', 'captcha-verify-container');
  const ok = el('button', '', 'Vérification faite');
  ok.onclick = () => {
    box.remove();
    solve();
  };
  box.append(el('b', '', 'Fais glisser la pièce du puzzle (faux)'), ok);
  document.body.append(box);
}

let openId: string | undefined;
let turn = 0;
async function draw() {
  const mine = ++turn;
  const messages = location.pathname.startsWith('/messages');
  const tab = TABS.find(([k]) => location.hash === `#${k}` || location.pathname === `/${k}`)?.[0] ?? 'reposts';
  const nav = el('nav');
  const theme = el('button', '', 'Changer de thème');
  theme.onclick = () => (document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
  const captcha = el('button', '', 'Simuler une vérification');
  captcha.onclick = verification;
  const dev = el('div', 'dev');
  const ok = fake.actions.filter(a => a.result === 'ok').length;
  dev.append(theme, captcha, el('span', '', `${ok} retiré(s) · ${fake.actions.length - ok} erreur(s) simulée(s)`), el('span', '', `${fake.messageActions.filter(a => a.result === 'ok').length} message(s) supprimé(s)`), el('span', '', 'Faux TikTok en mémoire'));
  nav.append(el('div', 'brand', 'FauxTok'), link('/reposts', 'Profil', !messages), link('/messages', 'Messages', messages), dev);
  const main = el('main');
  if (messages) {
    main.append(el('h1', '', 'Messages'));
    const chat = el('div', 'chat');
    const names = el('div');
    for (const c of fake.conversations) {
      const name = c.isGroupChat ? c.coreInfo.name : fake.persons.find(p => p.id === c.toParticipantUserId)!.nickname;
      const row = el('a', `c${c.id === openId ? ' on' : ''}`, name);
      row.onclick = () => {
        openId = c.id;
        fake.openConversation(c.id);
      };
      names.append(row);
    }
    const msgs = el('div', 'msgs');
    if (openId) {
      for (const m of fake.messagesOf(openId)) {
        const c = JSON.parse(m.content);
        msgs.append(el('div', `m${m.isFromMe ? ' me' : ''}${m.isRecalled ? ' gone' : ''}`, m.isRecalled ? 'Message retiré' : c.text ?? (c.itemId ? `▶ ${c.content_name}` : m.type === 1 ? 'Vous pouvez discuter' : 'Image')));
      }
    }
    chat.append(names, msgs);
    main.append(chat);
  } else {
    main.append(el('h1', '', `@${fake.me.uniqueId}`));
    const tabs = el('div', 'tabs');
    for (const [k, label] of TABS) tabs.append(link(`/${k}`, `${label} ${fake.left(k).length}`, k === tab));
    main.append(tabs);
    const rows = await Promise.all(fake.entries(tab).slice(0, 60).map(e => e.raw()));
    const grid = el('div', ['reposts', 'favorites', 'likes', 'posts'].includes(tab) ? 'grid' : '');
    for (const r of rows) {
      if (grid.className) {
        const v = el('div', 'v', r.desc);
        v.style.backgroundImage = `url(${r.video.cover})`;
        grid.append(v);
      } else grid.append(el('div', 'line', r.music?.title ?? r.Text ?? r.title ?? r.user?.nickname));
    }
    main.append(grid);
  }
  // A later drawing took over while this one waited for its videos.
  if (mine !== turn) return;
  document.querySelector('nav')?.remove();
  document.querySelector('main')?.remove();
  document.body.prepend(nav, main);
}

let scheduled = false;
fake.onChange(() => {
  if (scheduled) return;
  scheduled = true;
  setTimeout(() => {
    scheduled = false;
    void draw();
  }, 60);
});
window.addEventListener('popstate', () => void draw());
document.addEventListener('DOMContentLoaded', () => void draw());
