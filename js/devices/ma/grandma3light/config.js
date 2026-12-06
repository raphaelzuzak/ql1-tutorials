/**
 * grandma3light/config.js – Maße und Positionen des MA Lighting grandMA3 light.
 *
 * Koordinatensystem: Draufsicht in Designpixeln, Ursprung oben links,
 * 1400 × 1080 (inkl. Freiraum unten). Oben der Monitorflügel mit Screen 1 + 2 (je 15,6″), darunter
 * die Letterbox-Screens 9 (Executor, links) und 8 (Encoder, rechts), dann das
 * Pult: Executor-Bereich (3 Sektionen × 5 Spalten), Master-Bereich,
 * Command-Bereich mit 5 Dual-Encodern, Command Screens 7 (links) und 6
 * (rechts), Xkeys, Command-Tasten, Zahlenfeld und Level Wheel.
 *
 * Quellen: grandMA3 User Manual 2.5 – Device Overview » grandMA3 consoles »
 * grandMA3 light (Draufsicht mit Callouts, help.malighting.com/grandMA3/2.5/
 * HTML/do_console_light.html), Screen Allocation (Bildschirmgrößen),
 * Control Elements (Executor, Master, Dual Encoder, Level Wheel, Grand
 * Master), Keys (Tastennamen); Produktseite malighting.com (41 Encoder,
 * 5 Dual-Encoder, 15 × 60-mm-Fader, 2 × 100-mm-A/B-Fader, 16 Xkeys).
 */
// UNSICHER: Alle Positionen sind aus der Callout-Zeichnung des Handbuchs
// abgemessen (nicht vermaßt) und werden später mit Fotos justiert. Die
// Bildschirme sind größer gezeichnet als in der Draufsicht (dort perspektivisch
// verkürzt), damit sie bedienbar sind.

/** Gesamtfläche. */
export const CONSOLE = {
  width: 1400,
  /**
   * Pult reicht bis y = 1010; darunter Freiraum, damit die Zoom-Leiste
   * (unten rechts über der Ansicht, js/layout.js) in der Gesamtansicht die
   * untere Tastenreihe (Store, Please, Clear, Full) nicht verdeckt.
   */
  height: 1080
};

/** Gemeinsame Tasten-Optik und Beschriftungen. */
export const KEY = {
  radius: 4,
  fontSize: 8,
  smallFontSize: 7,
  captionFontSize: 9,
  captionHeight: 14
};

/** Monitorflügel mit Screen 1 (links) und Screen 2 (rechts). */
export const WING = {
  x: 40, y: 0, width: 1320, height: 372, radius: 12,
  /** Seitliche Griffe/Scharniere (Zeichnung: Ohren links und rechts). */
  ears: { width: 26, height: 150, y: 120, radius: 8 }
};

/** Screen 1 und 2 (je 1920 × 1080, 16:9). */
export const SCREENS = {
  width: 600, height: 338, y: 17,
  xs: [80, 720],
  fontSize: 9,
  smallFontSize: 7,
  /** Titel-/Steuerleiste oben (Control Bar). */
  barHeight: 22,
  /** View Bar rechts (Ansichtswahl). */
  viewBarWidth: 46,
  viewBarItems: 8,
  /** Encoder Bar unten auf Screen 1 (mit Befehlszeile darunter). */
  encoderBarHeight: 36,
  commandHeight: 20,
  padding: 4,
  gap: 3,
  /** Fixture Sheet (Screen 1, Demo-Raster). */
  sheetColumns: 6,
  sheetRows: 6,
  /** Pools auf Screen 2: Spalten pro Pool-Zeile. */
  poolColumns: 8
};

/** Letterbox-Screens (je 1280 × 242): 9 = Executor (links), 8 = Encoder (rechts). */
export const LETTERBOX = {
  y: 384, height: 112, width: 592,
  executor: { x: 36 },
  encoder: { x: 724 },
  fontSize: 9
};

/** Pult (unterer Teil). */
export const DECK = {
  x: 10, y: 376, width: 1380, height: 634, radius: 18,
  frontLipHeight: 30,
  /** Oberkante des Bedienfelds (unter den Letterbox-Screens). */
  panelY: 506,
  logo: { x: 640, y: 983, width: 80, height: 22, fontSize: 16, text: 'MA' },
  model: { x: 1170, y: 987, width: 200, height: 14, fontSize: 9, text: 'grandMA3 light' }
};

/**
 * Executor-Bereich: 3 Sektionen × 5 Spalten. Von unten: 1xx (Taste),
 * 2xx (Taste + 60-mm-Fader darüber), 3xx (Taste + Knob), 4xx (Taste + Knob).
 * Tasten tragen 1–4 waagrechte Striche (Handbuch "Executor Elements").
 */
export const EXECUTORS = {
  firstX: 38,
  pitch: 34,
  sectionGap: 14,
  columnsPerSection: 5,
  sections: 3,
  keyWidth: 30,
  keyHeight: 24,
  knobSize: 18,
  /** Reihen von oben nach unten. */
  rows: [
    { bank: 4, knobY: 540, keyY: 556 },
    { bank: 3, knobY: 610, keyY: 626 },
    { bank: 2, keyY: 892, fader: { y: 676, height: 196, width: 26, slotWidth: 6, capWidth: 20, capHeight: 26 } },
    { bank: 1, keyY: 932 }
  ],
  /** Lichtleiter-Farbe der Fader (RGB, Demo). */
  faderColor: '#d9a33a',
  /** Strichsymbol je Reihe. */
  bankSymbols: { 1: '—', 2: '=', 3: '≡', 4: '☰' }
};

/** Master-Bereich: Master-Knobs/-Tasten 1+2, Master-Fader 1+2 (100 mm), Pause/Go−/Go+ [large]. */
export const MASTER = {
  centerXs: [604, 642],
  knob: { y: 540, size: 18 },
  keys: { y: 556, width: 30, height: 24, labels: ['I', 'II'] },
  fader: { y: 600, height: 230, width: 30, slotWidth: 7, capWidth: 24, capHeight: 30, values: [1, 0] },
  large: { x: 590, width: 66, height: 32, keys: [
    { id: 'pause', label: 'Pause', y: 850 },
    { id: 'go-minus', label: 'Go−', y: 890 },
    { id: 'go-plus', label: 'Go+', y: 930 }
  ] },
  /** Beschriftung unter den Master-Fadern (1 = Master, 2 = Crossfade der gewählten Sequenz). */
  captions: [{ text: 'MASTER', x: 586, y: 834, width: 74 }]
};

/** Command-Bereich: kleine Tasten (Größe), einzelne Positionen in den Blöcken unten. */
export const CMD_KEY = { width: 32, height: 26, pitchX: 38, pitchY: 32 };

/** 5 Dual-Encoder (innerer + äußerer Ring) mit Taste links unten. */
export const DUAL_ENCODERS = {
  centerXs: [830, 935, 1040, 1145, 1250],
  centerY: 560,
  size: 84,
  innerSize: 50,
  key: { offsetX: -46, offsetY: 42, size: 14 }
};

/** Power-Taste, Grand-Master-Knob und Menu-Taste (rechts oben). */
export const TOP_RIGHT = {
  power: { cx: 1356, cy: 530, size: 14 },
  grandMaster: { cx: 1356, cy: 556, size: 22 },
  menu: { x: 1340, y: 578, label: 'Menu' }
};

/** Command Screens 7 (links) und 6 (rechts), je 7″ (800 × 480). */
export const COMMAND_SCREENS = {
  y: 634, width: 254, height: 152,
  left: { x: 736 },
  right: { x: 1080 },
  fontSize: 8
};

/**
 * Tastenblöcke im Command-Bereich: [id, Beschriftung, Spaltenbreite in Tasten].
 * id wird zur data-control-ID "ma3-key-<id>". Namen laut Handbuch "Keys".
 */
export const KEY_BLOCKS = [
  // Oben links: Prev/Next, Set/Up, SelFix/Down
  { x: 690, y: 528, rows: [
    [['prev', 'Prev'], ['next', 'Next']],
    [['set', 'Set'], ['up', 'Up']],
    [['selfix', 'SelFix'], ['down', 'Down']]
  ] },
  // Linke Spalte: Highlt, Solo, Freeze, Prvw, Blind
  { x: 690, y: 640, pitchY: 34, rows: [[['highlt', 'Highlt']], [['solo', 'Solo']], [['freeze', 'Freeze']], [['prvw', 'Prvw']], [['blind', 'Blind']]] },
  // Mitte zwischen den Command Screens
  { x: 1000, y: 640, pitchX: 38, pitchY: 30, rows: [
    [['on', 'On'], ['off', 'Off']],
    [['move', 'Move'], ['copy', 'Copy']],
    [['delete', 'Delete'], ['align', 'Align']],
    [['stomp', 'Stomp'], ['help', 'Help']],
    [['select', 'Select'], ['goto', 'Goto']]
  ] },
  // Xkeys-Umschaltung, Seiten, List
  { x: 690, y: 820, pitchY: 34, rows: [[['xkeys', 'Xkeys']], [['page-plus', 'Page+']], [['page-minus', 'Page−']]] },
  { x: 690, y: 948, rows: [[['list', 'List']]] },
  // Untere Reihe links: Pause|Fix, Go−|Top, Go+|Temp, MA (Logo-Taste), Learn|Rate1, <<<|Black, >>>|Flash
  { x: 742, y: 948, rows: [[['pause', 'Pause'], ['go-minus', 'Go−'], ['go-plus', 'Go+']]] },
  // UNSICHER: Taste mit MA-Logo-Symbol zwischen Go+ und Learn; Funktion aus der
  // Zeichnung nicht ablesbar, hier als U1 beschriftet (Handbuch nennt U1/U2).
  { x: 862, y: 948, rows: [[['u1', 'U1']]] },
  { x: 906, y: 948, rows: [[['learn', 'Learn'], ['gfb', '<<<'], ['gff', '>>>']]] },
  // Command-Tasten
  { x: 1030, y: 820, rows: [
    [['fixture', 'Fixture'], ['channel', 'Channel'], ['group', 'Group']],
    [['preset', 'Preset'], ['sequ', 'Sequ'], ['cue', 'Cue']],
    [['edit', 'Edit'], ['assign', 'Assign'], ['time', 'Time']]
  ] },
  { x: 1030, y: 948, rows: [[['update', 'Update'], ['spacer-1', '', 1, true], ['store', 'Store']]] },
  // Zahlenfeld
  { x: 1158, y: 820, keypad: true, rows: [
    [['num-7', '7'], ['num-8', '8'], ['num-9', '9'], ['plus', '+']],
    [['num-4', '4'], ['num-5', '5'], ['num-6', '6'], ['thru', 'Thru']],
    [['num-1', '1'], ['num-2', '2'], ['num-3', '3'], ['minus', '−']],
    [['num-0', '0'], ['dot', '.'], ['if', 'If'], ['at', 'At']],
    // UNSICHER: Logo-Taste unten links im Zahlenfeld als MA-Taste gedeutet.
    [['ma', 'MA'], ['slash', '/'], ['please', 'Please', 2]]
  ] },
  // Rechte Spalte: Oops, Esc, Clear; Full unter dem Level Wheel
  { x: 1314, y: 820, rows: [[['oops', 'Oops']]] },
  { x: 1314, y: 884, rows: [[['esc', 'Esc']]] },
  { x: 1314, y: 948, rows: [[['clear', 'Clear']]] },
  { x: 1352, y: 948, width: 30, rows: [[['full', 'Full']]] }
];

/** Xkeys-Sektion: 8 Knobs über X1–X8 (obere Reihe) und X9–X16 (untere Reihe). */
export const XKEYS = {
  x: 738, groupGap: 12, pitch: 36, perGroup: 4,
  knobY: 822, knobSize: 16,
  rowYs: [838, 874],
  keyWidth: 32, keyHeight: 30,
  /** Zweite Beschriftung laut Handbuch (X1 | Clone …). */
  subLabels: ['Clone', 'Link', 'Grid', 'Layout', 'Step', 'TC', 'View', 'DMX', '', '', '', '', 'Phaser', 'Macro', 'Page', 'Exec'],
  frame: { x: 732, y: 808, width: 296, height: 102, radius: 4 }
};

/** Level Wheel rechts neben dem Zahlenfeld. */
export const LEVEL_WHEEL = { x: 1352, y: 812, width: 28, height: 104 };

/** Zeichen, die eine Taste in die Befehlszeile schreibt (grandMA3-Schlüsselwörter). */
export const KEY_TEXT = {
  fixture: 'Fixture ', channel: 'Channel ', group: 'Group ', preset: 'Preset ', sequ: 'Sequence ', cue: 'Cue ',
  store: 'Store ', update: 'Update ', edit: 'Edit ', assign: 'Assign ', time: 'Time ', delete: 'Delete ',
  move: 'Move ', copy: 'Copy ', goto: 'Goto ', select: 'Select ', on: 'On ', off: 'Off ',
  thru: 'Thru ', at: 'At ', full: 'Full ', plus: '+ ', minus: '- ', if: 'If ', slash: '/ ', dot: '.',
  'num-0': '0', 'num-1': '1', 'num-2': '2', 'num-3': '3', 'num-4': '4',
  'num-5': '5', 'num-6': '6', 'num-7': '7', 'num-8': '8', 'num-9': '9'
};
