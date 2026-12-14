/**
 * eb-projector/config.js – Maße, Positionen und Texte des Beamers
 * (Referenz: typischer Epson-Projektor der EB-Serie, z. B. EB-W/EB-X/EB-FH)
 * mit Leinwand und Fernbedienung.
 *
 * Koordinatensystem: Designpixel, Ursprung oben links, 1320 × 940. Alles wird
 * per CSS-Transformation auf den verfügbaren Platz skaliert (js/scaling.js).
 * Keine Maße im Zeichencode (projector.js / projection.js).
 *
 * Aufbau laut Epson-Bedienungsanleitungen der EB-Serie („Teile und
 * Funktionen“: Bedienfeld, Fernbedienung, Fokusring, Zoomring,
 * H-Keystone-Regler, Anzeigen) und Produktfotos:
 *  oben     Leinwand mit Projektionsbild
 *  unten    Projektor in Draufsicht: Objektiv mit Fokus- und Zoomring,
 *           H-Keystone-Schieber, Bedienfeld (Power, Source Search, Menu,
 *           Esc, Pfeile/Enter – ▲/▼ = vertikale Trapezkorrektur), Anzeigen
 *  rechts   Fernbedienung
 * Bereiche im Projektor bzw. in der Fernbedienung sind relativ zu deren
 * linker oberer Ecke.
 */
// UNSICHER: Eigene, vereinfachte Nachzeichnung; Tastenanordnung je nach Modell
// unterschiedlich, kein bestimmtes Modell maßstabsgetreu.

/** Gesamte Zeichenfläche. */
export const DESIGN = { width: 1320, height: 940 };

/** Leinwand (Projektionsfläche) oben. */
export const SCREEN = {
  x: 300,
  y: 20,
  width: 720,
  height: 405,
  /** Rahmen der Leinwand (Designpixel). */
  border: 8,
  caption: { text: 'Leinwand', fontSize: 12, height: 16, gap: 4 }
};

/** Darstellung des Projektionsbilds (Verzerrung, Unschärfe, Größe). */
export const PROJECTION = {
  /** Perspektive für die Trapez-Darstellung (CSS perspective, Designpixel). */
  perspectivePx: 900,
  /** Neigung bei voller Trapezverzerrung (Wert ±1). */
  maxRotateXDeg: 22,
  maxRotateYDeg: 20,
  /** Unschärfe bei maximal verstelltem Fokus (Wert 1). */
  maxBlurPx: 6,
  /** Bildgröße bei Zoom 0 (Anteil der Leinwand); Zoom 1 = volle Leinwand. */
  minScale: 0.7,
  /** Schrift von Meldungen/Menüs auf der Leinwand. */
  messageFontSize: 22,
  menuFontSize: 16,
  /** Quellen der Quellensuche (Reihenfolge). */
  sources: ['HDMI', 'Computer', 'USB', 'LAN'],
  /** Seitenverhältnisse (Taste Aspect). */
  aspects: ['Auto', 'Normal', '16:9', 'Voll', 'Zoom'],
  /** Seitenverhältnis → Bildbreite als Anteil der Leinwand (Darstellung). */
  aspectWidth: { Auto: 1, Normal: 0.75, '16:9': 1, Voll: 1, Zoom: 1 }
};

/** Projektor-Gehäuse (Draufsicht, Objektiv zeigt nach oben zur Leinwand). */
export const BODY = {
  x: 340,
  y: 560,
  width: 640,
  height: 330,
  radius: 34,
  model: { x: 34, y: 286, width: 220, height: 26, fontSize: 16, text: 'Epson EB (Referenz)' },
  /** Lüftungsschlitze links. */
  vents: { x: 34, y: 60, width: 170, height: 200, radius: 10 }
};

/** Objektiv: Tubus ragt vorne aus dem Gehäuse, darauf Fokus- (vorn) und Zoomring. */
export const LENS = {
  /** Tubus (Projektor-Koordinaten; negative y = vor dem Gehäuse). */
  barrel: { x: 245, y: -60, width: 150, height: 110, radius: 12 },
  /** Fokusring vorne am Tubus. */
  focusRing: { x: 251, y: -54, width: 138, height: 30, radius: 8 },
  /** Zoomring dahinter. */
  zoomRing: { x: 259, y: -18, width: 122, height: 26, radius: 8 },
  ringCaptionFontSize: 11,
  /** Beschriftung links neben den Ringen. */
  captionWidth: 70,
  captionGap: 8,
  /** Startwerte der Simulation (0..1): Schärfe bei focusSharp. */
  focusStart: 0.25,
  focusSharp: 0.5,
  zoomStart: 0.4,
  /** Lichtkegel vom Objektiv zur Leinwand. */
  beamOpacity: 0.12
};

/** H-Keystone-Schieber oben rechts neben dem Objektiv. */
export const H_KEYSTONE = {
  x: 430,
  y: 22,
  width: 170,
  height: 22,
  knobWidth: 34,
  caption: { text: 'H-KEYSTONE', fontSize: 11, height: 14, gap: 4 },
  start: 0.45
};

/** Bedienfeld oben auf dem Gehäuse (Projektor-Koordinaten). */
export const CONTROL_PANEL = {
  frame: { x: 250, y: 110, width: 370, height: 200, radius: 14 },
  key: { width: 96, height: 30, radius: 6, fontSize: 11 },
  arrow: { size: 34, radius: 6, fontSize: 14 },
  power: { x: 272, y: 140, size: 50, fontSize: 20 },
  sourceSearch: { x: 372, y: 132 },
  menu: { x: 372, y: 172 },
  esc: { x: 372, y: 212 },
  /** Mittelpunkt des Pfeilkreuzes (Enter in der Mitte). */
  pad: { cx: 540, cy: 190, pitch: 40 },
  /** Anzeigen (LEDs) mit Beschriftung. */
  leds: [
    { key: 'power', label: 'POWER', cx: 280, cy: 236 },
    { key: 'status', label: 'STATUS', cx: 280, cy: 262 },
    { key: 'lamp', label: 'LAMP', cx: 280, cy: 288 }
  ],
  ledSize: 10,
  ledCaption: { offsetX: 12, width: 60, height: 14, fontSize: 10 }
};

/** Fernbedienung rechts. */
export const REMOTE = {
  x: 1070,
  y: 420,
  width: 200,
  height: 440,
  radius: 40,
  key: { width: 52, height: 30, radius: 8, fontSize: 10 },
  /** Spalten-Mittelpunkte (Fernbedienungs-Koordinaten). */
  columns: [42, 100, 158],
  caption: { text: 'Fernbedienung', fontSize: 11, height: 14, y: 410 },
  /** Tasten: Spalte, Zeile (y), Beschriftung, Schlüssel; span = Breite in Spalten. */
  keys: [
    { key: 'power', label: '⏻', column: 0, y: 24, variant: 'power' },
    { key: 'source-search', label: 'Source Search', column: 1, y: 24, span: 2 },
    { key: 'computer', label: 'Computer', column: 0, y: 70 },
    { key: 'hdmi', label: 'HDMI', column: 1, y: 70 },
    { key: 'usb', label: 'USB', column: 2, y: 70 },
    { key: 'menu', label: 'Menu', column: 0, y: 122 },
    { key: 'up', label: '▲', column: 1, y: 122 },
    { key: 'esc', label: 'Esc', column: 2, y: 122 },
    { key: 'left', label: '◀', column: 0, y: 160 },
    { key: 'enter', label: '⏎', column: 1, y: 160 },
    { key: 'right', label: '▶', column: 2, y: 160 },
    { key: 'aspect', label: 'Aspect', column: 0, y: 198 },
    { key: 'down', label: '▼', column: 1, y: 198 },
    { key: 'color-mode', label: 'Color Mode', column: 2, y: 198 },
    { key: 'av-mute', label: 'A/V Mute', column: 0, y: 250 },
    { key: 'freeze', label: 'Freeze', column: 1, y: 250 },
    { key: 'vol-down', label: 'Vol −', column: 0, y: 302 },
    { key: 'vol-up', label: 'Vol +', column: 1, y: 302 },
    { key: 'zoom-out', label: 'E-Zoom −', column: 0, y: 354 },
    { key: 'zoom-in', label: 'E-Zoom +', column: 1, y: 354 }
  ],
  /** Lücke zwischen zwei Spalten bei span > 1. */
  gap: 6
};

/** Simulation: Aufwärmen, Abkühlen, Schrittweiten. */
export const SIMULATION = {
  /** Aufwärmzeit in der Simulation (echte Geräte: etwa 30 s). */
  warmupMs: 2500,
  /** Abkühlzeit in der Simulation. */
  cooldownMs: 2500,
  /** Meldungen (Quellensuche, Keystone) verschwinden nach … */
  messageMs: 1800,
  /** Vertikale Trapezkorrektur: Schritt je Tastendruck und Startwert (−1..1). */
  keystoneStep: 0.1,
  keystoneVStart: 0.5,
  /** Zweiter Power-Druck zum Ausschalten muss innerhalb dieser Zeit kommen. */
  powerConfirmMs: 4000
};

/** Erklärungen links neben der Leinwand. */
export const INFO = {
  x: 24,
  y: 40,
  width: 260,
  fontSize: 13,
  lineHeight: 22,
  lines: [
    'Beamer (Epson EB-Serie, Referenz)',
    'Fokus- und Zoomring: ziehen.',
    'H-Keystone: Schieber ziehen.',
    '▲/▼ am Gerät: vertikale',
    'Trapezkorrektur.'
  ]
};

/**
 * Anschluss HDMI IN (Projektor-Koordinaten, links oben neben den Lüftungsschlitzen).
 * Ziel für Verbindungs-Tutorials (data-control `eb-hdmi-in`, Ziel-Schlüssel `eb-hdmi-in`).
 * UNSICHER: Am echten Gerät sitzt das Anschlussfeld je nach Modell an Rück- oder Seitenwand.
 */
export const PORT_HDMI_IN = { x: 34, y: 20, width: 110, height: 24, radius: 4, fontSize: 11, label: 'HDMI IN' };
