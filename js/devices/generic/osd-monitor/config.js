/**
 * osd-monitor/config.js – Maße, Positionen, Menü und Startwerte des
 * Monitors mit OSD-Menü (generisches Modell, kein bestimmtes Gerät).
 *
 * Koordinatensystem: Designpixel, Ursprung oben links, 1320 × 800. Alles wird
 * per CSS-Transformation auf den verfügbaren Platz skaliert (js/scaling.js).
 * Keine Maße im Zeichencode (monitor.js / osd.js).
 *
 * Vorbild: übliche Profi-Monitore mit Tasten im unteren Rahmen rechts
 * (Power, Eingang, Menü, Pfeile, OK, Zurück) und OSD-Menü mit Kategorien
 * Eingang / Bild / Farbe / Anzeige / System. Begriffe wie in gängigen
 * Handbüchern (Bildmodus sRGB/Rec.709, Farbtemperatur 6500 K, Gamma 2.2).
 */
// UNSICHER: Generisches Modell – Tastenanordnung und Menübaum sind
// repräsentativ, aber nicht von einem bestimmten Hersteller übernommen.

/** Gesamte Zeichenfläche. */
export const DESIGN = { width: 1320, height: 800 };

/** Monitorgehäuse, Rahmen und Fuß. */
export const MONITOR = {
  x: 110,
  y: 20,
  width: 1100,
  height: 664,
  radius: 12,
  /** Rahmenbreite oben/seitlich und unten (unten sitzen die Tasten). */
  bezel: 18,
  bezelBottom: 48,
  stand: { neckWidth: 120, neckHeight: 90, footWidth: 440, footHeight: 22 },
  model: { x: 24, width: 360, fontSize: 13, text: 'Monitor mit OSD (generisch)' }
};

/**
 * Anschluss HDMI IN im unteren Rahmen (x relativ zum Gehäuse, vertikal im Rahmen zentriert).
 * Ziel für Verbindungs-Tutorials (data-control und Ziel-Schlüssel `mon-hdmi-in`).
 * UNSICHER: Am echten Monitor sitzen die Buchsen hinten bzw. unten; hier sichtbar vorne gezeichnet.
 */
export const PORT_HDMI_IN = { x: 400, width: 96, height: 24, radius: 4, fontSize: 11, label: 'HDMI IN' };

/** Tasten im unteren Rahmen (rechts), von links nach rechts. */
export const KEYS = {
  width: 50,
  height: 28,
  radius: 6,
  fontSize: 11,
  gap: 10,
  /** Rechter Rand der letzten Taste (Abstand zur Gehäusekante). */
  rightInset: 30,
  items: [
    { key: 'input', label: 'INPUT', ariaLabel: 'Eingang wählen (INPUT)' },
    { key: 'menu', label: 'MENU', ariaLabel: 'Menü (MENU)' },
    { key: 'up', label: '▲', ariaLabel: 'Nach oben / Wert erhöhen' },
    { key: 'down', label: '▼', ariaLabel: 'Nach unten / Wert verringern' },
    { key: 'ok', label: 'OK', ariaLabel: 'Bestätigen (OK)' },
    { key: 'back', label: '↩', ariaLabel: 'Zurück' },
    { key: 'power', label: '⏻', ariaLabel: 'Ein/Aus' }
  ],
  /** Betriebs-LED links neben den Tasten. */
  led: { size: 8, gapToKeys: 18 }
};

/** OSD-Darstellung (Anteile der Bildfläche bzw. Designpixel). */
export const OSD = {
  /** Menü-Fenster: Position/Größe als Anteil der Bildfläche. */
  menu: { left: 0.42, top: 0.2, width: 0.52, height: 0.62 },
  /** Eingangsliste. */
  inputList: { left: 0.68, top: 0.5, width: 0.28, height: 0.4 },
  fontSize: 17,
  titleFontSize: 15,
  bannerFontSize: 20
};

/**
 * Menübaum. type: 'list' (Werte durchschalten) | 'range' (Zahl) | 'info'.
 * key = Parametername in osd.js / Tutorials.
 */
export const MENU = [
  {
    key: 'input', label: 'Eingang', items: [
      { key: 'input', label: 'Eingang', type: 'list', values: ['HDMI 1', 'HDMI 2', 'DisplayPort', 'USB-C'] },
      { key: 'autoInput', label: 'Autom. Erkennung', type: 'list', values: ['Ein', 'Aus'] }
    ]
  },
  {
    key: 'picture', label: 'Bild', items: [
      { key: 'mode', label: 'Bildmodus', type: 'list', values: ['Standard', 'sRGB', 'Rec.709', 'Kino', 'Benutzer'] },
      { key: 'brightness', label: 'Helligkeit', type: 'range', min: 0, max: 100, step: 5 },
      { key: 'contrast', label: 'Kontrast', type: 'range', min: 0, max: 100, step: 5 },
      { key: 'sharpness', label: 'Schärfe', type: 'range', min: 0, max: 10, step: 1 }
    ]
  },
  {
    key: 'color', label: 'Farbe', items: [
      { key: 'colorTemp', label: 'Farbtemperatur', type: 'list', values: ['5000 K', '6500 K', '9300 K', 'Benutzer'] },
      { key: 'gamma', label: 'Gamma', type: 'list', values: ['1.8', '2.2', '2.4', 'BT.1886'] }
    ]
  },
  {
    key: 'display', label: 'Anzeige', items: [
      { key: 'scaling', label: 'Skalierung', type: 'list', values: ['Vollbild', 'Seitenverhältnis', '1:1 Pixel'] },
      { key: 'overscan', label: 'Overscan', type: 'list', values: ['Ein', 'Aus'] },
      { key: 'resolution', label: 'Signal', type: 'info' }
    ]
  },
  {
    key: 'system', label: 'System', items: [
      { key: 'language', label: 'Sprache', type: 'list', values: ['Deutsch', 'English', 'Français'] },
      { key: 'reset', label: 'Zurücksetzen', type: 'info' }
    ]
  }
];

/** Startwerte (Werkseinstellung der Simulation). */
export const DEFAULTS = {
  input: 'HDMI 1',
  autoInput: 'Ein',
  mode: 'Standard',
  brightness: 80,
  contrast: 70,
  sharpness: 5,
  colorTemp: '9300 K',
  gamma: '2.2',
  scaling: 'Vollbild',
  overscan: 'Ein',
  resolution: '1920 × 1080 @ 60 Hz',
  language: 'Deutsch',
  reset: '–'
};

/** Darstellung der Bildwerte auf dem Testbild. */
export const PICTURE = {
  /** Neutralwert für Helligkeit/Kontrast (CSS-Filter 1 = unverändert). */
  neutral: 50,
  /** Wirkung der Abweichung vom Neutralwert auf den CSS-Filter (0..1, 1 = voll). */
  filterStrength: 0.5,
  /** Farbtemperatur → Farbstich-Überlagerung (CSS-Farbe, Deckkraft). */
  tint: { '5000 K': ['#ffb36b', 0.12], '6500 K': ['#ffffff', 0], '9300 K': ['#7fb2ff', 0.14], Benutzer: ['#ffffff', 0] },
  /** Overscan „Ein“ schneidet so viel vom Bildrand ab (Vergrößerung). */
  overscanScale: 1.06,
  /** Skalierung → Bildbreite als Anteil (Quelle 4:3 bei „Seitenverhältnis“, 1:1 kleiner). */
  scalingSize: { Vollbild: [1, 1], Seitenverhältnis: [0.75, 1], '1:1 Pixel': [0.5, 0.5] }
};

/** Simulation. */
export const SIMULATION = {
  /** Einblendung des Eingangsnamens (ms). */
  bannerMs: 1800
};
