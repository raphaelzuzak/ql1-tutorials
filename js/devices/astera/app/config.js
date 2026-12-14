/**
 * astera/app/config.js – Maße, Verhalten, Beispieldaten und Texte der
 * Astera App (AsteraApp, iOS/Android) auf einem Tablet.
 *
 * Koordinaten: Designpixel. Die App läuft auf einem generischen Tablet quer
 * (SCREEN, wie StageMix); der Rahmen (TABLET) kommt dazu, DESIGN ist die
 * Gesamtfläche. Das Innenlayout der App ist ein CSS-Layout (Flex/Grid): hier
 * stehen die Größen, build.js schreibt sie als CSS-Variablen (--aa-*) auf das
 * Gerät, css/astera-app.css wertet sie nur aus. Im Zeichencode (js) und im
 * Stylesheet gibt es keine unbenannten Maße.
 *
 * Quellen (Aufbau und Abläufe):
 *  - Astera, „Getting started with the AsteraApp“ (Pairing, Lights/Targets/Colors/
 *    Effects/Scenes/Brightness, Talkback+): https://ostron.be/wp-content/uploads/2023/11/Getting-started-with-the-Astera-App.pdf
 *  - Astera, Produktseite „Control Astera light“: https://astera-led.com/app/
 *  - Astera, „Connect to Astera lights“ (Bluetooth Bridge, AsteraBox): https://astera-led.com/bluetooth-bridge-btb/
 *  - Astera-Handbücher (z. B. AX7/AX5/Titan Tube), Kap. 8.6 „Changing the effect“,
 *    8.15 „DMX Settings“ (DMX Configuration → Send → Lights antippen → Done)
 *  - Markey's Equipment Knowledgebase, „Setting for App Control“ (Menü, Bridge,
 *    Pair with Lights, Magic Wand/Input Select, Targets, Effects)
 *  - Big Tick, „Easiest way to set up Astera products“ (DMX Configuration im Detail)
 *
 * Unsichere Werte: `// UNSICHER:` (Wert/Beschriftung geschätzt), bewusste
 * Entscheidungen ohne Beleg: `// ANNAHME:`.
 */
// UNSICHER: Eigene, schematische Nachzeichnung nach Beschreibungen und Handbuchtext.
// Farben, Symbole, Beschriftungen und Anordnung der echten App (je nach Version
// V10/V11, iOS/Android) können abweichen. Logos werden nicht reproduziert.
import { ASTERA_MODELS } from '../models.js';

/** Bildschirm des Tablets (quer, logische Punkte). */
export const SCREEN = { width: 1024, height: 768 };

/** Generischer Tablet-Rahmen (keine Apple-Grafik). */
export const TABLET = {
  bezel: 24,
  cornerRadius: 44,
  screenCornerRadius: 12,
  camera: { offsetX: 20, radius: 5 }
};

/** Gesamte Zeichenfläche. */
export const DESIGN = {
  width: SCREEN.width + TABLET.bezel * 2,
  height: SCREEN.height + TABLET.bezel * 2
};

/**
 * Maße der App-Oberfläche (Designpixel). Werden als --aa-* Variablen gesetzt
 * (Schlüssel in camelCase → kebab-case, z. B. headerHeight → --aa-header-height).
 */
export const METRICS = {
  /** Statusleiste des Tablets (Uhrzeit, Bluetooth, Akku). */
  statusBarHeight: 28,
  /** Kopfzeile der App (Titel, Bridge-Chip, Symbolknöpfe). */
  headerHeight: 64,
  /** Reiter-Leiste links (Navigationsleiste, liegt bewusst nicht unten rechts, wo die Zoom-Leiste der App sitzt). */
  tabRailWidth: 104,
  /** Seitenrand der Inhalte. */
  pagePadding: 20,
  gap: 12,
  gapSmall: 6,
  radius: 12,
  radiusSmall: 8,
  /** Symbolknöpfe in der Kopfzeile. */
  iconButton: 46,
  iconSize: 26,
  tabIconSize: 28,
  /** Schriftgrößen. */
  fontSmall: 12,
  fontBase: 15,
  fontLarge: 18,
  fontTitle: 24,
  fontBig: 34,
  /** Mindestgröße einer Touch-Fläche. */
  touchMin: 44,
  /** Zeile in Listen (Lights, Dialoge). */
  rowHeight: 66,
  rowIcon: 40,
  /** Kachel im Targets- und Programs-Raster. */
  tileMinWidth: 200,
  tileHeight: 116,
  tileGap: 14,
  /** Vorschau-Leiste (Leuchtpunkte) unten in Programs/Targets. */
  previewHeight: 74,
  previewDot: 34,
  /** Leuchtpunkt in Kacheln (Targets, Programs): kleiner, damit sechs in eine Kachel passen. */
  tileDot: 22,
  /** Schieber (Brightness, HSI, Editor). */
  sliderHeight: 44,
  sliderTrack: 12,
  sliderThumb: 30,
  sliderLabelWidth: 150,
  sliderValueWidth: 72,
  /** Farbrad im Farbdialog. */
  wheelSize: 280,
  wheelMarker: 22,
  swatchSize: 56,
  quickColorSize: 40,
  /** Dialog (Sheet) in der Mitte des Bildschirms. */
  sheetWidth: 640,
  sheetWidthWide: 800,
  sheetMaxHeight: 640,
  sheetPadding: 20,
  /** Statuspunkte in Listen. */
  dot: 10,
  /** Rahmenstärken. */
  border: 1,
  borderStrong: 2
};

/** Verhalten (Zeiten in ms, Grenzen). */
export const BEHAVIOR = {
  /** Dauer der simulierten Suche beim Koppeln („Pair with Lights“). */
  pairingMs: 1800,
  /** Dauer der simulierten Verbindung zur AsteraBox. */
  bridgeConnectMs: 900,
  /** Wie lange die Leuchten nach „Send“ blinken, bevor sie antippbar sind (DMX-Konfiguration). */
  dmxSendMs: 700,
  /** Dauer, die ein Hinweis (Toast) sichtbar bleibt. */
  toastMs: 2600,
  /** Farbe: Grenzen der Schieber. */
  cct: { min: 2000, max: 10000, step: 100, unit: ' K' }, // UNSICHER: Bereich je nach Leuchte
  hue: { min: 0, max: 360, step: 1, unit: '°' },
  percent: { min: 0, max: 100, step: 1, unit: ' %' },
  green: { min: -100, max: 100, step: 1, unit: '' },
  /** Effekt: Geschwindigkeit in Sekunden pro Durchlauf. */
  speed: { min: 0.2, max: 10, step: 0.1, unit: ' s' },
  /** Anzeige: sehr dunkle Werte bleiben auf dem Bildschirm sichtbar (Anteil der Helligkeit). */
  displayFloor: 0.14,
  /** DMX: gültige Startadressen. */
  dmxAddress: { min: 1, max: 512 },
  /** Schrittweite der Tastatur-Pfeile an Schiebern in Prozent der Spanne. */
  keyStepFraction: 0.02,
  /** Mindestlänge eines Namens (Targets, Programme). */
  nameMaxLength: 24
};

/** Tabs der unteren Leiste (Reihenfolge = Reihenfolge). Programs liegt in der Mitte. */
// UNSICHER: Beschriftung und Symbole der Tabs sind nachempfunden (Markey: „Lights List“,
// „Target page“, mittlerer Tab = Effects, rechts daneben Editing, letzter Tab = Brightness).
export const TABS = [
  { id: 'lights', label: 'Lights', icon: 'bulb', title: 'Lights' },
  { id: 'targets', label: 'Targets', icon: 'target', title: 'Targets' },
  { id: 'programs', label: 'Programs', icon: 'grid', title: 'Programs' },
  { id: 'editor', label: 'Edit', icon: 'sliders', title: 'Edit' },
  { id: 'brightness', label: 'Brightness', icon: 'sun', title: 'Brightness' }
];
export const DEFAULT_TAB = 'targets';

/** Typen von Targets (Gruppen). Anzeige und Hinweis. */
export const TARGET_TYPES = {
  sync: { id: 'sync', label: 'Sync set', hint: 'All lights do the same', icon: 'sync' },
  flow: { id: 'flow', label: 'Flow set', hint: 'Effect runs over a group of lights', icon: 'flow' },
  single: { id: 'single', label: 'Individual lights', hint: 'Control each light separately', icon: 'bulb' }
};

/** Eingabequellen (Magic Wand → Input select). */
// UNSICHER: Bezeichnungen der Liste; belegt sind AUTO und APP (Markey), CRMX und DMX sind übliche Quellen.
export const INPUT_SOURCES = ['AUTO', 'APP', 'CRMX', 'WIRED DMX'];

/** Beispiel-Leuchten (gekoppelt). Modelle aus astera/models.js. */
export const DEMO_LIGHTS = [
  { id: 'tt1', name: 'Titan 1', model: ASTERA_MODELS.titan, battery: 92, signal: 4, input: 'APP' },
  { id: 'tt2', name: 'Titan 2', model: ASTERA_MODELS.titan, battery: 88, signal: 4, input: 'APP' },
  { id: 'tt3', name: 'Titan 3', model: ASTERA_MODELS.titan, battery: 95, signal: 3, input: 'APP' },
  { id: 'tt4', name: 'Titan 4', model: ASTERA_MODELS.titan, battery: 81, signal: 3, input: 'APP' },
  { id: 'ax3a', name: 'LightDrop A', model: ASTERA_MODELS.ax3, battery: 76, signal: 4, input: 'APP' },
  { id: 'ax3b', name: 'LightDrop B', model: ASTERA_MODELS.ax3, battery: 79, signal: 2, input: 'APP' },
  { id: 'ax5a', name: 'TriplePAR A', model: ASTERA_MODELS.ax5, battery: 64, signal: 4, input: 'APP' },
  { id: 'ax5b', name: 'TriplePAR B', model: ASTERA_MODELS.ax5, battery: 67, signal: 3, input: 'APP' }
];

/**
 * Leuchten, die beim Koppeln neu erscheinen (Szene „connect“), Reihenfolge wie DEMO_LIGHTS.
 * Alle Leuchten blinken blau im Koppelmodus (Power gedrückt halten).
 */

/** Beispiel-Bridge. */
export const DEMO_BRIDGE = {
  id: 'ab1',
  name: 'AsteraBox 0042',
  kind: 'AsteraBox',
  pin: '4711',
  defaultPin: '0000'
};

/** Beispiel-Targets (Gruppen). */
export const DEMO_TARGETS = [
  { id: 't1', name: 'Tubes Bühne', type: 'flow', lights: ['tt1', 'tt2', 'tt3', 'tt4'], program: 'wedding', brightness: 100 },
  { id: 't2', name: 'Front', type: 'sync', lights: ['ax5a', 'ax5b'], program: 'warm', brightness: 80 },
  { id: 't3', name: 'Boden', type: 'sync', lights: ['ax3a', 'ax3b'], program: null, brightness: 100 }
];
/** Name des ersten neu angelegten Targets je Typ (Nummer wird angehängt). */
export const NEW_TARGET_NAME = { sync: 'Sync set', flow: 'Flow set', single: 'Light' };

/**
 * Farbe als HSI: hue (°), sat (%), cct (K, Weißanteil), green (−100 Magenta … +100 Grün).
 * Die Helligkeit eines Programms steht getrennt (brightness).
 */
export const COLORS = {
  red: { hue: 0, sat: 100, cct: 6500, green: 0 },
  orange: { hue: 28, sat: 100, cct: 6500, green: 0 },
  yellow: { hue: 55, sat: 100, cct: 6500, green: 0 },
  green: { hue: 120, sat: 100, cct: 6500, green: 0 },
  cyan: { hue: 180, sat: 100, cct: 6500, green: 0 },
  blue: { hue: 240, sat: 100, cct: 6500, green: 0 },
  magenta: { hue: 300, sat: 100, cct: 6500, green: 0 },
  pink: { hue: 330, sat: 70, cct: 6500, green: 0 },
  warmWhite: { hue: 0, sat: 0, cct: 3200, green: 0 },
  coolWhite: { hue: 0, sat: 0, cct: 5600, green: 0 },
  white: { hue: 0, sat: 0, cct: 6500, green: 0 },
  black: { hue: 0, sat: 0, cct: 6500, green: 0, off: true }
};

/** Schnellwahl-Farben im Farbdialog (Reihenfolge = Reihenfolge; Beschriftung für Screenreader). */
export const QUICK_COLORS = [
  { id: 'red', label: 'Rot' },
  { id: 'orange', label: 'Orange' },
  { id: 'yellow', label: 'Gelb' },
  { id: 'green', label: 'Grün' },
  { id: 'cyan', label: 'Cyan' },
  { id: 'blue', label: 'Blau' },
  { id: 'magenta', label: 'Magenta' },
  { id: 'warmWhite', label: 'Warmweiß 3200 K' },
  { id: 'coolWhite', label: 'Kaltweiß 5600 K' }
];

/** Farbdialog: Modi (Reihenfolge = Reiter). Bezeichnungen nach dem Handbuch („Color Picker, List of Gels, HSI Editor, Custom Colors“). */
export const COLOR_MODES = [
  { id: 'wheel', label: 'Color Picker' },
  { id: 'gels', label: 'Gels' },
  { id: 'hsi', label: 'HSI' },
  { id: 'custom', label: 'sRGB / xy' }
];

/** HSI-Editor: Schieber (Reihenfolge wie in der App: CCT, Green, Hue, Saturation, Dimming). */
export const HSI_SLIDERS = [
  { id: 'cct', label: 'CCT', field: 'cct', range: 'cct' },
  { id: 'green', label: 'Green / Magenta', field: 'green', range: 'green' },
  { id: 'hue', label: 'Hue', field: 'hue', range: 'hue' },
  { id: 'sat', label: 'Saturation', field: 'sat', range: 'percent' },
  { id: 'int', label: 'Dimming', field: 'int', range: 'percent' }
];

/**
 * Filterfolien (Gels). Quelle der Gruppen: Handbuch „Lee Daylight / Lee Tungsten /
 * Rosco Daylight / Rosco Tungsten“. Folien und Farbwerte sind Beispiele.
 * tungstenTint: Kennlinie der Lichtquelle (Wolfram wärmer) als Anteil.
 */
// UNSICHER: Auswahl der Folien, ihre Namen und die Anzeigefarben sind angenähert, keine Herstellerdaten.
export const GEL_SOURCES = [
  { id: 'lee-day', label: 'Lee Daylight', brand: 'Lee', base: 'day' },
  { id: 'lee-tung', label: 'Lee Tungsten', brand: 'Lee', base: 'tungsten' },
  { id: 'rosco-day', label: 'Rosco Daylight', brand: 'Rosco', base: 'day' },
  { id: 'rosco-tung', label: 'Rosco Tungsten', brand: 'Rosco', base: 'tungsten' }
];
export const GELS = {
  Lee: [
    { id: '106', name: 'Primary Red', color: { hue: 0, sat: 100, cct: 6500, green: 0 } },
    { id: '101', name: 'Yellow', color: { hue: 55, sat: 100, cct: 6500, green: 0 } },
    { id: '139', name: 'Primary Green', color: { hue: 125, sat: 100, cct: 6500, green: 0 } },
    { id: '201', name: 'Full CT Blue', color: { hue: 215, sat: 55, cct: 6500, green: 0 } },
    { id: '204', name: 'Full CT Orange', color: { hue: 28, sat: 60, cct: 6500, green: 0 } },
    { id: '119', name: 'Dark Blue', color: { hue: 240, sat: 100, cct: 6500, green: 0 } }
  ],
  Rosco: [
    { id: 'R26', name: 'Light Red', color: { hue: 0, sat: 100, cct: 6500, green: 0 } },
    { id: 'R02', name: 'Bastard Amber', color: { hue: 35, sat: 70, cct: 6500, green: 0 } },
    { id: 'R89', name: 'Moss Green', color: { hue: 105, sat: 90, cct: 6500, green: 0 } },
    { id: 'R80', name: 'Primary Blue', color: { hue: 235, sat: 100, cct: 6500, green: 0 } },
    { id: 'R3202', name: 'Full Blue (CTB)', color: { hue: 215, sat: 55, cct: 6500, green: 0 } },
    { id: 'R3407', name: 'Full CTO', color: { hue: 28, sat: 60, cct: 6500, green: 0 } }
  ]
};
/** Wolfram-Lichtquelle: Weißanteil dieser Temperatur wird für Folien „Tungsten“ gemischt. */
export const GEL_TUNGSTEN_CCT = 3200;

/** Standardfarbe der Dialoge. */
export const DEFAULT_COLOR = { hue: 330, sat: 70, cct: 6500, green: 0, int: 100 };

/**
 * Programme (Effektseite „Effects“/„Programs“). kind steuert Vorschau und Editor:
 *  static | fade | chase | rainbow | fire | police | paparazzi
 * colours: Farben C1…Cn (Anzahl pro kind in EFFECT_KINDS). Namen nach dem Handbuch
 * („Just Red“, „Wedding“); weitere sind Beispiele für die klassischen und Filmmaker-Effekte.
 */
export const EFFECT_KINDS = {
  static: { label: 'Static colour', slots: 1, hasSpeed: false, hasCrossfade: false, hint: 'One fixed colour' },
  fade: { label: 'Colour fade', slots: 3, hasSpeed: true, hasCrossfade: true, hint: 'Fade between colours' },
  chase: { label: 'Running light', slots: 2, hasSpeed: true, hasCrossfade: true, hint: 'A light runs over a background' },
  rainbow: { label: 'Rainbow', slots: 0, hasSpeed: true, hasCrossfade: false, hint: 'Colours run through the spectrum' },
  fire: { label: 'Fire', slots: 1, hasSpeed: true, hasCrossfade: false, hint: 'Flickering flames' },
  police: { label: 'Police car', slots: 2, hasSpeed: true, hasCrossfade: false, hint: 'Alternating blue and red' },
  paparazzi: { label: 'Paparazzi', slots: 1, hasSpeed: true, hasCrossfade: false, hint: 'Random camera flashes' }
};
// UNSICHER: Effektnamen/Reihenfolge und welche Einstellungen je Effekt angeboten werden (Astera: Classic,
// Film maker und Layer effects; Speed, Crossfade, Stroboscope, Brightness belegt im Handbuch 8.6).
export const STROBE_OPTIONS = ['Off', 'On', 'Random slow', 'Random medium', 'Random fast'];

export const DEMO_PROGRAMS = [
  { id: 'just-red', name: 'Just Red', kind: 'static', colours: ['red'], speed: 2, crossfade: 0, strobe: 'Off', brightness: 100 },
  { id: 'warm', name: 'Warm White', kind: 'static', colours: ['warmWhite'], speed: 2, crossfade: 0, strobe: 'Off', brightness: 100 },
  { id: 'wedding', name: 'Wedding', kind: 'chase', colours: ['pink', 'white'], speed: 2, crossfade: 0, strobe: 'Off', brightness: 100 },
  { id: 'fade', name: 'Colour fade', kind: 'fade', colours: ['magenta', 'cyan', 'yellow'], speed: 4, crossfade: 100, strobe: 'Off', brightness: 100 },
  { id: 'rainbow', name: 'Rainbow', kind: 'rainbow', colours: [], speed: 6, crossfade: 100, strobe: 'Off', brightness: 100 },
  { id: 'fire', name: 'Fire', kind: 'fire', colours: ['orange'], speed: 1, crossfade: 0, strobe: 'Off', brightness: 100 },
  { id: 'police', name: 'Police car', kind: 'police', colours: ['blue', 'red'], speed: 0.6, crossfade: 0, strobe: 'Off', brightness: 100 },
  { id: 'paparazzi', name: 'Paparazzi', kind: 'paparazzi', colours: ['white'], speed: 0.8, crossfade: 0, strobe: 'Off', brightness: 100 }
];
/** Reihenfolge der Vorlagen im Dialog „Neues Programm“ (+ auf der Programs-Seite). */
export const NEW_PROGRAM_KINDS = ['static', 'fade', 'chase', 'rainbow'];
export const NEW_PROGRAM_NAME = 'New program';
/** Standardfarben eines neuen Programms (Index = Farbfeld C1…). */
export const NEW_PROGRAM_COLOURS = ['red', 'blue', 'white'];

/** DMX-Konfiguration (Actions for all lights → DMX Configuration). */
// UNSICHER: Tabellen-Namen (Big Tick nennt „Dim RGB“, „Dim CCT GM“) und Lampentypen sind Beispiele.
export const DMX = {
  lampTypes: ['Titan Tube', 'AX3 LightDrop', 'AX5 TriplePAR'],
  tables: ['RGB', 'Dim RGB', 'Dim CCT GM', 'RGBW', 'Dim RGBW'],
  strobeOptions: ['Off', '1 per tube', '1 per cell'],
  inputSelect: ['Auto', 'CRMX', 'Wired DMX', 'App'],
  defaults: { lamp: 'Titan Tube', table: 'Dim RGB', strobe: 'Off', input: 'Auto', start: 1 },
  /** Kanäle je Tabelle (Anzeige „Channel assignment“, unten im Dialog). */
  channels: {
    'RGB': ['Red', 'Green', 'Blue'],
    'Dim RGB': ['Dimmer', 'Red', 'Green', 'Blue'],
    'Dim CCT GM': ['Dimmer', 'CCT', 'Green/Magenta'],
    'RGBW': ['Red', 'Green', 'Blue', 'White'],
    'Dim RGBW': ['Dimmer', 'Red', 'Green', 'Blue', 'White']
  },
  strobeChannelLabel: 'Strobe'
};

/** Menü (☰ oben rechts). Einträge in Reihenfolge. */
// UNSICHER: Menüpunkte und Reihenfolge nach Markey/Big Tick; weitere Einträge der echten App weggelassen.
export const MENU_ITEMS = [
  { id: 'bridges', label: 'My Bridges', hint: 'Bluetooth Bridge, Radio PIN, Pair with Lights', icon: 'bluetooth' },
  { id: 'actions', label: 'Actions for all lights', hint: 'DMX Configuration, Reset lights, Standby', icon: 'wand' },
  { id: 'runtime', label: 'Minimum Runtime', hint: 'Seamless Runtime: MAX = full brightness', icon: 'sun' },
  { id: 'manuals', label: 'Manuals', hint: 'Manuals of all lights, offline', icon: 'book' }
];
export const ACTIONS_ITEMS = [
  { id: 'dmx', label: 'DMX Configuration', hint: 'Table, start address, strobe, input select' },
  { id: 'reset', label: 'Reset lights', hint: 'Lights go back to red' },
  { id: 'standby', label: 'Standby', hint: 'Save battery between setup and use' }
];

/** Kopfzeilen-Texte und Anzeigewerte. */
export const TEXT = {
  appName: 'AsteraApp',
  noBridge: 'THERE ARE NO BLUETOOTH BRIDGES. TAP HERE TO ADD SOME.',
  bridgeConnected: 'connected',
  bridgeConnecting: 'connecting …',
  bridgeLabel: 'Bridge',
  radioPin: 'Radio PIN',
  pairWithLights: 'Pair with Lights',
  pairing: 'Searching for lights …',
  pairHint: 'Hold the power button of each light until it flashes blue.',
  noLights: 'No lights yet. Pair your lights with the bridge.',
  selectAll: 'Select all',
  wand: 'Magic wand: edit selected lights',
  inputSelect: 'Control source',
  addBridgeTitle: 'Add a Bluetooth Bridge',
  addBridgeAsterabox: 'AsteraBox',
  addBridgeAsteraboxHint: 'Turn it on; the blue APP indicator blinks',
  addBridgeLight: 'BTB-enabled light (Titan Tube …)',
  addBridgeLightHint: 'A light with built-in Bluetooth Bridge',
  newTargetTitle: 'New target',
  pickLightsTitle: 'Select lights',
  pickLightsHint: 'To add lights press their ON/OFF (or ENTER) button, or tap them in the list.',
  ok: 'OK',
  cancel: 'Cancel',
  done: 'Done',
  save: 'Save',
  send: 'Send',
  nameTitle: 'Name',
  nameLabel: 'Name',
  targetsEmpty: 'No targets yet. Tap + to create a sync set, a flow set or individual lights.',
  targetHint: 'Tap a target to select it. Programs and colours go to the selected targets.',
  selectTargetFirst: 'Select a target first (tab Targets).',
  viewTiles: 'Tile view',
  viewList: 'List view',
  programsTitle: 'Programs',
  programsHint: 'Tap a program to run it on the selected targets.',
  newProgramTitle: 'New program',
  editorTitle: 'Edit program',
  editorEffect: 'Effect',
  editorColours: 'Colours',
  editorSpeed: 'Speed',
  editorCrossfade: 'Crossfade',
  editorStrobe: 'Stroboscope',
  editorBrightness: 'Brightness',
  editorSaved: 'Program saved.',
  brightnessTitle: 'Brightness',
  brightnessMaster: 'Master brightness',
  brightnessTargets: 'Brightness per target',
  colourTitle: 'Colour',
  favorites: 'Favorites',
  favoriteSave: 'Save to favorites',
  favoriteSaved: 'Saved to favorites.',
  customRgb: 'sRGB',
  customXy: 'CIE 1931 x,y',
  dmxTitle: 'DMX Configuration',
  dmxLamp: 'Lamp type',
  dmxTable: 'DMX table',
  dmxStrobe: 'Strobe',
  dmxInput: 'Input select',
  dmxAddress: 'DMX address',
  dmxChannels: 'Channel assignment',
  dmxFlicker: 'The lights are flickering. Tap the lights that should take these settings, then press Done.',
  dmxSent: 'Settings sent.',
  dmxApplied: 'DMX {address} set',
  runtimeTitle: 'Minimum Runtime',
  menuTitle: 'Menu',
  actionsTitle: 'Actions for all lights',
  statusTime: '9:41',
  statusBattery: '87 %',
  lightsCount: '{n} lights',
  targetLights: '{n} lights',
  controlsBrightness: 'controls brightness',
  noProgram: 'no program',
  highlight: 'Highlight'
};

/** Farbdialog: Maße der Anzeigen (px) und Verhalten der Anzeige. */
export const SWATCH = { floorBrightness: BEHAVIOR.displayFloor };

/** Vorschau (Leuchtpunkte): Anzahl je Typ. */
export const PREVIEW = { maxDots: 8, previewLabel: 'Preview' };

/** Animation der Effekte (CSS-Variablen): Vielfache der Geschwindigkeit. */
export const EFFECT_ANIMATION = {
  /** Versatz der Punkte beim Lauflicht als Anteil des Durchlaufs. */
  chaseDelayFraction: 0.12,
  /** Feuer: Flackerfaktor (Anteil der Periode). */
  fireFlickerFraction: 0.35,
  /** Mindestdauer eines Durchlaufs in Sekunden (Schutz vor Flimmern). */
  minPeriodS: 0.25
};
