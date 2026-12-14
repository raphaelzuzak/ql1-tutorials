/**
 * astera/app/icons.js – Einfache Symbole (SVG-Pfade, 24 × 24) der App-Oberfläche.
 * Eigene, schlichte Zeichnungen; keine Herstellergrafiken.
 */
const STROKE = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

/** @type {Record<string, string>} */
const PATHS = {
  bulb: `<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" ${STROKE}/>`,
  target: `<rect x="3" y="3" width="8" height="8" rx="2" ${STROKE}/><rect x="13" y="3" width="8" height="8" rx="2" ${STROKE}/><rect x="3" y="13" width="8" height="8" rx="2" ${STROKE}/><rect x="13" y="13" width="8" height="8" rx="2" ${STROKE}/>`,
  grid: `<rect x="4" y="4" width="6" height="6" rx="1" ${STROKE}/><rect x="14" y="4" width="6" height="6" rx="1" ${STROKE}/><rect x="4" y="14" width="6" height="6" rx="1" ${STROKE}/><rect x="14" y="14" width="6" height="6" rx="1" ${STROKE}/>`,
  sliders: `<path d="M4 7h10M18 7h2M4 17h2M10 17h10M4 12h6M14 12h6" ${STROKE}/><circle cx="16" cy="7" r="2" ${STROKE}/><circle cx="8" cy="17" r="2" ${STROKE}/><circle cx="12" cy="12" r="2" ${STROKE}/>`,
  sun: `<circle cx="12" cy="12" r="4" ${STROKE}/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" ${STROKE}/>`,
  menu: `<path d="M4 6h16M4 12h16M4 18h16" ${STROKE}/>`,
  plus: `<path d="M12 5v14M5 12h14" ${STROKE}/>`,
  pencil: `<path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3" ${STROKE}/>`,
  wand: `<path d="M5 19L15 9M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2zM19 12l.7 1.3L21 14l-1.3.7L19 16l-.7-1.3L17 14l1.3-.7L19 12z" ${STROKE}/>`,
  bluetooth: `<path d="M7 7l10 10-5 4V3l5 4L7 17" ${STROKE}/>`,
  book: `<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4zM5 17a3 3 0 0 1 3-3h10" ${STROKE}/>`,
  sync: `<path d="M5 8h9M5 12h14M5 16h9" ${STROKE}/>`,
  flow: `<circle cx="5" cy="12" r="2" ${STROKE}/><circle cx="12" cy="12" r="2" ${STROKE}/><circle cx="19" cy="12" r="2" ${STROKE}/>`,
  list: `<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" ${STROKE}/>`,
  tiles: `<rect x="4" y="4" width="7" height="7" rx="1" ${STROKE}/><rect x="13" y="4" width="7" height="7" rx="1" ${STROKE}/><rect x="4" y="13" width="7" height="7" rx="1" ${STROKE}/><rect x="13" y="13" width="7" height="7" rx="1" ${STROKE}/>`,
  check: `<path d="M5 12.5l4.5 4.5L19 7" ${STROKE}/>`,
  close: `<path d="M6 6l12 12M18 6L6 18" ${STROKE}/>`,
  chevron: `<path d="M9 6l6 6-6 6" ${STROKE}/>`,
  back: `<path d="M15 6l-6 6 6 6" ${STROKE}/>`,
  battery: `<rect x="3" y="8" width="16" height="8" rx="2" ${STROKE}/><path d="M21 11v2" ${STROKE}/>`,
  play: `<path d="M8 5l11 7-11 7V5z" ${STROKE}/>`,
  heart: `<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" ${STROKE}/>`
};

/**
 * @param {string} name  Schlüssel in PATHS
 * @returns {string} SVG-Markup (Größe per CSS: .aa-icon)
 */
export function icon(name) {
  const body = PATHS[name] ?? PATHS.bulb;
  return `<svg class="aa-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
}
