/**
 * logic-pro/config.js – Maße, Texte und Demo-Daten der schematischen
 * Logic-Pro-Ansicht (Apple).
 *
 * Designpixel, 1440 × 900. Alle Maße gehen über CSS-Variablen (CSS_VARS) an
 * css/software-devices.css; im Zeichencode stehen keine Maße.
 *
 * Aufbau nach dem „Logic Pro User Guide“ (Apple): Control Bar mit Transport,
 * LCD, Cycle; links Inspector mit zwei Channel Strips (gewählte Spur und Ziel);
 * Spurköpfe und Spurbereich mit Regionen; Mixer als unterer Bereich (Taste X);
 * Dialog „Neue Spur“; Plugin-Menü der Audio-FX-Slots; Send-Menü (Bus).
 */
// ANNAHME: Eigene, vereinfachte Nachzeichnung ohne Originalgrafiken, Icons oder
// Logos (Text/Unicode statt Symbolen). Farben und Abstände frei gewählt.

export const DESIGN = { width: 1440, height: 900 };

export const LAYOUT = {
  titleBarHeight: 28,
  controlBarHeight: 60,
  inspectorWidth: 340,
  stripWidth: 162,
  slotHeight: 22,
  trackHeaderWidth: 250,
  rulerHeight: 30,
  trackHeight: 70,
  tracksToolbarHeight: 34,
  menuBarHeight: 22,
  libraryWidth: 190,
  browserWidth: 210,
  mixerHeight: 440, // vorher 360; Mixer-Kanalzüge haben jetzt mehr Zeilen (Setting, EQ, Group, Automation …), Namen und M/S sollen sichtbar bleiben. // ANNAHME: 440 reicht bei 1080 px Höhe.
  mixerStripWidth: 118,
  faderHeight: 220,
  mixerFaderHeight: 120,
  /**
   * Gemeinsames Zeilenraster für Mixer-Kanalzüge und die Zeilenlegende links daneben (Designpixel).
   * Jeder Kanalzug (Audio, Instrument mit MIDI FX, Aux, Stereo Out) belegt dieselben Zeilen;
   * fehlende Zeilen sind leere Platzhalter. pan/peak/ms liegen im unteren Bereich, der Fader nimmt den Rest.
   * // ANNAHME: Höhen so gewählt, dass Legende und Kanalzüge bei 440 px Mixerhöhe ohne Abschneiden passen.
   */
  mixerRows: { setting: 20, gr: 7, eq: 26, midi: 20, input: 20, fx: 38, sends: 38, output: 20, group: 20, autom: 20, icon: 15, pan: 24, peak: 15, ms: 22, name: 23, gap: 2, padTop: 4 },
  knobSize: 34,
  fontSize: 13,
  smallFontSize: 11
};

/** Transport und Zeitachse. */
export const TRANSPORT = {
  tempoBpm: 120,
  beatsPerBar: 4,
  key: 'C maj',
  signature: '4/4',
  bars: 16,
  pxPerBar: 64,
  /** Aktualisierung der Wiedergabeposition (ms). */
  tickMs: 100,
  msPerMinute: 60000,
  /** Cycle-Bereich (Takte), wenn Cycle an ist. */
  cycle: { start: 1, length: 4 }
};

/** Pegel: Fader/Send in dB, Pan −64…+63 wie in Logic. */
export const LEVELS = {
  minDb: -60,
  maxDb: 6,
  /** dB pro gezogenem Bildschirmpixel (senkrecht). */
  dbPerPixel: 0.25,
  panMin: -64,
  panMax: 63,
  panPerPixel: 0.5,
  /** Neuer Send: Startpegel (dB). // UNSICHER: Voreinstellung von Logic nicht geprüft. */
  newSendDb: 0,
  /** Send-Pegel, den das Bus-Tutorial setzt (dB). */
  tutorialSendDb: -10
};

/** Demo-Projekt. Regionen: [Starttakt, Länge in Takten]. */
// ANNAHME: Beispielprojekt mit vier Spuren; Namen und Farben frei gewählt.
export const DEMO_TRACKS = [
  { name: 'Kick', type: 'audio', input: 'Input 1', color: '#3aa0e6', regions: [[1, 8], [9, 8]] },
  { name: 'Vocals', type: 'audio', input: 'Input 2', color: '#3aa0e6', regions: [[3, 6], [11, 5]] },
  { name: 'Guitar', type: 'audio', input: 'Input 3', color: '#3aa0e6', regions: [[1, 16]] },
  { name: 'Keys', type: 'instrument', input: '–', color: '#5cc23c', regions: [[5, 8]] }
];
export const DEFAULT_SELECTED = 2;
export const NEW_TRACK_COLOR = '#d8584b';

/** Spurtypen im Dialog „Neue Spur“. */
export const TRACK_TYPES = [
  { key: 'instrument', label: 'Software-Instrument', hint: 'MIDI mit virtuellem Instrument' },
  { key: 'audio', label: 'Audio', hint: 'Mikrofon oder Line-Eingang' },
  { key: 'drummer', label: 'Drummer', hint: 'Virtueller Schlagzeuger' },
  { key: 'midi', label: 'Externes MIDI', hint: 'Externer Klangerzeuger' }
];
export const TYPE_SHORT = { audio: 'Audio', instrument: 'Inst', drummer: 'Drum', midi: 'MIDI', aux: 'Aux' };
export const INPUTS = ['Input 1', 'Input 2', 'Input 3', 'Input 4'];

/** Plugin-Menü: Kategorien und Plugins (Auswahl). */
// ANNAHME: Gekürzte Liste der mitgelieferten Logic-Plugins.
export const PLUGIN_MENU = {
  categories: [
    { key: 'eq', label: 'EQ', plugins: [{ key: 'channel-eq', label: 'Channel EQ' }, { key: 'linear-eq', label: 'Linear Phase EQ' }] },
    { key: 'dynamics', label: 'Dynamics', plugins: [{ key: 'compressor', label: 'Compressor' }, { key: 'limiter', label: 'Limiter' }, { key: 'noise-gate', label: 'Noise Gate' }] },
    { key: 'reverb', label: 'Reverb', plugins: [{ key: 'chromaverb', label: 'ChromaVerb' }, { key: 'space-designer', label: 'Space Designer' }] },
    { key: 'delay', label: 'Delay', plugins: [{ key: 'stereo-delay', label: 'Stereo Delay' }, { key: 'tape-delay', label: 'Tape Delay' }] }
  ],
  rect: { x: 160, y: 250, width: 200, subWidth: 210 },
  itemHeight: 32
};

/** Plugin-Fenster: angezeigte Regler je Plugin (nur schematisch). */
export const PLUGIN_WINDOW = {
  rect: { x: 420, y: 170, width: 600, height: 400 },
  /** Handy (gestapeltes Layout): schmaleres Plugin-Fenster, rechte Kante bleibt an derselben Stelle.
   *  Nach dem Zonen-Tipp auf „Schließen“ (353 %) sind so auch die linken Regler im Bild.
   *  // ANNAHME: 380 Designpixel passen bei 353 % auf 390 px Bildschirmbreite (sichtbar ca. 408 Designpixel). */
  phoneWidth: 380,
  /** Handy: Plugin-Fenster weiter oben, damit der Knopf „Gesamtansicht“ (unten rechts) keine Reglerbeschriftung verdeckt.
   *  // ANNAHME: 4 statt 170 Designpixel reicht, damit auch „Wet“ (ChromaVerb, unten rechts) frei bleibt. */
  phoneTop: 4,
  controls: {
    'channel-eq': ['Low Cut', 'Low Shelf', 'Peak 1', 'Peak 2', 'High Shelf', 'High Cut'],
    compressor: ['Threshold', 'Ratio', 'Attack', 'Release', 'Make Up', 'Mix'],
    chromaverb: ['Decay', 'Size', 'Predelay', 'Damping', 'Dry', 'Wet'],
    default: ['Parameter 1', 'Parameter 2', 'Parameter 3', 'Parameter 4']
  },
  /** Regler im Plugin-Fenster sind bedienbar (0…100 %, nach oben/unten ziehen).
   *  Startwerte je Regler; fehlende Werte = defaultValue.
   *  // ANNAHME: Startwerte frei gewählt, nicht mit den Logic-Presets abgeglichen.
   *  // UNSICHER: ChromaVerb startet hier mit Dry 100 / Wet 50 – Vorgabe von Logic nicht geprüft. */
  defaultValue: 50,
  defaults: {
    chromaverb: [50, 50, 50, 50, 100, 50]
  },
  /** Änderung pro gezogenem Design-Pixel (Prozentpunkte). */
  perPixel: 0.5
};

/** Send-Menü. */
export const SEND_MENU = { rect: { x: 160, y: 470, width: 200 }, itemHeight: 32, buses: 4 };

/** Dialog „Neue Spur“. */
export const NEW_TRACK_DIALOG = { rect: { x: 370, y: 150, width: 700, height: 470 } };

/** Höchstzahl der gezeigten Audio-FX- und Send-Slots je Strip. */
/** Beschriftung der Fader-Skala (dB). // ANNAHME: Auswahl der Marken frei gewählt, Lage nach der linearen dB-Skala. */
export const FADER_SCALE = [6, 0, -6, -12, -24, -48];

/**
 * Symbol im Spurkopf je Spurtyp (Text/Unicode, keine Original-Icons).
 * // ANNAHME: Eigene, vereinfachte Symbole.
 */
export const TYPE_ICON = { audio: '∿', instrument: '♪', drummer: '◫', midi: '⇥' };

export const SLOTS = { fx: 4, sends: 3 };

/** Menüleiste im Fenster (Text, ohne Apple-Menü). */
export const MENU_BAR = ['Logic Pro', 'File', 'Edit', 'Track', 'Navigate', 'Record', 'Mix', 'View', 'Window', 'Help'];

/**
 * Library (links) und Browser (rechts), schematische Einträge.
 * // ANNAHME: Patch- und Loop-Namen frei gewählt, keine echten Logic-Inhalte.
 */
export const LIBRARY = {
  audio: [{ group: 'Vocal', items: ['Lead Vocal', 'Warm Vocal', 'Vocal Hall'] }, { group: 'Drums', items: ['Kick Punch', 'Snare Room'] }, { group: 'Guitar', items: ['Clean Guitar', 'Crunch Guitar'] }],
  instrument: [{ group: 'Piano', items: ['Steinway-Stil Piano', 'E-Piano'] }, { group: 'Synth', items: ['Classic Poly', 'Warm Pad'] }, { group: 'Bass', items: ['Finger Bass'] }]
};
/**
 * Zoom-Anker: kleines, unsichtbares Feld oben im Aux-Kanalzug (Inspector) bzw. im Aux im Mixer.
 * Das Tutorial markiert diesen Anker statt des ganzen, sehr hohen Kanalzugs, damit jeder Schritt
 * eine Zoom-Zone bekommt und ein Tipp in die Zone nicht auf dem Ziel selbst landet.
 * // ANNAHME: Größe frei gewählt, klein genug für Zoom und Tipp neben dem Ziel.
 */
export const ZOOM_ANCHOR = { width: 40, height: 24, inset: 6 };

export const BROWSER = {
  tabs: ['Loops', 'Projekt'],
  loops: ['Drum Loop 120', 'Percussion 120', 'Guitar Riff Am', 'Piano Chords', 'Bass Groove'],
};

/**
 * Aufklappbare Menüs der Menüleiste (schematisch, Text ohne Original-Icons).
 * key = Menüname klein; action = data-action des Eintrags (siehe device.js).
 * // ANNAHME: Auswahl und Reihenfolge der Einträge vereinfacht nach dem Logic-Pro-Menü.
 */
export const MENU_DROPDOWNS = {
  track: [
    { key: 'new', label: 'Neue Spur …', shortcut: '⌥⌘N', action: 'track-new' },
    { key: 'new-audio', label: 'Neue Audiospur', shortcut: '⌥⌘A', action: 'menu-new-audio' },
    { key: 'new-instrument', label: 'Neue Software-Instrument-Spur', shortcut: '⌥⌘S', action: 'menu-new-instrument' }
  ],
  mix: [
    { key: 'mixer', label: 'Mixer ein-/ausblenden', shortcut: 'X', action: 'ui-mixer' },
  ]
};
export const MENU_DROPDOWN_LAYOUT = {
  width: 300,
  itemHeight: 30,
  /** Abstand unter der Menüleiste (Design-px). */
  offsetY: 1
};

/** Eingangs-Menü im Inspector (Input-Slot der gewählten Spur). */
export const INPUT_MENU = {
  rect: { x: 24, y: 236, width: 170 },
  itemHeight: 30,
  /** Einträge; „Kein Input“ nur zur Auswahl, Tutorial nutzt INPUTS. */
  none: 'Kein Input'
};

/**
 * Automation (Taste A): Spur-Automation mit Parameter Volume.
 * Punkte: [Takt-Position (1 = Anfang), Wert 0…1 von unten].
 * // ANNAHME: Schematische Darstellung; Logic zeigt die Automation als Linie mit Punkten auf der Spur.
 */
export const AUTOMATION = {
  parameters: [{ key: 'volume', label: 'Volume' }, { key: 'pan', label: 'Pan' }],
  defaultParameter: 'volume',
  /** Vorgegebene Punkte, die das Tutorial setzt (Klick auf die Automationsspur). */
  tutorialPoints: [[3, 0.7], [7, 0.35], [11, 0.6]],
  /** Startlinie (Wert 0…1), solange kein Punkt gesetzt ist: 0 dB liegt bei dieser Höhe. */
  baseValue: 0.6,
  pointSize: 12
};

/**
 * Farben des realistischen Looks (dunkles Grau, Regionen, Meter, LCD).
 * // ANNAHME: Farbwerte aus den Abbildungen des Logic Pro User Guide (Apple) abgeschätzt, nicht gemessen.
 */
export const THEME = {
  window: '#1c1c1e',
  controlBar: '#2c2c2e',
  controlBarTop: '#3a3a3c',
  panel: '#242426',
  header: '#2a2a2c',
  headerSelected: '#4a4a4e',
  lane: '#1e1e20',
  laneAlt: '#232325',
  grid: '#343436',
  ruler: '#3a3a3c',
  text: '#d6d6d8',
  textDim: '#9a9a9e',
  audioRegion: '#3aa0e6',
  midiRegion: '#5cc23c',
  drummerRegion: '#e0c23a',
  lcdBg: '#1a1a1c',
  lcdText: '#f2f2f4',
  lcdDim: '#8e8e93',
  playhead: '#f5f5f5',
  meterGreen: '#3ecf5a',
  meterYellow: '#e6d23a',
  meterRed: '#e5483a',
  accent: '#2f8cff',
  editorBg: '#1a2a1c'
};

/** Editorbereich unten (Audio-Editor bzw. Piano Roll), schematisch. */
export const EDITOR = {
  height: 230,
  /** Piano Roll: Tonhöhen von oben nach unten. // ANNAHME: Noten frei gewählt. */
  rows: 12,
  notes: [[0, 1, 7], [1, 1, 5], [2, 2, 9], [4, 1, 4], [5, 1, 6], [6, 2, 8], [8, 1, 3], [9, 1, 7], [10, 2, 5], [12, 1, 9], [13, 2, 6], [15, 1, 4]]
};

/** Regionsinhalt: Dichte der Wellenform-Striche und MIDI-Noten. // ANNAHME: rein dekorativ. */
export const REGION_LOOK = { samplesPerBar: 14, notesPerBar: 3, midiRows: 6 };

export const CSS_VARS = {
  'lp-width': DESIGN.width,
  'lp-height': DESIGN.height,
  'lp-title-h': LAYOUT.titleBarHeight,
  'lp-cbar-h': LAYOUT.controlBarHeight,
  'lp-insp-w': LAYOUT.inspectorWidth,
  'lp-strip-w': LAYOUT.stripWidth,
  'lp-slot-h': LAYOUT.slotHeight,
  'lp-head-w': LAYOUT.trackHeaderWidth,
  'lp-ruler-h': LAYOUT.rulerHeight,
  'lp-track-h': LAYOUT.trackHeight,
  'lp-ttool-h': LAYOUT.tracksToolbarHeight,
  'lp-menu-h': LAYOUT.menuBarHeight,
  'lp-lib-w': LAYOUT.libraryWidth,
  'lp-browser-w': LAYOUT.browserWidth,
  'lp-mixer-h': LAYOUT.mixerHeight,
  'lp-mstrip-w': LAYOUT.mixerStripWidth,
  'lp-fader-h': LAYOUT.faderHeight,
  'lp-mfader-h': LAYOUT.mixerFaderHeight,
  ...Object.fromEntries(Object.entries(LAYOUT.mixerRows).map(([k, v]) => ['lp-mrow-' + k, v])),
  'lp-knob': LAYOUT.knobSize,
  'lp-font': LAYOUT.fontSize,
  'lp-font-small': LAYOUT.smallFontSize,
  'lp-bar-w': TRANSPORT.pxPerBar,
  // Zahl ohne Einheit (String, damit applyCssVars kein px anhängt)
  'lp-bars': String(TRANSPORT.bars),
  'lp-pmenu-x': PLUGIN_MENU.rect.x,
  'lp-pmenu-y': PLUGIN_MENU.rect.y,
  'lp-pmenu-w': PLUGIN_MENU.rect.width,
  'lp-pmenu-sub-w': PLUGIN_MENU.rect.subWidth,
  'lp-menu-item-h': PLUGIN_MENU.itemHeight,
  'lp-pwin-x': PLUGIN_WINDOW.rect.x,
  'lp-pwin-y': PLUGIN_WINDOW.rect.y,
  'lp-pwin-w': PLUGIN_WINDOW.rect.width,
  'lp-pwin-h': PLUGIN_WINDOW.rect.height,
  'lp-pwin-phone-w': PLUGIN_WINDOW.phoneWidth,
  'lp-pwin-phone-y': PLUGIN_WINDOW.phoneTop,
  'lp-anchor-w': ZOOM_ANCHOR.width,
  'lp-anchor-h': ZOOM_ANCHOR.height,
  'lp-anchor-inset': ZOOM_ANCHOR.inset,
  'lp-smenu-x': SEND_MENU.rect.x,
  'lp-smenu-y': SEND_MENU.rect.y,
  'lp-smenu-w': SEND_MENU.rect.width,
  'lp-nt-x': NEW_TRACK_DIALOG.rect.x,
  'lp-nt-y': NEW_TRACK_DIALOG.rect.y,
  'lp-nt-w': NEW_TRACK_DIALOG.rect.width,
  'lp-nt-h': NEW_TRACK_DIALOG.rect.height,
  'lp-dd-w': MENU_DROPDOWN_LAYOUT.width,
  'lp-dd-item-h': MENU_DROPDOWN_LAYOUT.itemHeight,
  'lp-dd-y': LAYOUT.menuBarHeight + MENU_DROPDOWN_LAYOUT.offsetY,
  'lp-imenu-x': INPUT_MENU.rect.x,
  'lp-imenu-y': INPUT_MENU.rect.y,
  'lp-imenu-w': INPUT_MENU.rect.width,
  'lp-imenu-item-h': INPUT_MENU.itemHeight,
  'lp-auto-point': AUTOMATION.pointSize,
  'lp-editor-h': EDITOR.height,
  'lp-c-window': THEME.window,
  'lp-c-cbar': THEME.controlBar,
  'lp-c-cbar-top': THEME.controlBarTop,
  'lp-c-panel': THEME.panel,
  'lp-c-header': THEME.header,
  'lp-c-header-sel': THEME.headerSelected,
  'lp-c-lane': THEME.lane,
  'lp-c-lane-alt': THEME.laneAlt,
  'lp-c-grid': THEME.grid,
  'lp-c-ruler': THEME.ruler,
  'lp-c-text': THEME.text,
  'lp-c-dim': THEME.textDim,
  'lp-c-lcd': THEME.lcdBg,
  'lp-c-lcd-text': THEME.lcdText,
  'lp-c-lcd-dim': THEME.lcdDim,
  'lp-c-playhead': THEME.playhead,
  'lp-c-meter-g': THEME.meterGreen,
  'lp-c-meter-y': THEME.meterYellow,
  'lp-c-meter-r': THEME.meterRed,
  'lp-c-accent': THEME.accent,
  'lp-c-editor': THEME.editorBg
};
