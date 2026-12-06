/**
 * mq250m/config.js – Maße und Positionen des Chamsys MagicQ MQ250M.
 *
 * Koordinatensystem: Draufsicht in Designpixeln, Ursprung oben links,
 * 1400 × 920. Oben das aufgeklappte Display-Gehäuse (15″-Touchscreen,
 * 4 Encoder, 5″-Attribut-Display), darunter das Pult.
 *
 * Aufbau laut Produktfotos (chamsyslighting.com/product/magicq-mq250m-stadium-console/),
 * Spec Sheet (8 Attribut-Encoder, Intensity-Rad, 10 Motorfader, 10 Encoder-
 * Playbacks, Dual-Crossfader) und MagicQ-Handbuch "Motorisation and
 * Customisation" (Fader-Playback: Motorfader, FLASH, GO, PAUSE, S;
 * Encoder-Playback: Encoder mit Taste und FLASH).
 */
// UNSICHER: Positionen aus Produktfotos (Perspektive) geschätzt; werden später
// mit eigenen Fotos justiert. Kleine Zusatzbeschriftungen über Tasten
// (MIN, MAX, FXT, N/P, POSLEFT …) sind weggelassen.

/** Gesamtfläche. */
export const CONSOLE = {
  width: 1400,
  height: 920
};

/** Aufgeklapptes Display-Gehäuse. */
export const HOUSING = {
  x: 110, y: 10, width: 1180, height: 380, radius: 14,
  /** Scharnierleiste zwischen Gehäuse und Pult. */
  hinge: { x: 150, y: 384, width: 1100, height: 18 }
};

/** 15″-Multitouch-Display (Sichtfläche) und Bereiche darin. */
export const SCREEN = {
  x: 140, y: 30, width: 640, height: 340,
  fontSize: 9,
  smallFontSize: 7,
  /** Linke Werkzeugspalte (Fensterwahl). */
  toolbarWidth: 34,
  toolbarItems: 7,
  /** Soft-Button-Zeile oben. */
  softRowHeight: 32,
  softButtons: 8,
  /** Statuszeile mit Befehlszeile unten. */
  statusHeight: 30,
  /** Raster der Demo-Fenster (Group / Execute). */
  groupColumns: 6,
  groupRows: 4,
  executeColumns: 5,
  executeRows: 4,
  padding: 4,
  gap: 3
};

/** Encoder rechts neben dem 15″-Display (4 der 8 Attribut-Encoder). */
export const SCREEN_ENCODERS = {
  centerX: 832,
  size: 44,
  centerYs: [80, 160, 240, 320],
  /** Blaue LED links neben jedem Encoder (Foto). */
  led: { offsetX: -34, width: 6, height: 10, radius: 3, color: '#2a9dff' }
};

/** Schriftzug und Laufwerksschacht im Gehäuse, 5″-Attribut-Display. */
export const HOUSING_PARTS = {
  logo: { x: 960, y: 34, width: 220, height: 34, fontSize: 24, text: 'ChamSys' },
  slot: { x: 960, y: 100, width: 220, height: 40, radius: 4 },
  attributeDisplay: { x: 945, y: 180, width: 250, height: 150, radius: 6, columns: 4, rows: 2, fontSize: 9 }
};

/** Pult (unterer Teil). */
export const DECK = {
  x: 0, y: 400, width: 1400, height: 510, radius: 24,
  frontLipHeight: 20,
  logo: { x: 600, y: 401, width: 140, height: 20, fontSize: 14, text: 'ChamSys' },
  model: { x: 1130, y: 406, width: 190, height: 20, fontSize: 12, text: 'MagicQ MQ250M' }
};

/** Gemeinsame Tasten-Optik. */
export const KEY = {
  radius: 4,
  fontSize: 8,
  smallFontSize: 7,
  captionFontSize: 8,
  captionHeight: 14
};

/** Linke Tastenspalte (Seiten der Encoder-/Fader-Playbacks, ADD SWAP, GOTO, TAP). */
export const LEFT_COLUMN = {
  x: 28, width: 50, height: 30,
  captions: [
    { text: 'ENCODER PLAYBACKS', y: 420 },
    { text: 'FADER PLAYBACKS', y: 612 }
  ],
  keys: [
    { id: 'enc-next-page', label: 'NEXT PAGE', y: 438 },
    { id: 'enc-prev-page', label: 'PREV PAGE', y: 474 },
    { id: 'fader-next-page', label: 'NEXT PAGE', y: 540 },
    { id: 'fader-prev-page', label: 'PREV PAGE', y: 576 },
    { id: 'add-swap', label: 'ADD SWAP', y: 770 },
    { id: 'goto', label: 'GOTO', y: 806 },
    { id: 'tap', label: 'TAP', y: 842 }
  ]
};

/** 10 Playbacks (je Encoder-Playback oben und Fader-Playback darunter). */
export const PLAYBACKS = {
  count: 10,
  groupSize: 5,
  firstCenterX: 125,
  pitch: 46,
  groupGap: 22,
  /** RGB-Beleuchtung je Playback (Foto: Fader-Schlitze/Encoder farbig). */
  colors: ['#ff4d5e', '#29d3ff', '#3a8bff', '#2ee6d6', '#ff6fb1', '#ffc533', '#ff5ea8', '#38b6ff', '#f2e94e', '#4ee06a'],
  encoder: { centerY: 440, size: 32 },
  encoderFlash: { y: 464, width: 38, height: 20 },
  keyWidth: 40,
  keyHeight: 28,
  /** Tastenreihen über dem Fader (Handbuch: S, GO, PAUSE). */
  rows: [
    { id: 's', label: 'S', y: 500 },
    { id: 'go', label: '▶', y: 536 },
    { id: 'pause', label: '❚❚', y: 572 }
  ],
  fader: { y: 620, height: 210, width: 40, slotWidth: 8, capWidth: 34, capHeight: 22, value: 0 },
  /** Skala zwischen den beiden Fünfergruppen. */
  scale: { width: 22, fontSize: 8, steps: [100, 50, 0] },
  flash: { y: 846 }
};

/** Crossfade-Bereich: Tasten ◀◀ ▶▶, zwei 100-mm-Crossfader, PAUSE und großes GO. */
export const CROSSFADE = {
  keys: [
    { id: 'bwd', label: '◀◀', x: 622, y: 426 },
    { id: 'fwd', label: '▶▶', x: 676, y: 426 }
  ],
  keyWidth: 46,
  keyHeight: 28,
  caption: { x: 610, y: 458, width: 120, text: 'CROSS FADE' },
  faders: [
    { id: 'a', centerX: 648 },
    { id: 'b', centerX: 702 }
  ],
  fader: { y: 480, height: 250, width: 44, slotWidth: 8, capWidth: 38, capHeight: 24, value: 0 },
  pause: { x: 620, y: 750, width: 112, height: 40, label: '❚❚', fontSize: 16 },
  go: { x: 620, y: 802, width: 112, height: 62, label: '▶', fontSize: 28 }
};

/** Vier große Attribut-Encoder auf dem Pult, dazwischen NEXT HEAD / PREV HEAD. */
export const DECK_ENCODERS = {
  centerY: 452,
  size: 62,
  centerXs: [800, 880, 1066, 1146],
  ringColor: '#2a9dff',
  headKeys: [
    { id: 'next-head', label: 'NEXT HEAD', x: 926 },
    { id: 'prev-head', label: 'PREV HEAD', x: 974 }
  ],
  headKeyY: 438,
  headKeyWidth: 44,
  headKeyHeight: 28
};

/** Programmer-Tastenfeld: Blöcke mit Ursprung, Raster und Tastenreihen. */
export const PROGRAMMER = {
  keyWidth: 42,
  keyHeight: 31,
  pitchX: 48,
  pitchY: 37,
  caption: { x: 960, y: 868, width: 180, text: 'PROGRAMMER' },
  blocks: [
    // Reihe 1
    { x: 770, y: 500, rows: [
      [['odd-even', 'ODD EVEN'], ['single', 'SINGLE'], ['pair', 'PAIR'], ['all', 'ALL']],
      [['fan', 'FAN'], ['highlight', 'HIGH LIGHT'], ['mirror', 'MIRROR'], ['locate', 'LOCATE']]
    ] },
    { x: 982, y: 500, rows: [
      [['rel', 'REL'], ['select', 'SELECT'], ['clear', 'CLEAR']],
      [['shift', 'SHIFT'], ['blind', 'BLIND'], ['backspace', '⟵']]
    ] },
    { x: 1146, y: 500, rows: [
      [['undo', 'UNDO'], ['remove', 'REMOVE'], ['move', 'MOVE'], ['copy', 'COPY']],
      [['set', 'SET'], ['inc', 'INC'], ['update', 'UPDATE'], ['record', 'RECORD']]
    ] },
    // Reihe 2 (Fenster-Tasten)
    { x: 770, y: 590, rows: [
      [['prog', 'PROG'], ['out', 'OUT'], ['setup', 'SETUP'], ['patch', 'PATCH']],
      [['media', 'MEDIA'], ['exec', 'EXEC'], ['stack-store', 'STACK STORE'], ['cue-store', 'CUE STORE']]
    ] },
    { x: 982, y: 590, rows: [
      [['group', 'GROUP'], ['int', 'INT'], ['fx', 'FX']],
      [['pos', 'POS'], ['colour', 'COLOUR'], ['beam', 'BEAM']]
    ] },
    // Reihe 3
    { x: 770, y: 680, rows: [
      [['page', 'PAGE'], ['cue-stack', 'CUE STACK'], ['cue', 'CUE'], ['playback', 'PLAY BACK']],
      [['vis', 'VIS'], ['plot', 'PLOT'], ['macro', 'MACRO'], ['help', 'HELP']],
      [['f1', 'F1'], ['f2', 'F2'], ['f3', 'F3'], ['timeline', 'TIME LINE']]
    ] },
    { x: 982, y: 680, rows: [
      [['alt', 'ALT'], ['head', 'HEAD'], ['time', 'TIME']],
      [['ctrl', 'CTRL'], ['up', '↑'], ['close', 'CLOSE']],
      [['left', '←'], ['down', '↓'], ['right', '→']]
    ] },
    // Zahlenfeld (Keypad); [id, Beschriftung, Spaltenbreite in Tasten]
    { x: 1146, y: 590, keypad: true, rows: [
      [['thru', 'THRU'], ['slash', '/'], ['times', '*'], ['minus', '−']],
      [['num-7', '7'], ['num-8', '8'], ['num-9', '9'], ['plus', '+']],
      [['num-4', '4'], ['num-5', '5'], ['num-6', '6'], ['full', 'FULL']],
      [['num-1', '1'], ['num-2', '2'], ['num-3', '3'], ['at', '@']],
      [['num-0', '0'], ['dot', '.'], ['enter', 'ENTER', 2]]
    ] }
  ]
};

/** Zeichen, die eine Keypad-Taste in die Befehlszeile schreibt. */
export const KEYPAD_TEXT = {
  thru: ' THRU ', slash: ' / ', times: ' * ', minus: ' - ', plus: ' + ', full: ' FULL', at: ' @ ', dot: '.',
  'num-0': '0', 'num-1': '1', 'num-2': '2', 'num-3': '3', 'num-4': '4',
  'num-5': '5', 'num-6': '6', 'num-7': '7', 'num-8': '8', 'num-9': '9'
};

/** Rechte Spalte: DBO, Grand Master, Intensity-Rad. */
export const MASTER = {
  dbo: { x: 1344, y: 420, width: 42, height: 26, label: 'DBO' },
  fader: { centerX: 1365, y: 456, height: 196, width: 36, slotWidth: 8, capWidth: 30, capHeight: 20, value: 1, trackColor: '#2a9dff' },
  caption: { x: 1336, y: 666, width: 58, text: 'INTENSITY' },
  wheel: { x: 1346, y: 684, width: 38, height: 92 }
};
