/**
 * config.js – Zentrale, dokumentierte Konstanten der QL1-Oberfläche.
 *
 * Koordinatensystem: Alle Positionen und Maße sind "Design-Pixel" in einem
 * festen Konsolen-Koordinatensystem (Ursprung oben links, CONSOLE.width x
 * CONSOLE.height). Die Werte wurden an einer Draufsicht des Yamaha QL1
 * (offizielles Yamaha-Produktfoto) abgemessen, die auf CONSOLE.width skaliert
 * und mit einem Raster überlagert wurde. Die fertige Konsole wird später als
 * Ganzes per CSS-Transform auf die verfügbare Fläche skaliert.
 *
 * Positionen von Elementen innerhalb einer Sektion sind relativ zur Sektion
 * angegeben, sofern nicht anders vermerkt.
 *
 * Werte, die nicht eindeutig aus Foto oder Handbuch belegbar sind, sind mit
 * `// UNSICHER:` markiert.
 */

/** Gesamtmaße der Konsole (Draufsicht, inkl. Gehäuse). */
export const CONSOLE = {
  width: 960,
  height: 1185,
  /** Radius der oberen Gehäuseecken (Foto: deutlich gerundet). */
  topCornerRadius: 26,
  /** Radius der unteren Gehäuseecken. */
  bottomCornerRadius: 10,
  /** Breite der helleren Seitenwangen links/rechts. */
  sideCheekWidth: 10,
  /** Höhe der vorderen Kante (Armauflage) unten. */
  frontLipHeight: 60
};

/** Branding oben auf dem Gehäuse. Koordinaten absolut. */
export const BRANDING = {
  /** Mittelpunkt des YAMAHA-Logos. */
  logo: { centerX: 398, centerY: 72, fontSize: 22, emblemSize: 22, emblemGap: 6 },
  /** Schriftzug "DIGITAL MIXING CONSOLE" (linke Kante, Grundlinienmitte). */
  subtitle: { x: 612, centerY: 78, fontSize: 5.5 },
  /** Modellschriftzug "QL1". */
  model: { x: 708, centerY: 72, fontSize: 30 }
};

/** USB-Buchse rechts oben (Handbuch: USB connector, Top panel Nr. 5). */
export const USB = {
  x: 840, y: 90, width: 38, height: 14,
  /** USB-Symbol links neben der Buchse. */
  symbolX: 812, symbolWidth: 22,
  /** Schriftzug "USB" rechts. */
  labelX: 884, labelWidth: 20, labelFontSize: 7
};

/**
 * Hellgraue Bedienplatte, die SENDS ON FADER, Display und Selected Channel
 * trägt. Unten rechts abgeschrägt (Foto).
 */
export const TOP_PANEL = {
  x: 46,
  y: 92,
  width: 766,
  height: 346,
  cornerRadius: 12,
  /** Abschrägung unten rechts: Strecke entlang der Unterkante bzw. rechten Kante. */
  cutBottom: 100,
  cutRight: 76
};

/** Allgemeine Maße der rechteckigen Tasten (SEL, ON, User Defined usw.). */
export const KEY = {
  /** Standard-Taste (SEL, ON, Sends-on-Fader, User Defined, EQ-Band, Fader Bank). */
  width: 30,
  height: 18,
  /** Kleine Taste (CUE). */
  smallWidth: 24,
  smallHeight: 13,
  cornerRadius: 3,
  borderWidth: 1.5,
  /** Kleine LED-Fläche in Tasten ohne Beschriftung. */
  ledWidth: 7,
  ledHeight: 3,
  fontSize: 8,
  smallFontSize: 6,
  /** Abstand der Tastennummer über der Taste. */
  numberOffsetY: 13,
  numberFontSize: 7
};

/** Beschriftungs-Reiter der Sektionen (hellgraue Tabs mit Linie). */
export const SECTION_LABEL = {
  height: 9,
  fontSize: 6.2,
  paddingX: 4,
  lineWidth: 1
};

/** SENDS ON FADER (Handbuch: MIX/MATRIX buses [1]–[16]). */
export const SENDS_ON_FADER = {
  x: 54,
  y: 108,
  width: 94,
  height: 314,
  label: 'SENDS ON FADER',
  keyCount: 16,
  /** Spaltenmittelpunkte relativ zur Sektion. */
  columnCenters: [21, 63],
  /** Zeilenmittelpunkte relativ zur Sektion (8 Zeilen à 2 Tasten). */
  rowCenters: [37, 70, 110, 143, 192, 225, 265, 297],
  /** Trennlinien zwischen den 4er-Gruppen (y relativ zur Sektion). */
  separators: [86, 162, 241],
  /** Taste, die im Foto leuchtet (grün). */
  litKey: 1
};

/** Touchscreen (Handbuch: Display section). */
export const TOUCHSCREEN = {
  /** Äußerer Rahmen (Bezel). */
  x: 172,
  y: 110,
  width: 452,
  height: 310,
  bezel: 6,
  cornerRadius: 4,
  // UNSICHER: Das Seitenverhältnis wurde am (leicht perspektivischen) Foto
  // abgemessen. Laut Datenblatt "10 inch Touch Panel"; Auflösung nicht belegt.
  /** Breite der rechten Infospalte (Kanalname, Meter, Szene). */
  infoColumnWidth: 78,
  /** Höhe der unteren Funktionsleiste. */
  functionBarHeight: 22,
  /** Breite der linken Spalte mit den 8 Send-Reglern. */
  sendColumnWidth: 116,
  /** Anzahl der dargestellten Send-Zeilen (Foto: 8 Zeilen à 2 Busse). */
  sendRows: 8,
  /** Farbe der Send-Regler je Zeilenpaar (Foto: magenta, blau, cyan, violett). */
  sendKnobColors: ['var(--screen-knob-magenta)', 'var(--screen-knob-blue)', 'var(--screen-knob-cyan)', 'var(--screen-knob-violet)'],
  /** Zeilen pro Farbgruppe. */
  sendRowsPerColor: 2,
  /** Anzahl DCA-Tasten im Bildschirm (Foto: 2 Spalten x 8). */
  dcaCount: 16,
  /** Regler pro Dynamics-Block im Bildschirm. */
  dynamicsKnobs: 5,
  /** EQ-Bänder im Bildschirm (oben nach unten) und Regler pro Band. */
  eqBands: ['HIGH', 'HIGH-MID', 'LOW-MID', 'LOW'],
  eqKnobsPerBand: 3,
  /** Innenabstand und Spaltenabstand des Bildschirmrasters (wie .ql1-screen in ql1.css). */
  screenPadding: 2,
  screenGap: 2,
  /**
   * Function Access Area rechts (Handbuch S. 20, Nr. 5–9, Foto: 2 Spalten).
   * Reihenfolge = Rasterreihenfolge (zeilenweise, 2 Spalten).
   */
  // UNSICHER: Auf dem Foto sind die Tasten als Symbole dargestellt; hier
  // werden die Handbuch-Namen als Text gezeigt.
  functionAccess: [
    { id: 'sends-on-fader', label: 'SENDS ON FADER' },
    { id: 'ch-job', label: 'CH JOB' },
    { id: 'io-device', label: 'I/O DEVICE' },
    { id: 'monitor', label: 'MONITOR' },
    { id: 'rack', label: 'RACK' },
    { id: 'monitor-level', label: 'MONITOR LEVEL', knob: true }
  ],
  /**
   * Tasten unter dem METER-Feld (Handbuch S. 20, Nr. B SETUP, C RECORDER).
   * Das SCENE-Feld darunter (Nr. D) ist data-control="screen-scene".
   */
  // UNSICHER: Lage/Größe der Tasten am Foto nicht lesbar; nach Handbuch-Nummerierung angeordnet.
  functionAccessBottom: [
    { id: 'setup', label: 'SETUP' },
    { id: 'recorder', label: 'RECORDER' }
  ],
  /** Reiter im DCA-Feld (Handbuch S. 41). */
  dcaTabs: ['DCA', 'MUTE'],
  /** Funktionsleiste unten (Foto: Brightness-Regler + Scene). */
  functionBarItems: ['BRIGHTNESS A.LAMP', 'BRIGHTNESS PANEL', 'BRIGHTNESS LAMP', 'SCENE SELECT']
};

/** Selected Channel section (Handbuch S. 13, Nr. 1–8). Koordinaten absolut. */
export const SELECTED_CHANNEL = {
  x: 648,
  y: 108,
  width: 160,
  height: 300,
  /** Beschriftete Bereiche (Tabs) – absolute Koordinaten. */
  groups: {
    gain: { x: 650, y: 112, width: 76, label: 'GAIN' },
    dynamics1: { x: 730, y: 112, width: 76, label: 'DYNAMICS 1' },
    pan: { x: 650, y: 157, width: 76, label: 'PAN' },
    dynamics2: { x: 730, y: 157, width: 76, label: 'DYNAMICS 2' },
    hpf: { x: 650, y: 202, width: 156, label: 'HPF' },
    equalizer: { x: 650, y: 246, width: 156, label: 'EQUALIZER' },
    touchAndTurn: { x: 650, y: 358, width: 66, label: 'TOUCH AND TURN' }
  },
  /** Drehregler: Mittelpunkt absolut, Kappenfarbe als CSS-Variable. */
  knobs: [
    { id: 'gain', label: 'GAIN', cx: 687, cy: 140, cap: 'var(--knob-cap-white)' },
    { id: 'dynamics1', label: 'DYNAMICS 1', cx: 761, cy: 140, cap: 'var(--knob-cap-grey)' },
    { id: 'pan', label: 'PAN', cx: 687, cy: 185, cap: 'var(--knob-cap-red)' },
    { id: 'dynamics2', label: 'DYNAMICS 2', cx: 761, cy: 185, cap: 'var(--knob-cap-grey)' },
    { id: 'hpf', label: 'HPF FREQUENCY', cx: 723, cy: 230, cap: 'var(--knob-cap-mint)', caption: 'FREQUENCY' },
    { id: 'eq-q', label: 'EQ Q', cx: 678, cy: 278, cap: 'var(--knob-cap-teal)', caption: 'Q' },
    { id: 'eq-frequency', label: 'EQ FREQUENCY', cx: 722, cy: 287, cap: 'var(--knob-cap-teal)', caption: 'FREQUENCY' },
    { id: 'eq-gain', label: 'EQ GAIN', cx: 766, cy: 278, cap: 'var(--knob-cap-teal)', caption: 'GAIN' }
  ],
  /** Durchmesser der Selected-Channel-Regler. */
  knobDiameter: 30,
  /** EQ-Bandtasten (Handbuch Nr. 7) – y absolut, x-Mittelpunkte absolut. */
  eqKeys: {
    centerY: 332,
    centers: [668, 704, 740, 776],
    labels: ['LOW', 'LOW-MID', 'HIGH-MID', 'HIGH'],
    /** Im Foto leuchtet HIGH grün. */
    litIndex: 3
  },
  /** Trennlinie über den EQ-Tasten. */
  eqSeparatorY: 308,
  /** TOUCH AND TURN Regler (Handbuch Nr. 8), silberner Knopf mit LED darunter. */
  // UNSICHER: Die LED zeigt laut Handbuch die Farbe des am Bildschirm
  // gewählten Reglers; hier fest hellblau dargestellt.
  touchAndTurn: { cx: 684, cy: 390, diameter: 34, ledOffsetY: 24, ledWidth: 14, ledHeight: 3 }
};

/** USER DEFINED KEYS [1]–[12] (Handbuch S. 14). */
export const USER_DEFINED_KEYS = {
  x: 820,
  y: 112,
  width: 102,
  height: 256,
  label: 'USER DEFINED KEYS',
  keyCount: 12,
  columnCenters: [19, 60],
  rowCenters: [33, 68, 116, 150, 200, 233],
  separators: [86, 168, 250],
  /** Im Foto leuchtet Taste 4 orange. */
  litKey: 4
  // UNSICHER: USER DEFINED KNOBS sind auf dem QL1-Foto nicht erkennbar und
  // werden deshalb nicht dargestellt.
};

/** FADER BANK section (Handbuch S. 14). */
export const FADER_BANK = {
  x: 738,
  y: 380,
  width: 172,
  height: 60,
  label: 'FADER BANK',
  /** Tastenmittelpunkte relativ zur Sektion. */
  keyCentersX: [31, 72, 113, 154],
  keyCenterY: 33,
  // UNSICHER: Beschriftung am Foto nur schwer lesbar; das Handbuch nennt für
  // die QL5 [1–32]/[33–64]/[STIN/DCA]/[MIX/MATRIX]. Für die QL1 (16 Fader)
  // wird 1-16 / 17-32 angenommen.
  keyLabels: ['1-16', '17-32', 'ST IN/DCA', 'MIX/MATRIX'],
  /** Untere Zweitbeschriftung (Custom Fader Banks B1–B4, Handbuch S. 22). */
  customLabels: ['B1', 'B2', 'B3', 'B4'],
  customLabelOffsetY: 15,
  /** LED-Anzeigen A/B links (Foto: A leuchtet gelbgrün). */
  bankLeds: { x: 9, yA: 22, yB: 46, diameter: 4 },
  litKey: 0
};

/** Channel-Strip-Bereich (Handbuch: Channel Strip section + Master section). */
export const STRIPS = {
  /** Oberkante und Unterkante des Strip-Rahmens (absolut). */
  frameTop: 492,
  frameBottom: 1112,
  /** Linke Kante von Kanal 1 (absolut). */
  firstStripX: 65,
  /** Kanalbreite = Abstand der Kanalmitten (Foto: ca. 43 px). */
  pitch: 43,
  /** Anzahl der Channel-Fader (QL1: 16 + 2). */
  channelCount: 16,
  /** Nach so vielen Kanälen folgt eine Lücke (Foto: Block 1–8 | 9–16). */
  groupSize: 8,
  groupGap: 24,
  /** Master-Sektion (A/B = STEREO/MONO im Grundzustand, Handbuch S. 14). */
  masterFrameX: 801,
  masterFrameWidth: 94,
  masterFirstStripX: 805,
  masterLabels: ['A', 'B'],
  masterNames: ['ST L', 'MONO'],
  /** Rahmeninnenabstand um die Kanäle. */
  framePadding: 3,
  frameLineWidth: 1.2
};

/**
 * Vertikale Gliederung eines Channel Strips (y relativ zu STRIPS.frameTop).
 * Reihenfolge laut Handbuch S. 12: SEL, CUE, Meter, ON, Name, Farbe, Fader.
 */
export const STRIP_LAYOUT = {
  numberCenterY: 7,
  numberFontSize: 7,
  selCenterY: 39,
  /** Hellgrauer Steg unter der SEL-Reihe (Foto). */
  selBandY: 52,
  selBandHeight: 6,
  cueCenterY: 77,
  meterTopY: 96,
  ledPitch: 10,
  ledWidth: 11,
  ledHeight: 5,
  ledLabelFontSize: 5.5,
  onCenterY: 174,
  /** Rahmen um Kanalname + Farbleiste (Foto: eigene Box). */
  nameFrameTop: 196,
  nameFrameBottom: 272,
  nameDisplayTop: 205,
  nameDisplayHeight: 32,
  nameDisplayInset: 4,
  nameFontSize: 9.5,
  nameSubFontSize: 4.5,
  colorBarTop: 255,
  colorBarHeight: 5,
  colorBarInset: 5,
  /** Faderbereich. */
  faderTrackTop: 326,
  faderTrackBottom: 548,
  channelNumberBottomY: 606
};

/**
 * Meter-LEDs (Handbuch Nr. 3). Farbe von oben nach unten laut Foto:
 * rot, 3x orange, 2x gelbgrün.
 */
// UNSICHER: Die Skalenbeschriftungen sind am Foto nur grob lesbar
// (OVER, -6, -12, -18, -30, -60).
export const METER_LEDS = [
  { label: 'OVER', color: 'var(--led-red)', thresholdDb: 0 },
  { label: '-6', color: 'var(--led-orange)', thresholdDb: -6 },
  { label: '-12', color: 'var(--led-orange)', thresholdDb: -12 },
  { label: '-18', color: 'var(--led-orange)', thresholdDb: -18 },
  { label: '-30', color: 'var(--led-green)', thresholdDb: -30 },
  { label: '-60', color: 'var(--led-green)', thresholdDb: -60 }
];

/** Fader (100 mm Motorfader, +10 dB bis -∞ laut Datenblatt). */
export const FADER = {
  /** Breite des Schlitzes. */
  slotWidth: 4,
  /** Kappe (Foto: silbern, gerillt, Mittellinie). */
  capWidth: 30,
  capHeight: 42,
  capCornerRadius: 3,
  // UNSICHER: Auf dem Foto zeigen die Master-Fader (A/B) eine rote statt
  // dunkle Mittellinie; das wird so übernommen, ist aber nicht dokumentiert.
  /** Anzahl Rillen pro Kappenhälfte. */
  capGrooves: 3,
  /** Skalenstriche: Länge links/rechts vom Schlitz, Schriftgröße der Zahlen. */
  tickLength: 8,
  tickMinorLength: 5,
  scaleFontSize: 5.5,
  /** Horizontaler Abstand der Skalenzahl von der Schlitzmitte (Foto: rechts neben der Kappe). */
  scaleLabelOffsetX: 17,
  /** Platz für die Skalenzahl rechts davon (zwei Ziffern). */
  scaleLabelRoom: 8,
  /** Startwert aller Fader in dB (Foto: alle ungefähr bei 0 dB). */
  defaultDb: 0,
  /** Kleinster endlicher Wert vor -∞ (Datenblatt: +10 dB bis -138 dB, -∞). */
  lowestFiniteDb: -138
};

/**
 * Faderskala: Position entlang des Weges (0 = oben, 1 = unten) → dB.
 * Zwischen den Marken wird linear interpoliert.
 */
// UNSICHER: Die Positionen wurden am Foto abgeschätzt; die genaue Fader-
// kennlinie von Yamaha ist nicht dokumentiert. Die Marke -50 ist am Foto
// erkennbar, aber nicht sicher lesbar.
export const FADER_SCALE = [
  { db: 10, position: 0.0, label: '10' },
  { db: 5, position: 0.1, label: '5' },
  { db: 0, position: 0.21, label: '0' },
  { db: -5, position: 0.33, label: '5' },
  { db: -10, position: 0.45, label: '10' },
  { db: -20, position: 0.58, label: '20' },
  { db: -30, position: 0.7, label: '30' },
  { db: -40, position: 0.8, label: '40' },
  { db: -50, position: 0.87, label: '50' },
  { db: -60, position: 0.93, label: '60' },
  { db: -Infinity, position: 1.0, label: '∞' }
];

/** Drehregler-Verhalten. */
export const KNOB = {
  /** Gesamter Drehwinkel (Grad) von Minimum bis Maximum. */
  sweepDegrees: 300,
  /** Pixel vertikaler Zieh-Weg für den vollen Regelbereich. */
  dragPixelsFullRange: 160,
  /** Anzahl Rippen am Reglerkörper. */
  ribs: 18,
  /** Verhältnis Kappe zu Gesamtdurchmesser. */
  capRatio: 0.56,
  /** Startwert (0..1). */
  defaultValue: 0.5
};

/**
 * Kanalfarben (Handbuch: 9 Optionen inkl. OFF). Demo-Belegung wie auf dem
 * Yamaha-Produktfoto.
 */
export const CHANNEL_COLORS = {
  blue: 'var(--ch-blue)',
  orange: 'var(--ch-orange)',
  yellow: 'var(--ch-yellow)',
  indigo: 'var(--ch-indigo)',
  cyan: 'var(--ch-cyan)',
  purple: 'var(--ch-purple)',
  red: 'var(--ch-red)',
  green: 'var(--ch-green)'
};

/** Farbbelegung pro Kanalpaar (1/2, 3/4, …) laut Foto. */
export const DEMO_CHANNEL_COLOR_PAIRS = [
  'blue', 'orange', 'yellow', 'indigo', 'cyan', 'purple', 'red', 'green'
];

/** Masterfarbe (Foto: ST L / MONO orange). */
export const DEMO_MASTER_COLOR = 'orange';

/** Grundzustand der Demo laut Foto: Kanal 1 SEL + CUE, alle ON. */
export const DEMO_STATE = {
  selectedChannel: 1,
  cueChannels: [1],
  allOn: true,
  /**
   * Simulierter Meterpegel = Faderwert minus dieser Abstand (dB), damit die
   * Meter-LEDs auf Faderbewegungen reagieren. Kein echtes Audiosignal.
   */
  meterOffsetDb: 14
};

/**
 * Seitenlayout, Skalierung und Zoom (js/layout.js, js/scaling.js, js/zoom.js).
 * Alle Breiten in CSS-Pixeln. Die Breakpoints werden von layout.js als
 * body[data-layout] / body[data-height] gesetzt; das CSS fragt diese
 * Attribute ab (kein zweiter, abweichender Zahlenwert im CSS).
 */
export const LAYOUT = {
  breakpoints: {
    /** Bis zu dieser Fensterbreite liegt der Chat UNTEN (data-layout="stacked"), darüber rechts ("wide"). */
    stackedMaxWidthPx: 768,
    /** Bis zu dieser Fensterhöhe gilt der kompakte Kopf (data-height="short"), z. B. Handy quer. */
    shortMaxHeightPx: 520
  },
  chat: {
    /** Breite des Chat-Panels rechts (wide). */
    widthPx: 340,
    /** Schmalere Breite auf niedrigen Bildschirmen (Handy quer). */
    widthShortPx: 280,
    /** Breite des eingeklappten Panels rechts (nur der Knopf). */
    collapsedWidthPx: 52,
    /** Maximale Höhe des Panels unten (stacked) als Anteil der Fensterhöhe. */
    stackedMaxHeightFraction: 0.4
  },
  scale: {
    /**
     * Obergrenze der Gesamt-Skalierung (Anpassung × Zoom), 1 = Originalgröße
     * der Design-Koordinaten. Über 1 wird nur durch Zoom gegangen.
     */
    totalMax: 3.5,
    /** Obergrenze der reinen Anpassung an den Platz (ohne Zoom). 1 = nie größer als Designgröße. */
    fitMax: 1.5,
    /** Untergrenze (Schutz gegen winzige Container). */
    min: 0.05
  },
  zoom: {
    /** 1 = Gesamtansicht (Konsole passt komplett in den Bereich). */
    min: 1,
    max: 10,
    /** Faktor pro Druck auf + / −. */
    step: 1.35,
    /**
     * Auto-Zoom auf das Ziel: Das Ziel soll mindestens so viele Bildschirm-
     * pixel groß sein (größere Kante). Apple HIG / Material: ca. 44 px zum Tippen.
     */
    targetMinPx: { stacked: 44, wide: 36 },
    /** … aber höchstens diesen Anteil der kleineren Bereichskante füllen (Kontext bleibt sichtbar). */
    targetMaxViewportFraction: 0.5,
    /**
     * Große Ziele (z. B. Leinwand des Beamers): Der Zoom (auch Zonen-Zoom mit
     * ZOOM_GUIDE.zone.minZoomFactor) wird so begrenzt, dass das Ziel höchstens
     * diesen Anteil der Bereichsbreite bzw. -höhe füllt – es bleibt ganz sichtbar.
     */
    targetFitFraction: 0.92
  }
};

/**
 * Zoom-Führung bei Tutorial-Schritten (alle Geräte: QL1, Chamsys, MA …),
 * umgesetzt in js/layout.js, js/zoomZone.js und js/pinchZoom.js.
 * Ablauf pro Schritt: zurück zur Gesamtansicht → Zoom-Zone rot blinkend
 * umranden → erst ein Tippen in die Zone zoomt hinein → „Gesamtansicht“
 * zoomt wieder heraus, die Zone erscheint erneut.
 */
export const ZOOM_GUIDE = {
  /** true = altes Verhalten (sofort auf das Ziel zoomen, keine Zone). */
  autoZoomOnStep: false,
  /** Schalter „Auto“ in der Zoom-Leiste anzeigen (schaltet autoZoomOnStep um). */
  showAutoToggle: false,
  /** Bei jedem neuen Schritt (Start, Weiter, Zurück) zuerst zur Gesamtansicht. */
  resetToOverviewOnStep: true,
  zone: {
    /** Zoom-Zone anzeigen (false = nur der Rahmen um das Bedienelement). */
    enabled: true,
    /**
     * Mindest-Zoomfaktor beim Tippen in die Zone (relativ zur Gesamtansicht).
     * Greift, wenn das Ziel laut LAYOUT.zoom.targetMinPx schon groß genug wäre,
     * damit die Zone auch auf großen Bildschirmen spürbar vergrößert.
     */
    minZoomFactor: 2,
    /** Unter diesem erreichbaren Faktor lohnt sich keine Zone (z. B. Obergrenze erreicht). */
    minUsefulZoomFactor: 1.15,
    /**
     * Zoom-Fahrt beim Tippen in die Zone: Dauer (ms) und Easing-Kurve
     * (Name aus EASINGS in js/zoomAnimation.js). Start ist immer der aktuelle
     * Zoom/Scroll des Users. 0 = sofort. prefers-reduced-motion = sofort.
     */
    zoomAnimationMs: 1100,
    zoomEasing: 'easeInOutCubic',
    /**
     * Die Zone bleibt antippbar, solange der aktuelle Zoom unter dem Zoomwert
     * der Zone liegt (auch teilweise gezoomt). Ab Zielzoom minus diese Toleranz
     * ruht sie.
     */
    restZoomTolerance: 0.02,
    /** Ein Tipp darf sich höchstens so weit bewegen (Bildschirm-Pixel), sonst gilt es als Wischen. */
    tapSlopPx: 10,
    /** So lange (ms) nach einem Zonen-Tipp wird das folgende click-Ereignis verworfen. */
    clickSwallowMs: 500,
    /** Tippen direkt auf das markierte Bedienelement bedient es normal (kein Zoom). */
    targetTapPassesThrough: true,
    /** Farbe der Zone (wie der Highlight-Rahmen, aber gestrichelt + Füllung). */
    color: '#ff2d2d',
    /** Rahmenbreite (Bildschirm-Pixel). */
    outlineWidthScreenPx: 3,
    /** Eckenradius (Bildschirm-Pixel). */
    radiusScreenPx: 10,
    /** Dauer eines Blink-Zyklus. */
    blinkMs: 900,
    /** Deckkraft des Rahmens im dunkelsten Moment des Blinkens (0–1). */
    blinkMinOpacity: 0.2,
    /** Deckkraft der Füllung (0–1), damit die Zone als Fläche erkennbar ist. */
    fillOpacity: 0.08,
    /** Hinweistext oben in der Zone. */
    label: '🔍 Antippen zum Vergrößern',
    /** Schriftgröße des Hinweises (Bildschirm-Pixel). */
    labelFontScreenPx: 12,
    /** CSS-Klasse des Overlays. */
    overlayClass: 'zoom-zone'
  },
  overviewButton: {
    /** Knopf oben/unten in der Ansicht, sichtbar sobald gezoomt ist. */
    enabled: true,
    label: '⤢ Gesamtansicht',
    /** Kurzform, wenn die Vollform nirgends frei Platz hat. */
    compactLabel: '⤢',
    /**
     * Reihenfolge der Positionen (vertikal-horizontal). Die erste ohne
     * Überlappung mit Ziel und Zoom-Leiste gewinnt.
     */
    positions: ['bottom-right', 'bottom-left', 'top-right', 'top-left', 'top-center', 'bottom-center'],
    /** Abstand zum Rand des sichtbaren Bereichs. */
    marginPx: 12,
    /** Freier Rand um das markierte Ziel (Bildschirm-Pixel). */
    targetClearancePx: 12,
    /** Freier Rand um die Zoom-Leiste (sie liegt unten rechts in der Ansicht). */
    zoomBarGapPx: 8
  },
  /**
   * Bewegung (js/zoomCamera.js): jede Zoom-Fahrt ist EINE Transform
   * (translate + scale) ohne Layout pro Frame. Zonen-Zoom und „Gesamtansicht“
   * nutzen zone.zoomAnimationMs / zone.zoomEasing.
   */
  motion: {
    /** Dauer (ms) der Fahrt für + / − in der Zoom-Leiste. */
    stepAnimationMs: 350,
    stepEasing: 'easeInOutCubic',
    /** Ausgleich nach Pinch / Strg+Rad in die erreichbare Lage (Scrollgrenzen). */
    settleMs: 220,
    settleEasing: 'easeOutCubic',
    /** Während einer Geste darf der Inhalt so weit (Anteil der Bereichsgröße) über den Rand gezogen werden. */
    overscrollFraction: 0.35,
    /** Unter dieser Verschiebung (Bildschirm-Pixel) gibt es keine Fahrt. */
    minTravelPx: 0.5,
    /** Strg+Rad / Trackpad-Pinch: so lange (ms) ohne Ereignis gilt die Geste als beendet. */
    wheelIdleMs: 140
  },
  pinch: {
    /** Zwei-Finger-Zoom auf der Pult-Fläche (Touch). */
    enabled: true,
    /** Zoombereich beim Pinchen (wie Zoom-Leiste). */
    minZoom: LAYOUT.zoom.min,
    maxZoom: LAYOUT.zoom.max,
    /** Kleinster Fingerabstand, ab dem gerechnet wird (Schutz vor Division durch ~0). */
    minFingerDistancePx: 8,
    /** Desktop: Strg/⌘ + Mausrad und Trackpad-Pinch (kommt als wheel mit ctrlKey). */
    wheel: true,
    /** Zoomänderung pro Pixel Mausrad (exponentiell). */
    wheelSensitivity: 0.0025
  }
};

/** Seiten-Layout und Lade-Ablauf (app.js). */
export const APP = {
  /** Kurze Pausen, damit die Prozentanzeige sichtbar fortschreitet (ms). */
  loadingStepDelayMs: 150,
  loadingFinishDelayMs: 250,
  progress: { start: 10, modulesLoaded: 40, consoleBuilt: 60, rearBuilt: 70, stageMixBuilt: 80, tutorialsLoaded: 90, done: 100 }
  // Tutorials: siehe js/tutorials/data/index.js
};
