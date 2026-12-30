/**
 * dante-controller/config.js – Maße, Texte und Demo-Daten der schematischen
 * Dante-Controller-Ansicht (Audinate).
 *
 * Koordinatensystem: Designpixel, 1440 × 900 (Laptop-/Desktop-Fenster);
 * js/scaling.js skaliert die Fläche auf den verfügbaren Platz. Alle Maße
 * gehen über CSS-Variablen (applyCssVars) an css/software-devices.css –
 * im Zeichencode (app.js, screens.js) stehen keine Maße.
 *
 * Aufbau nach dem „Dante Controller User Guide“ (Audinate): Menüleiste,
 * Werkzeugleiste, Reiter Routing / Device Info / Clock Status / Network Status /
 * Events, Statusleiste unten; Device View als eigenes Fenster mit den Reitern
 * Receive, Transmit, Status, Latency, Device Config.
 */
// ANNAHME: Eigene, vereinfachte Nachzeichnung ohne Originalgrafiken, Icons oder
// Logos (Text statt Symbolen). Reihenfolge der Werkzeugleiste vereinfacht.

/** Gesamte Zeichenfläche. */
export const DESIGN = { width: 1440, height: 900 };

/** Senkrechte Bänder des Hauptfensters (Höhen in Designpixeln). */
export const FRAME = {
  titleBarHeight: 30,
  menuBarHeight: 28,
  toolbarHeight: 50,
  tabsHeight: 36,
  statusBarHeight: 30,
  padX: 12,
  gap: 6,
  fontSize: 14,
  smallFontSize: 12,
  titleText: 'Dante Controller – Network View'
};

/** Menüleiste. Nur „File“ öffnet ein Menü (Presets). */
// ANNAHME: Menünamen vereinfacht nach User Guide.
export const MENUS = [
  { key: 'file', label: 'File' },
  { key: 'device', label: 'Device' },
  { key: 'view', label: 'View' },
  { key: 'help', label: 'Help' }
];

/** Menü „File“ (Fenster-Ebene) – Position relativ zur Zeichenfläche. */
export const FILE_MENU = {
  rect: { x: 6, y: 58, width: 240 },
  itemHeight: 34,
  items: [
    { key: 'save-preset', label: 'Save Preset …' },
    { key: 'load-preset', label: 'Load Preset …' },
    { key: 'exit', label: 'Exit' }
  ]
};

/** Werkzeugleiste (Text statt Icons). */
export const TOOLBAR = {
  buttonHeight: 36,
  buttons: [
    { key: 'device-view', label: 'Device View', title: 'Device View öffnen (Strg/Cmd + D)' },
    { key: 'refresh', label: 'Refresh', title: 'Netzwerk neu einlesen' },
    { key: 'filter', label: 'Filter', title: 'Filterbereich ein-/ausblenden' },
    { key: 'clock-monitor', label: 'Clock Status Monitor', title: 'Clock-Status anzeigen' },
    { key: 'events', label: 'Event Log', title: 'Ereignisprotokoll' }
  ],
  interfaceLabel: 'Interface: Primary · en0 · 1 Gbps'
};

/** Reiter des Hauptfensters. */
export const TABS = {
  width: 150,
  items: [
    { key: 'routing', label: 'Routing' },
    { key: 'info', label: 'Device Info' },
    { key: 'clock', label: 'Clock Status' },
    { key: 'network', label: 'Network Status' },
    { key: 'events', label: 'Events' }
  ],
  defaultKey: 'routing'
};

/** Filterbereich links neben dem Routing-Raster. */
export const FILTER_PANE = {
  width: 210,
  searchPlaceholder: 'Filter: Gerätename …',
  sections: ['Dante Receivers', 'Dante Transmitters']
};

/**
 * Routing-Raster: Zeilen = Dante Receivers (je Gerät auf-/zuklappbar),
 * Spalten = Dante Transmitters (je Gerät auf-/zuklappbar).
 */
export const ROUTING = {
  inset: 10,
  deviceColumnWidth: 112,
  channelColumnWidth: 112,
  deviceRowHeight: 28,
  channelRowHeight: 78,
  cell: 24,
  corner: { receivers: 'Dante Receivers ↓', transmitters: 'Dante Transmitters →' },
  /** Aufgeklappt beim Start (Empfänger / Sender). */
  // ANNAHME: Startzustand so gewählt, dass alles auf 1440 × 900 passt.
  expandedRx: { ql1: true, rio: false, dvs: false },
  expandedTx: { ql1: true, rio: true, dvs: true },
  expandSymbol: { open: '−', closed: '+' },
  /** Sender-Kopf mit weniger Spalten als dieser Wert: Name darf nach rechts über den Kopf hinausragen, damit er nicht abgeschnitten wird (Laptop-DVS: 2 Spalten). */
  narrowHeaderColumns: 4,
  narrowHeaderFontSize: 11
};

/** Bereich unter dem Routing-Raster: Legende und Liste der aktiven Abos. */
export const ROUTING_FOOT = {
  legendTitle: 'Legende',
  legend: [
    { state: 'ok', text: 'Verbunden (grünes Häkchen)' },
    { state: 'pending', text: 'Wird verbunden (gelb)' },
    { state: 'warn', text: 'Verbunden mit Warnung' },
    { state: 'error', text: 'Fehler – kein Audio (rotes ✕)' },
    { state: 'none', text: 'Nicht abonniert (leer)' }
  ],
  subsTitle: 'Aktive Abos (Empfänger ← Sender)',
  subsEmpty: 'Keine Abos.',
  legendMinWidth: 250,
  footMaxHeight: 230,
  swatchSize: 20
};

/** Kreuzungspunkte: Zeichen und Text je Status (Farbe über CSS-Klasse). */
export const CROSSPOINT = {
  symbols: { ok: '✓', pending: '…', warn: '!', error: '✕', none: '' },
  statusText: {
    ok: 'Verbunden',
    pending: 'Wird verbunden …',
    warn: 'Verbunden mit Warnung',
    error: 'Fehler (nicht verbunden)',
    none: 'Nicht abonniert'
  },
  /** Gelb („wird verbunden“) nach einem Klick, danach Grün (ms). */
  pendingMs: 700
};

/** Demo-Geräte. rx/tx = gezeigte Kanalzahl im Raster; total* = echte Kanalzahl. */
// ANNAHME: Demo-Netz mit drei Geräten; vom QL1 werden 16 der 64 Kanäle gezeigt,
// vom Laptop (Dante Virtual Soundcard) 2. Firmware-Stände sind Platzhalter.
export const DEVICES = [
  { id: 'ql1', name: 'QL1', model: 'Yamaha QL1', product: 'Dante intern (Demo)', rx: 16, tx: 16, totalRx: 64, totalTx: 64, ip: '192.168.1.10', mac: '00:1D:C1:00:00:10', link: '1 Gbps' },
  { id: 'rio', name: 'Rio1608-D2', model: 'Yamaha Rio1608-D2', product: 'Stagebox (Demo)', rx: 8, tx: 16, totalRx: 8, totalTx: 16, ip: '192.168.1.20', mac: '00:1D:C1:00:00:20', link: '1 Gbps' },
  { id: 'dvs', name: 'Laptop-DVS', model: 'Dante Virtual Soundcard', product: 'Software (Demo)', rx: 2, tx: 2, totalRx: 64, totalTx: 64, ip: '192.168.1.50', mac: 'A4:83:E7:00:00:50', link: '1 Gbps' }
];

/** Standard-Einstellungen aller Geräte. */
export const DEVICE_DEFAULTS = { sampleRate: 48000, latencyMs: 1 };

/** Werte der Auswahllisten in Device Config. */
export const DEVICE_CONFIG = {
  sampleRates: [44100, 48000, 88200, 96000],
  latenciesMs: [0.25, 0.5, 1, 2, 5],
  /** Anzeige: 48000 → „48 kHz“. */
  hzPerKhz: 1000,
  /** Abtastrate, die das Tutorial „rote Abos“ beim Rio verstellt. */
  wrongSampleRate: 44100
};

/** Clock-Leader ab Werk und Spalten der Clock-Status-Tabelle. */
export const CLOCK = {
  defaultPreferred: 'ql1',
  columns: ['Device Name', 'Sync', 'Mute', 'Clock Source', 'Primary Status', 'Preferred Leader'],
  leaderText: 'Leader',
  followerText: 'Follower',
  lockedText: 'Locked',
  unlockedText: 'Unlocked',
  mutedText: 'Muted',
  unmutedText: '–',
  sourceText: 'Dante'
};

/** Spalten der Tabellen. */
export const INFO_COLUMNS = ['Device Name', 'Model', 'Product', 'Sample Rate', 'Latency', 'Primary Address', 'MAC'];
export const NETWORK_COLUMNS = ['Device Name', 'Primary Link', 'Secondary', 'TX Bandwidth', 'RX Bandwidth', 'Errors'];

/**
 * Abos ab Werk (Empfänger ← Sender): QL1 1–8 ← Rio 1–8, QL1 15/16 ← Laptop 1/2
 * (Zuspieler), Rio-Ausgänge 1/2 ← QL1 1/2, Laptop 1/2 ← QL1 1/2 (Mitschnitt).
 * Format: [rxDevice, rxChannel, txDevice, txChannel].
 */
export const DEFAULT_SUBSCRIPTIONS = [
  ...Array.from({ length: 8 }, (_, index) => ['ql1', index + 1, 'rio', index + 1]),
  ['ql1', 15, 'dvs', 1], ['ql1', 16, 'dvs', 2],
  ['rio', 1, 'ql1', 1], ['rio', 2, 'ql1', 2],
  ['dvs', 1, 'ql1', 1], ['dvs', 2, 'ql1', 2]
];

/** Device-View-Fenster (schwebend über dem Hauptfenster). */
export const DEVICE_VIEW = {
  rect: { x: 230, y: 110, width: 960, height: 700 },
  titleHeight: 34,
  toolbarHeight: 46,
  tabsHeight: 34,
  tabWidth: 140,
  tabs: [
    { key: 'receive', label: 'Receive' },
    { key: 'transmit', label: 'Transmit' },
    { key: 'status', label: 'Status' },
    { key: 'latency', label: 'Latency' },
    { key: 'config', label: 'Device Config' }
  ],
  defaultTab: 'receive',
  dropdownWidth: 220,
  optionHeight: 32,
  /** Balken im Latenz-Histogramm (schematische Demo-Werte, Anteil 0..1). */
  // ANNAHME: Demo-Verteilung, keine Messwerte.
  latencyBars: [0.04, 0.3, 0.92, 0.5, 0, 0, 0, 0],
  latencyBarLabels: ['0.25', '0.5', '0.75', '1', '1.5', '2', '3', '5'],
  latencyChartHeight: 300
};

/** Dialoge (Fenster-Ebene). */
export const DIALOG = {
  preset: { rect: { x: 470, y: 260, width: 500, height: 290 }, defaultFile: 'QL1-Show.xml' },
  rename: { rect: { x: 520, y: 300, width: 400, height: 210 } }
};

/** Statusleiste. */
export const STATUS_BAR = {
  bandwidthText: 'P: Multicast Bandwidth 0 bps',
  clockLabel: 'Clock Status',
  eventsLabel: 'Event Log'
};

/** Höchstzahl gespeicherter Ereignisse im Event Log. */
export const EVENT_LOG = { maxEntries: 40 };

/** Kanal-Nummer zweistellig anzeigen („01“). */
export const CHANNEL_DIGITS = 2;

/** Alle Maße als CSS-Variablen (Name → Wert in Designpixeln). */
export const CSS_VARS = {
  'dc-width': DESIGN.width,
  'dc-height': DESIGN.height,
  'dc-title-h': FRAME.titleBarHeight,
  'dc-menu-h': FRAME.menuBarHeight,
  'dc-toolbar-h': FRAME.toolbarHeight,
  'dc-tabs-h': FRAME.tabsHeight,
  'dc-status-h': FRAME.statusBarHeight,
  'dc-pad-x': FRAME.padX,
  'dc-gap': FRAME.gap,
  'dc-font': FRAME.fontSize,
  'dc-font-small': FRAME.smallFontSize,
  'dc-btn-h': TOOLBAR.buttonHeight,
  'dc-tab-w': TABS.width,
  'dc-filter-w': FILTER_PANE.width,
  'dc-inset': ROUTING.inset,
  'dc-devcol-w': ROUTING.deviceColumnWidth,
  'dc-chcol-w': ROUTING.channelColumnWidth,
  'dc-devrow-h': ROUTING.deviceRowHeight,
  'dc-chrow-h': ROUTING.channelRowHeight,
  'dc-cell': ROUTING.cell,
  'dc-narrow-head-font': ROUTING.narrowHeaderFontSize,
  'dc-legend-min-w': ROUTING_FOOT.legendMinWidth,
  'dc-foot-max-h': ROUTING_FOOT.footMaxHeight,
  'dc-swatch': ROUTING_FOOT.swatchSize,
  'dc-menu-x': FILE_MENU.rect.x,
  'dc-menu-y': FILE_MENU.rect.y,
  'dc-menu-w': FILE_MENU.rect.width,
  'dc-menu-item-h': FILE_MENU.itemHeight,
  'dc-dv-x': DEVICE_VIEW.rect.x,
  'dc-dv-y': DEVICE_VIEW.rect.y,
  'dc-dv-w': DEVICE_VIEW.rect.width,
  'dc-dv-h': DEVICE_VIEW.rect.height,
  'dc-dv-title-h': DEVICE_VIEW.titleHeight,
  'dc-dv-toolbar-h': DEVICE_VIEW.toolbarHeight,
  'dc-dv-tabs-h': DEVICE_VIEW.tabsHeight,
  'dc-dv-tab-w': DEVICE_VIEW.tabWidth,
  'dc-dd-w': DEVICE_VIEW.dropdownWidth,
  'dc-dd-opt-h': DEVICE_VIEW.optionHeight,
  'dc-lat-chart-h': DEVICE_VIEW.latencyChartHeight,
  'dc-preset-x': DIALOG.preset.rect.x,
  'dc-preset-y': DIALOG.preset.rect.y,
  'dc-preset-w': DIALOG.preset.rect.width,
  'dc-preset-h': DIALOG.preset.rect.height,
  'dc-rename-x': DIALOG.rename.rect.x,
  'dc-rename-y': DIALOG.rename.rect.y,
  'dc-rename-w': DIALOG.rename.rect.width,
  'dc-rename-h': DIALOG.rename.rect.height
};
