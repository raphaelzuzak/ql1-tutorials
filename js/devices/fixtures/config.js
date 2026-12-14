/**
 * fixtures/config.js – Gemeinsame Konstanten der Leuchten-Module (Astera,
 * Cameo Moving Heads): Zeichenfläche, Aufteilung Gesamtansicht / Bedienfeld /
 * DMX-Kasten, DMX-Grenzen, Tastenverhalten, Texte und Stylesheet.
 *
 * Positionen von Tasten, Display und Gehäuseteilen stehen in der config.js der
 * Gerätefamilie (js/devices/cameo/moving-head/, js/devices/astera/fixture/)
 * bzw. des Modells (js/devices/<hersteller>/<modell>/config.js). Im
 * Zeichencode gibt es keine unbenannten Maße.
 */

/** Stylesheet der Leuchten; wird wie css/astera-app.css zur Laufzeit geladen. */
export const FIXTURE_STYLESHEET = 'css/fixtures.css';

/**
 * Zeichenfläche aller Leuchten (Designpixel, Querformat): links die Leuchte
 * als Gesamtansicht, rechts das vergrößerte Bedienfeld und darunter der
 * DMX-Kasten. Die Fläche wird wie bei allen Geräten proportional an das Fenster
 * angepasst (js/scaling.js); auf dem Handy hilft der Zoom (Antippen der Zone).
 */
export const FIXTURE_DESIGN = { width: 1000, height: 640 };

/** Aufteilung der Zeichenfläche (Designpixel). */
export const FIXTURE_LAYOUT = {
  /** Gesamtansicht der Leuchte (links). */
  overview: { x: 16, y: 16, width: 300, height: 608, radius: 16 },
  /** Vergrößertes Bedienfeld (rechts oben). */
  panel: { x: 332, y: 16, width: 652, height: 412, radius: 16 },
  /** DMX-Kasten (rechts unten): aktueller Modus, belegte Kanäle, Modi-Tabelle. */
  info: { x: 332, y: 444, width: 652, height: 180, radius: 12 },
  /** Überschrift der Bereiche. */
  caption: { inset: 14, height: 28, fontSize: 15 },
  /** Hinweis „UNSICHER“ unten in der Gesamtansicht. */
  footnote: { inset: 14, height: 44, fontSize: 13 }
};

/** Text im Bedienfeld: es ist vergrößert und schematisch. */
export const PANEL_NOTE = 'vergrößert · schematisch';
export const OVERVIEW_CAPTION = 'Gesamtansicht';
export const INFO_CAPTION = 'DMX-Modi';
export const UNSURE_LABEL = 'UNSICHER';

/** DMX-Grenzen (ein Universum). */
export const DMX = { minAddress: 1, maxAddress: 512, addressDigits: 3 };

/** Gedrückt halten an + / −: nach `delayMs` wiederholt sich der Druck alle `intervalMs`. */
export const HOLD = { delayMs: 450, intervalMs: 70 };

/** Zeit, bis eine Statusmeldung (z. B. „Einstellungen zurückgesetzt“) verschwindet (ms). */
export const TOAST_MS = 1600;

/** DMX-Kasten: Zeilen und Schrift (Designpixel). */
export const INFO_BOX = {
  inset: 14,
  titleHeight: 26,
  summaryHeight: 24,
  rowHeight: 21,
  maxRows: 5,
  fontSize: 13,
  columns: [
    { key: 'label', title: 'Modus / Profil', width: 0.4 },
    { key: 'channels', title: 'Kanäle', width: 0.12 },
    { key: 'note', title: 'Inhalt', width: 0.48 }
  ]
};

/** Leuchtfarbe, wenn nichts leuchtet (Gesamtansicht). */
export const GLOW_OFF = { color: '#2a2d33', level: 0 };
