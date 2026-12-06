/**
 * quickq20/config.js – Maße und Positionen des Chamsys QuickQ 20.
 *
 * Koordinatensystem: Draufsicht in Designpixeln, Ursprung oben links,
 * 1400 × 800. Alles wird per CSS-Transformation auf den verfügbaren Platz
 * skaliert (js/scaling.js). Keine Maße im Zeichencode.
 *
 * Aufbau laut Produktfotos (chamsyslighting.com/product/quickq-20/) und
 * Datenblatt (QuickQ 20 Specification Sheet):
 *  links  FIXTURES: 20 Multifunktions-Fader in zwei Reihen (1–10, 11–20),
 *         je RGB-LED oben und Bump-Taste unten
 *  oben rechts 9,7″-Touchscreen, links Encoder A/B, rechts Encoder C/D
 *  unten Mitte MODE (FIX, GRP, CUE) und COL MIX (DEF, SNAP, HUE, SAT)
 *  unten rechts PLAYBACK: 10 Playback-Fader mit Bump-Tasten
 *  ganz rechts MASTER: Grand Master, Pause, GO, BLACK OUT
 */
// UNSICHER: Alle Positionen sind aus Produktfotos (Perspektive) geschätzt und
// werden später mit eigenen Fotos justiert.

/** Gehäuse. */
export const CONSOLE = {
  width: 1400,
  height: 800,
  /** Eckenradius des Gehäuses. */
  cornerRadius: 28,
  /** Breite der dunkleren Seitenwangen (Foto: abgerundete Seitenteile). */
  cheekWidth: 26,
  /** Höhe der vorderen Kante. */
  frontLipHeight: 22
};

/** Schriftzüge über dem Touchscreen. */
export const BRANDING = {
  logo: { x: 720, y: 8, width: 160, height: 30, fontSize: 21, text: 'ChamSys' },
  model: { x: 1005, y: 8, width: 160, height: 30, fontSize: 18, text: 'QuickQ 20' }
};

/** Blaue Bereichsrahmen (Foto: dünne blaue Linien mit Beschriftung unten). */
export const FRAME = {
  lineWidth: 2,
  radius: 8,
  labelFontSize: 13,
  labelHeight: 26
};

/** Gemeinsame Tastengröße und -schrift. */
export const KEY = {
  width: 34,
  height: 26,
  radius: 4,
  fontSize: 11,
  /** Beschriftung unter einer Taste (MODE, COL MIX). */
  captionFontSize: 11,
  captionHeight: 16,
  captionGap: 4
};

/** Fader-Bauform (60-mm-Fader laut Datenblatt; hier in Designpixeln). */
export const FADER = {
  /** Breite der Klickfläche. */
  width: 40,
  slotWidth: 6,
  capWidth: 30,
  capHeight: 18
};

/** FIXTURES-Bereich: 2 Reihen × 10 Multifunktions-Fader. */
export const FIXTURES = {
  frame: { x: 40, y: 30, width: 540, height: 740, label: 'FIXTURES' },
  count: 20,
  perRow: 10,
  firstCenterX: 95,
  pitch: 49,
  /** Werte je Reihe (y in Designpixeln). */
  rows: [
    { ledCenterY: 62, numberY: 76, faderY: 100, faderHeight: 230, bumpY: 344 },
    { ledCenterY: 412, numberY: 426, faderY: 450, faderHeight: 230, bumpY: 694 }
  ],
  led: { width: 22, height: 12, radius: 2, color: '#3fc3ff' },
  numberFontSize: 11,
  numberHeight: 14,
  /** Startwert der Fader (0..1). */
  defaultValue: 0
};

/** Touchscreen-Block: Bildschirm mit Encodern A–D. */
export const SCREEN = {
  /** Gehäuserahmen um den Bildschirm. */
  bezel: { x: 705, y: 42, width: 470, height: 358, radius: 12 },
  /** Sichtfläche (9,7″, 4:3). */
  x: 715,
  y: 52,
  width: 450,
  height: 338,
  /** Bereiche im Bildschirm (y relativ zur Sichtfläche, Handbuch "QuickQ Screen User Interface"). */
  navHeight: 20,
  barY: 20,
  barHeight: 24,
  tabsY: 44,
  tabsHeight: 20,
  holdingY: 64,
  holdingHeight: 24,
  layoutY: 88,
  layoutHeight: 182,
  previewY: 270,
  previewHeight: 68,
  /** Fensterebene (Patch, Menü, Cue-Liste) beginnt unter der blauen Leiste. */
  windowY: 44,
  fontSize: 9,
  smallFontSize: 7,
  /** Kleine Bildschirm-Schaltflächen (Clear, Record, Action …). */
  buttonWidth: 46,
  iconWidth: 26,
  buttonGap: 3,
  padding: 4,
  /** Demo-Fixtures im Layout-Fenster (Raster). */
  layoutColumns: 6,
  layoutRows: 2,
  layoutFixtureWidth: 46,
  layoutFixtureHeight: 30,
  layoutGapX: 18,
  layoutGapY: 36,
  /** Playback-Vorschauen (eine pro Playback-Fader). */
  previewCount: 10,
  previewCuesShown: 3
};

/** Encoder neben dem Bildschirm (A/B links, C/D rechts). */
export const SCREEN_ENCODERS = {
  size: 60,
  labelFontSize: 15,
  labelWidth: 20,
  /** Abstand Beschriftung ↔ Encoder-Mitte. */
  labelOffset: 44,
  items: [
    { id: 'a', label: 'A', cx: 655, cy: 140, labelSide: 'left' },
    { id: 'b', label: 'B', cx: 655, cy: 300, labelSide: 'left' },
    { id: 'c', label: 'C', cx: 1225, cy: 140, labelSide: 'right' },
    { id: 'd', label: 'D', cx: 1225, cy: 300, labelSide: 'right' }
  ]
};

/** MODE: Umschaltung der Multifunktions-Fader (Datenblatt: FIX, GRP, CUE). */
export const MODE = {
  frame: { x: 600, y: 420, width: 170, height: 110, label: 'MODE' },
  keyY: 440,
  keys: [
    { id: 'fix', label: 'FIX', centerX: 640 },
    { id: 'grp', label: 'GRP', centerX: 685 },
    { id: 'cue', label: 'CUE', centerX: 730 }
  ]
};

/** COL MIX: Farbsteuerung (Datenblatt: dedizierte Hue/Saturation-Encoder). */
export const COLOUR = {
  frame: { x: 600, y: 540, width: 170, height: 230, label: 'COL MIX' },
  keyY: 560,
  keys: [
    { id: 'def', label: 'DEF', centerX: 640 },
    { id: 'snap', label: 'SNAP', centerX: 730 }
  ],
  encoderY: 650,
  encoderSize: 62,
  encoders: [
    { id: 'hue', label: 'HUE', centerX: 643 },
    { id: 'sat', label: 'SAT', centerX: 727 }
  ],
  captionOffset: 44
};

/** PLAYBACK: 10 Playback-Fader mit Bump-Tasten. */
export const PLAYBACK = {
  frame: { x: 785, y: 420, width: 450, height: 350, label: 'PLAYBACK' },
  count: 10,
  firstCenterX: 823,
  pitch: 42,
  numberY: 428,
  faderY: 450,
  faderHeight: 236,
  bumpY: 700,
  defaultValue: 0
};

/** MASTER: Grand Master, Pause, GO, BLACK OUT. */
export const MASTER = {
  frame: { x: 1250, y: 420, width: 120, height: 350, label: 'MASTER' },
  title: { x: 1254, y: 426, width: 112, height: 16, fontSize: 10, text: 'GRAND MASTER' },
  fader: { centerX: 1330, y: 448, height: 236, value: 1 },
  /** Skala neben dem Grand Master (Foto: 100 … 0). */
  scale: { x: 1290, width: 18, fontSize: 9, steps: [100, 75, 50, 25, 0] },
  pause: { x: 1256, y: 640, label: '❚❚' },
  go: { x: 1256, y: 700, label: '▶' },
  blackout: { x: 1316, y: 700, label: '', caption: 'BLACK OUT' },
  captionFontSize: 9,
  captionHeight: 16
};
