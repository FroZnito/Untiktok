/** What touches TikTok's own page: theme, events, and its players. */

// ---- theme ----------------------------------------------------------------------------------------

function luminance(color: string): number | null {
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(color);
  if (!m || (m[4] !== undefined && Number(m[4]) === 0)) return null;
  return (0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])) / 255;
}

export function tiktokPrefersLight(): boolean {
  const theme = document.documentElement.dataset.theme;
  if (theme === 'dark') return false;
  if (theme === 'light') return true;
  const lum = document.body ? luminance(getComputedStyle(document.body).backgroundColor) : null;
  if (lum !== null) return lum > 0.5;
  return !matchMedia('(prefers-color-scheme: dark)').matches;
}

/** Follows TikTok's theme so our window matches it. */
export function watchTheme(cb: (light: boolean) => void): () => void {
  let last: boolean | null = null;
  const check = () => {
    const light = tiktokPrefersLight();
    if (light !== last) {
      last = light;
      cb(light);
    }
  };
  const obs = new MutationObserver(check);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
  const timer = setInterval(check, 3000);
  check();
  return () => {
    obs.disconnect();
    clearInterval(timer);
  };
}

// ---- event shielding --------------------------------------------------------------------------------

/**
 * TikTok listens globally for keys (next video, mute, like…). Events coming from our window must
 * never reach those handlers. Registered at document-start, so these capture listeners run before
 * any of TikTok's.
 */
export function shieldEventsFrom(isOurs: (e: Event) => boolean) {
  const swallow = (e: Event) => {
    if (isOurs(e)) e.stopImmediatePropagation();
  };
  const blockDrop = (e: Event) => {
    if (!isOurs(e)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  for (const type of ['paste', 'copy', 'cut']) window.addEventListener(type, swallow, true);
  for (const type of ['dragenter', 'dragover', 'drop']) window.addEventListener(type, blockDrop, true);
}

/** Bubble-phase guard on our host: our own handlers have already run by then. */
export function stopBubblingFrom(host: HTMLElement) {
  for (const type of ['keydown', 'keyup', 'keypress', 'beforeinput', 'input', 'contextmenu', 'wheel', 'focusin']) {
    host.addEventListener(type, e => e.stopPropagation());
  }
}

// ---- TikTok's own players --------------------------------------------------------------------------

/** Pauses what TikTok is playing, so it does not talk over the player of our window. */
export function quietPage() {
  for (const media of document.querySelectorAll<HTMLMediaElement>('video, audio')) if (!media.paused) media.pause();
}
