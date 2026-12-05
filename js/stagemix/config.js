/**
 * stagemix/config.js – Positionen und Konstanten der StageMix-Ansicht
 * (Mixer Window) auf einem generischen Tablet.
 *
 * Koordinaten: Design-Pixel im Bildschirm des Tablets (SCREEN.width x
 * SCREEN.height = 1024 x 768, iPad quer). Abgemessen am Screenshot des
 * „Mixer“-Fensters im QL StageMix V6 User Guide (Kap. 4.0, S. 14) und am
 * Master-Bank-Screenshot (Kap. 4.9, S. 18).
 * Unsichere Werte: `// ANNAHME:` (bewusste Entscheidung ohne Beleg) bzw.
 * `// UNSICHER:` (Wert geschätzt).
 */

/** Bildschirm (iPad quer, logische Punkte). */
export const SCREEN = { width: 1024, height: 768 };

/**
 * Generischer Tablet-Rahmen (keine Apple-Grafik).
 * ANNAHME: Rahmenbreite und Eckenradius frei gewählt, ähnlich aktuellen Tablets.
 */
export const TABLET = {
  bezel: 44,
  cornerRadius: 46,
  screenCornerRadius: 10,
  /** Frontkamera mittig am linken Rand (Querformat). */
  camera: { offsetX: 22, radius: 5 }
};
export const DEVICE = {
  width: SCREEN.width + TABLET.bezel * 2,
  height: SCREEN.height + TABLET.bezel * 2
};

/** Navigation/Meter Bridge oben (User Guide 4.0). */
export const METER_BRIDGE = {
  height: 158,
  /** Feld "CURRENT SCENE" links oben. */
  scene: {
    x: 10, y: 22, width: 140,
    titleY: 42, titleFontSize: 12,
    numberY: 88, numberFontSize: 42,
    nameY: 135, nameFontSize: 17,
    badge: { x: 122, y: 92, size: 16 },
    number: '001', name: 'Introduction'
  },
  /** Meter-Blöcke: Oberkante, Höhe des Meterfeldes, Beschriftung darunter. */
  blockTop: 30,
  blockHeight: 100,
  blockLabelY: 142,
  blockLabelFontSize: 12,
  blockWidth: 72,
  blockMeterInset: 6,
  /**
   * ANNAHME: Beim QL1 entfallen die Layer-Tasten [CH 1-32]/[CH 33-64]
   * (User Guide 4.2). Die Blöcke werden deshalb gleichmäßig zwischen
   * firstBlockX und lastBlockRight verteilt; die genaue Anordnung in der
   * App mit QL1 ist nicht belegt.
   */
  firstBlockX: 162,
  lastBlockRight: 1016,
  /** Master-Block ist schmaler (wenige Meter). */
  masterBlockWidth: 56
};

/**
 * Bänke für das QL1 (32 Mono-, 8 Stereo-Eingänge, 16 MIX, 8 MATRIX).
 * Die Kanal-IDs sind StageMix-intern; model.js ordnet CH1–CH16 und die
 * Master-Kanäle dem gemeinsamen Zustand der Konsole zu.
 */
export const BANKS = [
  { id: 'ch1-8', label: 'CH 1-8', prefix: 'CH', first: 1 },
  { id: 'ch9-16', label: 'CH 9-16', prefix: 'CH', first: 9 },
  { id: 'ch17-24', label: 'CH 17-24', prefix: 'CH', first: 17 },
  { id: 'ch25-32', label: 'CH 25-32', prefix: 'CH', first: 25 },
  { id: 'st1-8', label: 'ST 1-8', prefix: 'ST', first: 1 },
  { id: 'mix1-8', label: 'Mix 1-8', prefix: 'MX', first: 1 },
  { id: 'mix9-16', label: 'Mix 9-16', prefix: 'MX', first: 9 },
  { id: 'mt1-8', label: 'MT 1-8', prefix: 'MT', first: 1 },
  { id: 'master', label: 'Master', master: true }
];
export const CHANNELS_PER_BANK = 8;
export const DEFAULT_BANK = 'ch1-8';

/** Master-Bank (User Guide 4.9): Stereo (L/R-Meter), Mono, Monitor. */
export const MASTER_CHANNELS = [
  { id: 'ST', name: 'ST L/R', capLabel: 'ST', stereoMeter: true, capColor: 'red' },
  { id: 'MONO', name: 'MONO', capLabel: 'Mono', capColor: 'red' },
  { id: 'MON', name: 'Monitor', capLabel: 'Moni', noCue: true }
];

/** Linke Navigationsspalte (Buttons, y = Mittelpunkt). */
export const NAV = {
  x: 20, width: 125, buttonHeight: 24, fontSize: 11,
  /** EQ-Auswahl mit Pfeilen ganz oben. */
  selector: { cy: 187, label: 'EQ', options: ['EQ', 'PAN', 'DYNA'] },
  buttons: [
    { id: 'setup', label: 'SETUP', cy: 234 },
    { id: 'cue-clear', label: 'CUE CLEAR', cy: 279 },
    { id: 'outports', label: 'OUTPORTS', cy: 324 },
    { id: 'utility', label: 'UTILITY', cy: 366 },
    { id: 'rack', label: 'RACK', cy: 411 },
    // ANNAHME: untere Buttons leicht zusammengerückt, damit LONG FADERS
    // vollständig in 768 pt passt (im Screenshot am Rand angeschnitten).
    { id: 'sends-on-faders', label: 'SENDS ON\nFADERS', cy: 562, height: 56 },
    { id: 'dca-1-8', label: 'DCA 1-8', cy: 622 },
    { id: 'dca-9-16', label: 'DCA 9-16', cy: 662 },
    { id: 'gain', label: 'GAIN', cy: 702 },
    { id: 'long-faders', label: 'LONG FADERS', cy: 742 }
  ]
};

/** Kanalzüge (8 pro Bank) rechts neben der Navigation. */
export const STRIP = {
  firstX: 155,
  /** Kanalbreite = (SCREEN.width - firstX) / CHANNELS_PER_BANK. */
  get pitch() { return (SCREEN.width - this.firstX) / CHANNELS_PER_BANK; },
  top: 160,
  eq: { top: 170, height: 72, inset: 6, gridDivisions: 6 },
  cue: { cy: 282, width: 80, height: 22 },
  on: { cy: 328, width: 80, height: 22 },
  dividerY: 352,
  /** Fader: Weg von +10 dB (oben) bis -∞ (unten). */
  fader: {
    trackTop: 372, trackBottom: 738, trackWidth: 8,
    /** Schlitz rechts von der Mitte (Screenshot), Meter links davon. */
    trackOffsetX: 18,
    capWidth: 42, capHeight: 76, capLabelFontSize: 11,
    /** Skalenstriche rechts neben dem Schlitz. */
    tickOffsetX: 16, tickLength: 9
  },
  meter: { offsetX: -30, width: 6, top: 420 },
  /** Großer, blasser Kanalname senkrecht unten (Screenshot). */
  /** offsetX: linke Kante des gedrehten Textes; Zeilenhöhe ragt nach rechts und muss im Kanalzug bleiben. */
  watermark: { offsetX: 14, bottom: 735, fontSize: 30 },
  nameRow: { top: 748, height: 18, colorBarHeight: 3, fontSize: 10, inset: 4 }
};

/**
 * Fader-Skalenmarken (Anteil des Weges). Es wird die Kennlinie der
 * Konsolen-Fader wiederverwendet (components/fader.js).
 */
// ANNAHME: StageMix verwendet dieselbe Faderkennlinie wie die Konsole.
export const SCALE_MARK_DB = [10, 0, -10, -20, -30, -40, -60];

/** Demo-Inhalte für Kanäle, die nicht mit der Konsole gekoppelt sind. */
export const DEMO = {
  /** Namen wie im Screenshot (Bank CH 17-24) als Beispiel. */
  names: { CH17: 'Vocal', CH18: 'Back Vox', CH19: 'StringsL', CH20: 'StringsR', CH21: 'Alto Sax', CH22: 'Tenor', CH23: 'Keys L', CH24: 'Keys R' },
  colors: ['red', 'red', 'green', 'green', 'blue', 'blue', 'orange', 'orange'],
  /** Simulierter Meterpegel = Fader minus Abstand (dB); kein echtes Audio. */
  meterOffsetDb: 12,
  /**
   * Feste Pegelunterschiede je Kanalposition (dB), damit die Meter wie im
   * Screenshot unterschiedlich hoch stehen.
   */
  // ANNAHME: Rein dekorative Demo-Pegel; die App erhält kein Audiosignal.
  meterVariationDb: [0, -7, -3, -10, -1, -14, -5, -9],
  defaultDb: 0
};
