/**
 * cameo/moving-head/config.js – Gemeinsames der Cameo-Moving-Heads: Hersteller,
 * Gehäuse-Zeichnung der Gesamtansicht, Lage von Display und Tasten im
 * vergrößerten Bedienfeld und die Tastenbeschriftungen.
 *
 * Die Modelle (js/devices/cameo/<modell>/config.js) ergänzen Menübaum, DMX-Modi,
 * Statusanzeige und Texte. Maße in Designpixeln (Bedienfeld: 652 × 420, siehe
 * js/devices/fixtures/config.js).
 */
export const CAMEO_MANUFACTURER = 'Cameo';

/** Moving-Head-Silhouette: Fuß mit Bedienfeld, Bügel, Kopf mit Linse (Koordinaten in der Bühne der Gesamtansicht). */
export const MOVING_HEAD_PARTS = [
  { x: 24, y: 330, width: 224, height: 150, radius: 22, role: 'body', control: 'base' },
  { x: 34, y: 150, width: 30, height: 210, radius: 12, role: 'body' },
  { x: 208, y: 150, width: 30, height: 210, radius: 12, role: 'body' },
  { x: 62, y: 70, width: 148, height: 250, radius: 52, role: 'head' },
  { shape: 'ellipse', x: 78, y: 86, width: 116, height: 116, role: 'lens', control: 'lens' },
  { x: 50, y: 346, width: 172, height: 114, radius: 10, role: 'marker', text: 'Display + Tasten', fontSize: 13 }
];

/** Display im Bedienfeld (Liste mit Titelzeile und Einträgen). */
export const MOVING_HEAD_DISPLAY = { x: 24, y: 52, width: 372, height: 264, fontSize: 21, lineHeight: 40, rows: 5, style: 'list' };

/** Tastenfeld rechts neben dem Display: zwei Spalten, vier Reihen. */
export const KEY_GRID = {
  left: { x: 416, width: 112 },
  right: { x: 540, width: 92 },
  rows: [{ y: 64 }, { y: 144 }, { y: 224 }, { y: 304 }],
  height: 56,
  fontSize: 18
};

const cell = (column, row) => ({ x: KEY_GRID[column].x, y: KEY_GRID.rows[row].y, width: KEY_GRID[column].width, height: KEY_GRID.height, fontSize: KEY_GRID.fontSize });

/** Tastenpositionen: links Menü (MODE, ▲, ▼), rechts ENTER und Wertetasten. */
export const KEY_SLOTS = {
  mode: cell('left', 0),
  enter: cell('right', 0),
  up: cell('left', 1),
  down: cell('left', 2),
  incOrRight: cell('right', 1),
  decOrLeft: cell('right', 2)
};

/** Erklärtexte der Tasten; {menu} wird vom Modell ersetzt. */
export function keyExplain(title, text, tip) {
  return tip ? { title, text, tip } : { title, text };
}

/**
 * Bildschirmabhängige Abstände (layout.js).
 * shortLandscape: Auf niedrigen Querformat-Bildschirmen (Handy quer, Höhe bis
 * maxHeightPx) bleibt unter der Leuchte Platz frei, damit die Zoom-Leiste der App
 * den DMX-Kasten nicht überdeckt.
 */
export const RESPONSIVE = {
  shortLandscape: { maxHeightPx: 500, reserveBottomPx: 56 }
};
