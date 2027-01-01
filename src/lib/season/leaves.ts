import { ATMOSPHERE_IDS } from './meta';
import type { AtmosphereId } from './types';

/*
 * The motif of each season, original artwork on a 24 × 24 grid. The only owner of these shapes:
 * title motifs, particles, card corners, menu options and hero art all draw them.
 */
const petal = '<path d="M12 11.5C9 10 7.4 6 9.2 2l1.7.4L12 4.2l1.1-1.8L14.8 2c1.8 4 .2 8-2.8 9.5Z"';

export const leafShapes: Record<AtmosphereId, string> = {
  spring: [0, 72, 144, 216, 288].map((turn) => `${petal} transform="rotate(${turn} 12 12)"/>`).join(''),
  summer:
    '<path d="M12 5C8 .8 2.8 3.2 2.3 9l6.2 2.4-6.3.6c.2 1.8.8 3.3 1.7 4.6l5.4-1.8-3.8 3.8c1.6 1.3 3.7 2 6 1.9V23h1v-2.5c2.3.1 4.4-.6 6-1.9l-3.8-3.8 5.4 1.8c.9-1.3 1.5-2.8 1.7-4.6l-6.3-.6L21.7 9C21.2 3.2 16 .8 12 5Z"/>',
  autumn:
    '<path d="m12 .8 2.3 5 3.1-1.6-1 6.2 4.4-3.6.8 3 2.4.4-4.1 5 .8 2.4-5.9-1V23h-1.6v-6.4l-5.9 1 .8-2.4-4.1-5 2.4-.4.8-3 4.4 3.6-1-6.2 3.1 1.6Z"/>',
  halloween:
    '<path fill-rule="evenodd" d="M12 7c1.1-.8 2.6-1 4-.6 3.6.6 6 3.8 6 7.8s-2.4 7.3-6 7.9c-1.4.3-2.9.1-4-.6-1.1.7-2.6.9-4 .6-3.6-.6-6-3.9-6-7.9s2.4-7.2 6-7.8c1.4-.4 2.9-.2 4 .6ZM8 11l2 3H6Zm8 0 2 3h-4ZM6.5 16.5c2.8 3.8 8.2 3.8 11 0l-2.6 1-1.4 1.4-1.5-1.5-1.5 1.5-1.4-1.4Z"/><path d="M11 6c0-2.8 1.6-4.6 4.3-5.2l.8 1.9c-1.9.5-2.7 1.6-2.7 3.4Z"/>',
  christmas:
    '<path d="M11 13C8 15 6 14 4.8 16.4 3.8 14.6 2.6 14.2.8 14.400c1-1.6 1-2.8 0-4.4 1.8.2 3.2-.4 4-2.2 1.6 1.8 4 1.2 6.2 5.200Zm2 0c3 2 5 1 6.2 3.4 1-1.8 2.2-2.2 4-2-1-1.6-1-2.8 0-4.4-1.8.2-3.2-.4-4-2.2-1.6 1.8-4 1.2-6.2 5.200Z"/><circle cx="12" cy="9.5" r="2.7"/><circle cx="9.2" cy="17.5" r="2.7"/><circle cx="14.8" cy="17.5" r="2.7"/>',
  winter:
    '<g fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round">' +
    [0, 60, 120, 180, 240, 300]
      .map((turn) => `<path d="M12 12V1.500M12 5 9.2 2.800M12 5l2.8-2.2" transform="rotate(${turn} 12 12)"/>`)
      .join('') +
    '</g>',
};

export const batShape =
  '<path d="m12 9 1.2-2.6.6 2.800c.8.2 1.4.7 1.8 1.3 2-3 4.8-4 8.4-3.5-1.6 1.5-2.1 3.6-1.6 6.2-1.5-1.2-3-1.3-4.1-.3-1.1-.9-2.6-.9-3.7.1-.4 1.2-1.2 2.3-2.6 3.4-1.4-1.1-2.2-2.2-2.6-3.4-1.1-1-2.6-1-3.7-.1-1.1-1-2.6-.9-4.1.3.5-2.6 0-4.7-1.6-6.2 3.6-.5 6.4.5 8.4 3.5.4-.6 1-1.1 1.8-1.300l.6-2.8Z"/>';

const dataUri = (shape: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${shape}</svg>`)}")`;

/** CSS variables `--leaf-<season>` and `--season-leaf`, used as masks. */
export function leafCss(): string {
  const all = ATMOSPHERE_IDS.map((id) => `--leaf-${id}:${dataUri(leafShapes[id])};`).join('');
  const active = ATMOSPHERE_IDS.map((id) => `html[data-atmosphere="${id}"]{--season-leaf:var(--leaf-${id})}`).join('');
  return `:root{${all}--shape-bat:${dataUri(batShape)}}${active}`;
}
