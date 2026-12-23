const CIRCLE = 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z';

const PATHS = {
  trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6', 'M10 11v6', 'M14 11v6'],
  message: ['M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'],
  users: ['M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1', 'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'M22 20v-1a4 4 0 0 0-3-3.9', 'M16 3.1a4 4 0 0 1 0 7.8'],
  list: ['M9 6h12', 'M9 12h12', 'M9 18h12', 'M4 6h.01', 'M4 12h.01', 'M4 18h.01'],
  archive: ['M3 4h18v4H3z', 'M5 8v12h14V8', 'M10 12h4'],
  log: ['M14 3H6v18h12V7z', 'M14 3v4h4', 'M9 13h6', 'M9 17h6', 'M9 9h1'],
  sliders: ['M4 21v-7', 'M4 10V3', 'M12 21v-9', 'M12 8V3', 'M20 21v-5', 'M20 12V3', 'M1 14h6', 'M9 8h6', 'M17 16h6'],
  x: ['M18 6L6 18', 'M6 6l12 12'],
  play: ['M7 4l13 8-13 8z'],
  pause: ['M7 4h3v16H7z', 'M14 4h3v16h-3z'],
  stop: ['M6 6h12v12H6z'],
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z', 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0'],
  filter: ['M3 5h18l-7 8v6l-4 2v-8z'],
  chevronDown: ['M6 9l6 6 6-6'],
  chevronLeft: ['M15 18l-6-6 6-6'],
  check: ['M5 12l5 5 9-10'],
  search: ['M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z', 'M21 21l-5-5'],
  refresh: ['M21 12a9 9 0 1 1-2.6-6.4', 'M21 3v6h-6'],
  download: ['M12 3v12', 'M7 10l5 5 5-5', 'M5 21h14'],
  copy: ['M9 9h11v11H9z', 'M5 15H4V4h11v1'],
  clock: [CIRCLE, 'M12 7v5l3 2'],
  alert: ['M12 3l10 18H2z', 'M12 10v4', 'M12 17h.01'],
  info: [CIRCLE, 'M12 11v5', 'M12 8h.01'],
  checkCircle: [CIRCLE, 'M8 12l3 3 5-6'],
  xCircle: [CIRCLE, 'M9 9l6 6', 'M15 9l-6 6'],
  shield: ['M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', 'M9 12l2 2 4-4'],
  zap: ['M13 2L4 14h7l-1 8 9-12h-7z'],
  key: ['M8 20a4 4 0 1 1 0-8 4 4 0 0 1 0 8z', 'M11 13l9-9', 'M16 8l3 3', 'M18 6l2 2'],
  external: ['M14 4h6v6', 'M20 4l-9 9', 'M18 14v6H4V6h6'],
  user: ['M20 21a8 8 0 0 0-16 0', 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
  bookmark: ['M6 3h12v18l-6-4-6 4z'],
  heart: ['M12 20s-7.5-4.6-9.3-9.2C1.5 7.6 3.6 4.5 6.9 4.5c2 0 3.4 1.1 5.1 3 1.7-1.9 3.1-3 5.1-3 3.3 0 5.4 3.1 4.2 6.3C19.5 15.4 12 20 12 20z'],
  send: ['M21 3L10 14', 'M21 3l-7 18-4-7-7-4z'],
  userMinus: ['M16 21a6 6 0 0 0-12 0', 'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'M16 11h6'],
  image: ['M4 4h16v16H4z', 'M4 16l5-5 4 4 3-3 4 4', 'M15.5 8.5h.01'],
  film: ['M4 3h16v18H4z', 'M8 3v18', 'M16 3v18', 'M4 8h4', 'M4 16h4', 'M16 8h4', 'M16 16h4'],
  arrowRight: ['M5 12h14', 'M13 6l6 6-6 6'],
  help: [CIRCLE, 'M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7v.5', 'M12 17h.01'],
  repost: ['M17 2l4 4-4 4', 'M3 11V9a3 3 0 0 1 3-3h15', 'M7 22l-4-4 4-4', 'M21 13v2a3 3 0 0 1-3 3H3'],
  music: ['M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0', 'M9 18V5l12-2v13', 'M21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0'],
  draft: ['M12 21H5V3h9l4 4v3', 'M14 3v4h4', 'M21 13.5l-6 6-3 .5.5-3 6-6z'],
  volume: ['M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z', 'M15.5 9a4 4 0 0 1 0 6', 'M18 6.5a8 8 0 0 1 0 11'],
  volumeOff: ['M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z', 'M16 9.5l5 5', 'M21 9.5l-5 5'],
  brand: ['M4 7h16', 'M9 7V4h6v3', 'M18 7l-1.2 13H7.2L6 7', 'M10 11v5', 'M14 11v5'],
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size, class: cls }: { name: IconName; size?: 'sm' | 'lg'; class?: string }) {
  return (
    <svg
      class={`icon${size ? ` ${size}` : ''}${cls ? ` ${cls}` : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {PATHS[name].map(d => <path d={d} />)}
    </svg>
  );
}
