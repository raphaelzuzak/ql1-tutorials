/**
 * capture/config.js – Maße, Farben, Bibliothek, Bühne, Startzustand und Texte
 * des Moduls „Capture“ (Capture Visualisation, Licht-Planung und -Visualisierung).
 *
 * Das Modul füllt den Gerätebereich (kein festes Bild wie ein Pult): DESIGN ist
 * nur die Bezugsgröße für den gemeinsamen Skalierer (js/scaling.js); build.js
 * rechnet dessen Faktor so um, dass die Oberfläche den Bereich füllt und der
 * Zoom (Gesamtansicht = 1) unverändert funktioniert. Das Layout richtet sich
 * per Container-Query nach der tatsächlichen Fläche (Desktop, Tablet, Handy).
 * Alle Größen gehen von hier als CSS-Variablen (--cap-*) in css/capture.css.
 *
 * UNSICHER: Eigene, schematische Nachzeichnung nach Beschreibungen der
 * Capture-Oberfläche (Menüleiste, Werkzeugleiste, Bibliothek, Projekt-Fenster,
 * Eigenschaften, Live-Ansicht). Anordnung, Namen und Symbole können je nach
 * Version (Capture 2024/2025) abweichen. Logos werden nicht reproduziert.
 */

/** Bezugsgröße für den gemeinsamen Skalierer (Designpixel). */
export const DESIGN = { width: 1200, height: 800 };

/** Füll-Layout: Zoom in der Gesamtansicht und CSS-Variablen-Präfix. */
export const FILL = {
  containerClass: 'capture-fill',
  overviewZoom: 1,
  cssPrefix: '--cap-'
};

/** Größen (px, bezogen auf die echte Fläche), als --cap-* gesetzt. */
export const METRICS = {
  menuHeight: 30,
  toolbarHeight: 44,
  statusHeight: 26,
  panelWidth: 330,
  panelWidthCompact: 280,
  sideTabsHeight: 40,
  mobileTabsHeight: 46,
  gap: 8,
  pad: 8,
  radius: 6,
  buttonHeight: 32,
  buttonMinWidth: 34,
  fontSize: 13,
  fontSmall: 11,
  fontTitle: 15,
  sliderHeight: 28,
  swatchSize: 30,
  libraryItemHeight: 54,
  iconSize: 18,
  viewportRadius: 8,
  compactMaxWidth: 900,
  /**
   * Handy hochkant (bis 768 px Fensterbreite): Die Zoom-Leiste der App liegt
   * normalerweise unten rechts und verdeckt Listeneinträge und Statusleiste.
   * Sie wird unten rechts in die Bühnenfläche verschoben, knapp über die
   * Panel-Reiter. Panels und Statusleiste behalten ihre Grösse.
   */
  mobilePortrait: {
    /**
     * Abstand der Zoom-Leiste vom unteren Rand der Ansicht (Bildschirm-Pixel):
     * unten rechts in der Bühnenfläche, knapp über den Panel-Reitern. Dort
     * verdeckt sie weder Listen, Statusleiste noch den Hinweis
     * „Antippen zum Vergrößern“, der über der roten Zoom-Zone sitzt.
     */
    /** Abstand der Zoom-Leiste vom unteren Rand der Bühnenfläche (.cap-viewport), Bildschirm-Pixel. */
    zoomBarGap: 4,
    zoomBarRight: 8,
    /** Nur Handy hochkant: Fenster bis zu dieser Breite und Hochformat. */
    maxWidth: 768
  },
  narrowMaxWidth: 620,
  /**
   * Tablet hoch (769–1100 px Fensterbreite, Chat rechts): Die Fläche wird auf
   * ~1200 Einheiten Breite verkleinert (Faktor ~0.44). Größen wie auf dem Handy
   * vergrößert, damit Schrift und Bedienelemente lesbar bleiben.
   */
  tabletPortrait: {
    fontSize: 28, menuHeight: 62, menuItemHeight: 54, menuFont: 26, logoFont: 30,
    toolbarMinHeight: 88, buttonHeight: 74, buttonMinWidth: 74, buttonFont: 28, buttonRadius: 12, iconSize: 36,
    tabsHeight: 84, tabFont: 30, panelPad: 16, panelGap: 14, chipFont: 26, hintFont: 24, titleFont: 26,
    libraryItemHeight: 104, libraryIcon: 66, sliderLabelWidth: 210, sliderValueWidth: 110, sliderHeight: 68,
    numberHeight: 68, swatch: 66, rowHeight: 68, patchFont: 26, statusHeight: 52, statusFont: 24,
    stageFraction: 40, sideFraction: 60
  },
  /**
   * Handy quer (z. B. 844 × 390): Die Fläche ist ~1330 Einheiten breit und wird
   * auf ~550 px verkleinert (Faktor ~0.41). Desktop-Grössen ergäben ~5 px Schrift.
   * Deshalb grössere Schrift und Bedienelemente, Seitenpanel breiter.
   */
  phoneLandscape: {
    fontSize: 30, menuHeight: 56, menuItemHeight: 48, menuFont: 28, logoFont: 32,
    toolbarMinHeight: 70, buttonHeight: 60, buttonMinWidth: 60, buttonFont: 28, buttonPadX: 12, buttonRadius: 10, iconSize: 34, toolbarGap: 6,
    panelWidth: 520, tabsHeight: 70, tabFont: 30, panelPad: 12, panelGap: 10, chipFont: 26, hintFont: 24, titleFont: 26,
    libraryItemHeight: 84, libraryPadX: 12, libraryGap: 12, librarySmallFont: 22, libraryIcon: 56,
    sliderLabelWidth: 190, sliderValueWidth: 90, sliderHeight: 60, sliderGap: 10, numberHeight: 56,
    swatch: 60, rowHeight: 56, checkSize: 36, patchFont: 26, statusHeight: 48, statusFont: 24,
    /**
     * Zoom-Leiste der App: unten rechts verdeckt sie Listeneinträge und Statusleiste.
     * Sie sitzt deshalb unten links über der Bühnenfläche, oberhalb der Statusleiste
     * (Bildschirm-Pixel, Abstand vom Rand der Ansicht).
     */
    zoomBarLeft: 10, zoomBarBottom: 30
  }
};

/** Farben der Oberfläche. */
export const COLORS = {
  bg: '#1b1d21',
  panel: '#24272c',
  panelAlt: '#2c3036',
  line: '#3a3f47',
  text: '#e8eaed',
  textDim: '#a3aab4',
  accent: '#3fa9f5',
  accentSoft: '#1f4f73',
  ok: '#4cc46a',
  warn: '#f0a63a',
  select: '#ffd23f',
  stageFloor: '#2a2522',
  stageTop: '#3b3330',
  truss: '#9aa3ad',
  backdrop: '#0c0d10',
  hall: '#15171b',
  surround: '#1c1e22',
};

/** Menüleiste (schematisch). */
export const MENUS = [
  { id: 'file', label: 'Datei' },
  { id: 'edit', label: 'Bearbeiten' },
  { id: 'view', label: 'Ansicht' },
  { id: 'tools', label: 'Werkzeuge' },
  { id: 'window', label: 'Fenster' },
  { id: 'help', label: 'Hilfe' }
];

/** Werkzeuge der Werkzeugleiste. */
export const TOOLS = [
  { id: 'select', label: 'Auswählen', icon: '➤' },
  { id: 'move', label: 'Verschieben', icon: '✥' },
  { id: 'rotate', label: 'Drehen', icon: '⟳' },
  { id: 'focus', label: 'Fokus', icon: '◎' }
];

/** Ansichten des Viewports. */
export const VIEW_MODES = [
  { id: 'live', label: 'Live' },
  { id: 'plan', label: 'Plan' },
  { id: 'split', label: 'Split' }
];

/** Kamera-Presets. */
export const CAMERAS = [
  { id: 'foh', label: 'FOH' },
  { id: 'top', label: 'Top' },
  { id: 'side', label: 'Seite' }
];

/** Reiter des Seitenpanels und des Handy-Layouts. */
export const PANEL_TABS = [
  { id: 'library', label: 'Bibliothek' },
  { id: 'design', label: 'Design' },
  { id: 'live', label: 'Live' }
];
export const MOBILE_STAGE_TAB = { id: 'stage', label: 'Bühne' };

/** Farbpresets (RGB 0–255). */
export const COLOR_PRESETS = [
  { id: 'white', label: 'Weiß', rgb: [255, 255, 255] },
  { id: 'red', label: 'Rot', rgb: [255, 40, 40] },
  { id: 'orange', label: 'Orange', rgb: [255, 140, 30] },
  { id: 'yellow', label: 'Gelb', rgb: [255, 225, 60] },
  { id: 'green', label: 'Grün', rgb: [40, 220, 90] },
  { id: 'cyan', label: 'Cyan', rgb: [40, 220, 230] },
  { id: 'blue', label: 'Blau', rgb: [50, 90, 255] },
  { id: 'magenta', label: 'Magenta', rgb: [230, 50, 220] }
];

/**
 * Bibliothek. kind: fixture | truss | stage.
 * beam: halber Öffnungswinkel-Faktor (Kegelbreite), moving: Pan/Tilt möglich.
 * channels: DMX-Kanäle des Standardmodus (für automatisches Patchen).
 */
export const LIBRARY = [
  {
    id: 'fixtures', label: 'Scheinwerfer', items: [
      { id: 'mh-spot', label: 'Moving Head Spot', kind: 'fixture', channels: 16, beam: 0.16, moving: true, shape: 'head' },
      { id: 'mh-wash', label: 'Moving Head Wash', kind: 'fixture', channels: 14, beam: 0.3, moving: true, shape: 'head' },
      { id: 'led-wash', label: 'LED Wash', kind: 'fixture', channels: 8, beam: 0.34, moving: false, shape: 'par' },
      { id: 'led-par', label: 'LED PAR', kind: 'fixture', channels: 6, beam: 0.26, moving: false, shape: 'par' },
      { id: 'blinder', label: 'Blinder 2-Lite', kind: 'fixture', channels: 2, beam: 0.5, moving: false, shape: 'blinder' },
      { id: 'profile', label: 'Profilscheinwerfer', kind: 'fixture', channels: 1, beam: 0.18, moving: false, shape: 'profile' }
    ]
  },
  {
    id: 'truss', label: 'Traversen', items: [
      { id: 'truss-straight', label: 'Traverse gerade 3 m', kind: 'truss' },
      { id: 'truss-corner', label: 'Traverse Ecke', kind: 'truss' }
    ]
  },
  {
    id: 'stage', label: 'Bühne & Objekte', items: [
      { id: 'riser', label: 'Podest 2 × 1 m', kind: 'stage' },
      { id: 'drum-riser', label: 'Schlagzeug-Podest', kind: 'stage' }
    ]
  }
];

/** Ebenen (Layers) im Projekt. */
export const LAYERS = [
  { id: 'stage', label: 'Bühne' },
  { id: 'truss', label: 'Traversen' },
  { id: 'fixtures', label: 'Scheinwerfer' }
];

/** Bühne in Metern (x quer, y Tiefe, z Höhe). */
export const STAGE = {
  widthM: 12,
  depthM: 8,
  heightM: 1,
  trussHeightM: 6.5,
  trussY: 3.2,
  trussFromX: 1,
  trussToX: 11,
  trussThicknessM: 0.3,
  backTrussY: 6.8,
  universe: 1,
  dmxMax: 512
};

/** Projektion: SVG-Zeichenfläche und Kamera-Parameter. */
export const VIEW = {
  width: 1000,
  height: 640,
  /**
   * Bereich der Zeichenfläche, in dem Bühne, Traversen und Scheinwerfer liegen
   * (alle Kameras). Die Ansicht wird darauf eingepasst und die übrige Fläche mit
   * dem Hintergrund gefüllt, damit keine schwarzen Ränder entstehen.
   */
  content: { x: 50, y: 0, width: 850, height: 630 },
  cameras: {
    foh: { cx: 500, horizon: 250, floorY: 560, scaleX: 62, depthK: 0.55, heightK: 46, skew: 0 },
    top: { cx: 500, horizon: 70, floorY: 590, scaleX: 62, depthK: 62, heightK: 0, skew: 0 },
    side: { cx: 470, horizon: 250, floorY: 560, scaleX: 50, depthK: 0.5, heightK: 46, skew: 26 }
  },
  /** Pan/Tilt: maximale Auslenkung des Lichtpunkts (m) und Bezugswerte. */
  aim: { panRangeDeg: 270, tiltRangeDeg: 135, panReachM: 5, tiltReachM: 4.5, center: 50 },
  beam: { minWidth: 0.5, spread: 1, floorOpacity: 0.55 },
  haze: { maxOpacity: 0.42, coneOpacityMin: 0.18, coneOpacityMax: 0.85 },
  ambient: { min: 0.25, max: 1.4 },
  exposure: { min: 0.4, max: 1.6 },
  quality: {
    low: { blur: 0, label: 'Niedrig' },
    medium: { blur: 3, label: 'Mittel' },
    high: { blur: 7, label: 'Hoch' }
  },
  grid: { stepM: 1, opacity: 0.18 },
  fixtureSize: { head: 15, par: 13, blinder: 20, profile: 14 },
  labelOffset: 22
};

/** Reglerbereiche. */
export const RANGES = {
  intensity: { min: 0, max: 100, step: 1 },
  pan: { min: 0, max: 100, step: 1 },
  tilt: { min: 0, max: 100, step: 1 },
  beam: { min: 5, max: 60, step: 1 },
  position: { min: 0, max: 12, step: 0.1 },
  address: { min: 1, max: 512, step: 1 },
  haze: { min: 0, max: 100, step: 1 },
  ambient: { min: 0, max: 100, step: 1 },
  exposure: { min: 0, max: 100, step: 1 }
};

/** Startzustand des Projekts. */
export const INITIAL = {
  fixtures: [
    { id: 'f1', type: 'mh-spot', x: 2.5, y: 3.2, z: 6.2, intensity: 80, color: 'blue', pan: 42, tilt: 62, beam: 16, address: 1, layer: 'fixtures' },
    { id: 'f2', type: 'mh-wash', x: 4.8, y: 3.2, z: 6.2, intensity: 70, color: 'magenta', pan: 50, tilt: 60, beam: 30, address: 17, layer: 'fixtures' },
    { id: 'f3', type: 'mh-wash', x: 7.2, y: 3.2, z: 6.2, intensity: 70, color: 'cyan', pan: 50, tilt: 60, beam: 30, address: 31, layer: 'fixtures' },
    { id: 'f4', type: 'mh-spot', x: 9.5, y: 3.2, z: 6.2, intensity: 80, color: 'red', pan: 58, tilt: 62, beam: 16, address: 45, layer: 'fixtures' },
    { id: 'f5', type: 'led-par', x: 3.6, y: 6.8, z: 6.2, intensity: 55, color: 'orange', pan: 50, tilt: 70, beam: 26, address: 61, layer: 'fixtures' },
    { id: 'f6', type: 'led-par', x: 8.4, y: 6.8, z: 6.2, intensity: 55, color: 'orange', pan: 50, tilt: 70, beam: 26, address: 67, layer: 'fixtures' }
  ],
  activeSnapshot: null,
  props: [
    { id: 'p1', type: 'riser', x: 6, y: 5.6 }
  ],
  selectedId: 'f1',
  panelTab: 'library',
  mobileTab: 'stage',
  libraryCategory: 'fixtures',
  armedType: null,
  tool: 'select',
  snap: true,
  snapStepM: 0.5,
  viewMode: 'live',
  camera: 'foh',
  wireframe: false,
  haze: 35,
  ambient: 35,
  exposure: 50,
  quality: 'medium',
  layersVisible: { stage: true, truss: true, fixtures: true },
  openMenu: null,
  notice: null,
  placeCounter: 0
};

/** Neue Fixtures: Standardwerte und Platzierungsraster auf der Traverse. */
export const PLACEMENT = {
  intensity: 100,
  color: 'white',
  pan: 50,
  tilt: 60,
  newBeamFromType: true,
  defaultZ: 6.2,
  floorZ: 1,
  /** Tiefe (m), auf der neue Traversen bzw. Bühnenobjekte stehen. */
  propY: { truss: 1.6, stage: 5.2 }
};

/** Texte der Oberfläche. */
export const TEXT = {
  appName: 'Capture',
  projectName: 'Unbenanntes Projekt',
  libraryHint: 'Eintrag wählen, dann auf die Traverse oder die Bühne tippen.',
  libraryArmed: 'Jetzt auf die Traverse oder die Bühne tippen.',
  trussDrop: 'Traverse (vorne)',
  stageDrop: 'Bühnenboden',
  noSelection: 'Kein Objekt gewählt. Tippe einen Scheinwerfer an.',
  selected: 'Gewählt',
  intensity: 'Intensität',
  color: 'Farbe',
  pan: 'Pan',
  tilt: 'Tilt',
  beam: 'Beam / Zoom',
  address: 'DMX-Adresse',
  position: 'Position X',
  universe: 'Universum',
  patch: 'Patch-Übersicht',
  layers: 'Ebenen',
  snapshots: 'Szenen / Snapshots',
  visualization: 'Visualisierung',
  haze: 'Haze / Nebel',
  ambient: 'Umgebungslicht',
  exposure: 'Exposure',
  quality: 'Lichtkegel-Qualität',
  wireframe: 'Wireframe',
  shaded: 'Schattiert',
  snap: 'Raster',
  dmxOk: 'DMX: Universum 1 aktiv',
  camera: 'Kamera',
  delete: 'Löschen',
  unit: 'Unit',
  propsNote: 'Wählen, dann auf die Bühne tippen.',
  libraryArmedProp: 'Jetzt auf die Bühne tippen.',
  placedStatus: 'platziert auf',
  trussName: 'Traverse',
  stageName: 'Bühne'
};

/**
 * Szenen / Snapshots (Reiter „Design“): Ein Klick ruft die Szene auf.
 * fixture: Werte für alle Scheinwerfer; colors: Farbe je Scheinwerfer der Reihe nach (wiederholt sich).
 */
export const SNAPSHOTS = [
  { id: 'basic', label: 'Grundlicht', fixture: { intensity: 70 }, colors: ['white'], haze: 15, ambient: 55, exposure: 55 },
  { id: 'blue', label: 'Show Blau', fixture: { intensity: 90 }, colors: ['blue', 'cyan'], haze: 45, ambient: 20, exposure: 50 },
  { id: 'finale', label: 'Finale', fixture: { intensity: 100 }, colors: ['red', 'orange', 'magenta', 'yellow'], haze: 60, ambient: 10, exposure: 60 }
];

/**
 * Grössen der Traversen und Bühnenobjekte aus der Bibliothek (Meter).
 * w: halbe Breite, d: halbe Tiefe, h: Höhe über dem Boden; corner: Eckstück mit Schenkel nach hinten.
 */
export const PROP_SHAPES = {
  riser: { w: 1, d: 0.6, h: 0.4 },
  'drum-riser': { w: 1.5, d: 1, h: 0.6 },
  'truss-straight': { w: 1.5, d: 0.15, h: 3, truss: true },
  'truss-corner': { w: 1.5, d: 0.15, h: 3, truss: true, corner: true }
};

/**
 * Einträge der Menüs. action verweist auf eine Funktion in build.js (menuActions).
 * Speichern/Öffnen gelten innerhalb der Sitzung (kein Dateizugriff).
 */
export const MENU_ENTRIES = {
  file: [
    { action: 'newProject', label: 'Neues Projekt' },
    { action: 'openProject', label: 'Öffnen …' },
    { action: 'saveProject', label: 'Speichern' },
    { action: 'exportProject', label: 'Exportieren …' }
  ],
  edit: [
    { action: 'undo', label: 'Rückgängig' },
    { action: 'redo', label: 'Wiederholen' },
    { action: 'duplicate', label: 'Duplizieren' },
    { action: 'delete', label: 'Löschen' }
  ],
  view: [
    { action: 'viewLive', label: 'Live' },
    { action: 'viewPlan', label: 'Plan' },
    { action: 'viewSplit', label: 'Split' },
    { action: 'wireframe', label: 'Wireframe' }
  ],
  tools: [
    { action: 'toolSelect', label: 'Auswählen' },
    { action: 'toolMove', label: 'Verschieben' },
    { action: 'toolRotate', label: 'Drehen' },
    { action: 'toolFocus', label: 'Fokus' }
  ],
  window: [
    { action: 'tabLibrary', label: 'Bibliothek' },
    { action: 'tabDesign', label: 'Design' },
    { action: 'tabLive', label: 'Live' }
  ],
  help: [
    { action: 'help', label: 'Capture-Hilfe' },
    { action: 'about', label: 'Über Capture' }
  ]
};

/** Menü-Meldungen in der Statusleiste und Grenzen. */
export const MENU_TEXT = {
  saved: 'Projekt gespeichert (in dieser Sitzung).',
  opened: 'Gespeichertes Projekt geöffnet.',
  nothingSaved: 'Noch kein gespeichertes Projekt.',
  exported: 'Projekt als Datei exportiert: ',
  exportFile: 'capture-projekt.json',
  newProject: 'Neues, leeres Projekt.',
  duplicated: 'Scheinwerfer dupliziert.',
  deleted: 'Scheinwerfer gelöscht.',
  noSelection: 'Kein Scheinwerfer gewählt.',
  undone: 'Rückgängig.',
  redone: 'Wiederholt.',
  nothingUndo: 'Nichts zum Rückgängigmachen.',
  nothingRedo: 'Nichts zum Wiederholen.',
  about: 'Capture – schematische Licht-Visualisierung zum Üben: Scheinwerfer platzieren, Licht steuern, visualisieren.',
  historyLimit: 50,
  duplicateOffsetM: 1
};
