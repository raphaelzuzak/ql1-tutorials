/**
 * atem-mini-pro/config.js – Maße, Positionen und Texte der Videoregie
 * Blackmagic Design ATEM Mini Pro (plus Multiview-Monitor am HDMI-Ausgang).
 *
 * Koordinatensystem: Designpixel, Ursprung oben links, 1320 × 860. Alles wird
 * per CSS-Transformation auf den verfügbaren Platz skaliert (js/scaling.js).
 * Keine Maße im Zeichencode (console.js / multiview.js).
 *
 * Aufbau laut Handbuch „ATEM Mini Installation and Operation Manual“
 * (Abschnitt „Switching your Production“, Bedienfeld-Abbildungen) und
 * Produktfotos (blackmagicdesign.com/products/atemmini):
 *  links    Audio: MIC 1, MIC 2 und je Eingang 1–4 Pegel ▲/▼, ON, OFF, AFV
 *  unten    große Eingangstasten 1–4 (rot = Program, grün = Preview)
 *  Mitte    PICTURE IN PICTURE, KEY, DURATION, große CUT- und AUTO-Taste
 *  rechts   EFFECT (Übergangsarten), STILL, FTB
 *  außen    DISK, RECORD, STREAM, VIDEO OUT (1–4, PGM, M/V)
 * Bereiche (Gehäuse-Koordinaten) sind relativ zur linken oberen Ecke des
 * Gehäuses (BODY.x / BODY.y).
 */
// UNSICHER: Die Anordnung ist eine eigene, vereinfachte Nachzeichnung (Draufsicht
// ohne Perspektive); Abstände und Tastengrößen sind nicht maßstabsgetreu.

/** Gesamte Zeichenfläche. */
export const DESIGN = { width: 1320, height: 860 };

/** Gehäuse des ATEM Mini Pro. */
export const BODY = {
  x: 40,
  y: 420,
  width: 1240,
  height: 420,
  radius: 26,
  /** Schriftzug oben links (kein Logo, nur Modellname). */
  model: { x: 30, y: 10, width: 260, height: 28, fontSize: 18, text: 'ATEM Mini Pro' }
};

/** Kleine Tasten (Audio, PIP, KEY, DURATION, EFFECT, DISK …). */
export const SMALL_KEY = {
  width: 52,
  height: 26,
  radius: 4,
  fontSize: 10,
  /** Abstand zwischen zwei Tasten nebeneinander. */
  gapX: 8,
  /** Bereichsüberschrift (z. B. „PICTURE IN PICTURE“) über den Tasten. */
  captionFontSize: 10,
  captionHeight: 16,
  captionGap: 4
};

/** Große Tasten (Eingänge 1–4, CUT, AUTO, FTB). */
export const BIG_KEY = {
  size: 96,
  radius: 10,
  fontSize: 34,
  /** Schrift für CUT/AUTO/FTB. */
  wordFontSize: 22,
  /** Oberkante aller großen Tasten (Gehäuse-Koordinaten). */
  y: 280,
  /** Mittenabstand nebeneinanderliegender großer Tasten. */
  pitch: 112
};

/** Audio-Bereich: je Kanal eine Spalte kleiner Tasten. */
export const AUDIO = {
  /** Oberkante der Kanalüberschrift (MIC 1, 1 …). */
  captionY: 46,
  /** Tasten einer Spalte von oben nach unten (Schlüssel → Beschriftung). */
  rows: [
    { key: 'up', label: '▲', ariaLabel: 'Pegel lauter', y: 68 },
    { key: 'down', label: '▼', ariaLabel: 'Pegel leiser', y: 100 },
    { key: 'on', label: 'ON', ariaLabel: 'Audio immer an', y: 142 },
    { key: 'off', label: 'OFF', ariaLabel: 'Audio aus', y: 174 },
    { key: 'afv', label: 'AFV', ariaLabel: 'Audio folgt Video', y: 206 }
  ],
  /** Mikrofon-Spalten (ohne AFV) links neben den Eingängen. */
  mics: [
    { id: 'mic1', label: 'MIC 1', centerX: 60 },
    { id: 'mic2', label: 'MIC 2', centerX: 124 }
  ],
  /** Tasten, die Mikrofone nicht haben. */
  micSkip: ['afv'],
  /** Pegel in dB: Start, Schritt je Tastendruck, Grenzen (Anzeige im Multiview). */
  level: { defaultDb: 0, stepDb: 1, minDb: -60, maxDb: 6 },
  /** Startzustand ON/OFF/AFV je Kanal. */
  defaultMode: { mic1: 'off', mic2: 'off', input: 'afv' }
};

/** Eingänge 1–4 (große Tasten, darüber die Audio-Spalten). */
export const INPUTS = {
  count: 4,
  /** Linke Kante der großen Taste 1 (Gehäuse-Koordinaten). */
  firstX: 190,
  /** Beschriftung der Quelle (Multiview, Chat). */
  names: ['Kamera 1', 'Kamera 2', 'Kamera 3', 'Laptop'],
  /** Bildfarbe je Quelle im Multiview (Platzhalterbild). */
  colors: ['#2c6fbf', '#3c9a52', '#b0692a', '#7d4cb3'],
  /** Eingang, der im Bild-in-Bild erscheint (Handbuch: „Input 1 is the default picture in picture source“). */
  pipSource: 1,
  /** Startzustand (Program/Preview). */
  program: 1,
  preview: 2
};

/** Mitte: PICTURE IN PICTURE, KEY, DURATION, CUT, AUTO. */
export const MIDDLE = {
  x: 650,
  /**
   * PICTURE IN PICTURE: ON/OFF und vier Positionstasten (Handbuch „Using Picture in
   * Picture“: „press ‚on‘ … to select a different position, press any of the position
   * buttons“). Quelle im Bild ist Eingang 1 (INPUTS.pipSource).
   */
  pip: {
    captionY: 46,
    keyY: 68,
    keys: [{ key: 'on', label: 'ON' }, { key: 'off', label: 'OFF' }],
    caption: 'PICTURE IN PICTURE',
    /** Zweite Reihe: Position des Bildes (Ecken). */
    // UNSICHER: Beschriftung/Anordnung der Positionstasten am echten Gerät ist nachempfunden.
    positionsY: 100,
    positions: [
      { key: 'tl', label: '◤', name: 'oben links' },
      { key: 'tr', label: '◥', name: 'oben rechts' },
      { key: 'bl', label: '◣', name: 'unten links' },
      { key: 'br', label: '◢', name: 'unten rechts' }
    ],
    defaultPosition: 'br'
  },
  key: { captionY: 142, keyY: 164, keys: [{ key: 'on', label: 'ON' }, { key: 'off', label: 'OFF' }], caption: 'KEY' },
  duration: {
    captionY: 206,
    keyY: 228,
    caption: 'DURATION',
    /** Übergangsdauer in Sekunden (Handbuch: „Now press a duration you want for the mix“). */
    // UNSICHER: Werte 0.5/1.0/1.5/2.0 s; im Handbuch sind 1.5 und 2.0 lesbar.
    values: [0.5, 1.0, 1.5, 2.0],
    defaultValue: 1.0
  },
  /** CUT links, AUTO rechts daneben (große Tasten). */
  cut: { x: 650, label: 'CUT' },
  auto: { x: 762, label: 'AUTO' }
};

/** Rechts: EFFECT (Übergangsarten), STILL, FTB. */
export const EFFECTS = {
  x: 890,
  captionY: 46,
  caption: 'EFFECT',
  /** 2 Reihen × 3 Tasten (Getting Started: mix, dip, DVE push, DVE squeeze, vertical/horizontal wipe). */
  rowsY: [68, 100],
  perRow: 3,
  items: [
    { key: 'mix', label: 'MIX', name: 'Mix (Überblendung)' },
    { key: 'dip', label: 'DIP', name: 'Dip (über Farbe)' },
    { key: 'wipe-h', label: 'WIPE ⇆', name: 'Wipe horizontal' },
    { key: 'wipe-v', label: 'WIPE ⇅', name: 'Wipe vertikal' },
    { key: 'push', label: 'PUSH', name: 'DVE Push' },
    { key: 'squeeze', label: 'SQZ', name: 'DVE Squeeze' }
  ],
  defaultKey: 'mix',
  /** STILL-Taste (Standbild aus dem Media Player) unter den Effekten. */
  still: { y: 142, label: 'STILL' },
  /** Fade to Black (große Taste). */
  ftb: { x: 890, label: 'FTB' }
};

/** Außen rechts: DISK, RECORD, STREAM, VIDEO OUT. */
export const OUTPUTS = {
  x: 1110,
  disk: { captionY: 46, keyY: 68, caption: 'DISK', keys: [{ key: '1', label: '1' }, { key: '2', label: '2' }] },
  record: { captionY: 110, keyY: 132, caption: 'RECORD', keys: [{ key: 'rec', label: 'REC' }, { key: 'stop', label: 'STOP' }] },
  stream: { captionY: 174, keyY: 196, caption: 'STREAM', keys: [{ key: 'onair', label: 'ON AIR' }, { key: 'off', label: 'OFF' }] },
  videoOut: {
    captionY: 238,
    caption: 'VIDEO OUT',
    rowsY: [260, 292, 324, 356],
    keys: [
      { key: '1', label: '1' }, { key: '2', label: '2' },
      { key: '3', label: '3' }, { key: '4', label: '4' },
      { key: 'pgm', label: 'PGM' }, { key: 'mv', label: 'M/V' }
    ],
    /** Handbuch S. 35: „The default output source for ATEM Mini Pro is the multiview“. */
    defaultKey: 'mv'
  }
};

/** Multiview-Monitor am HDMI-Ausgang (über dem Gehäuse). */
export const MONITOR = {
  x: 340,
  y: 16,
  width: 640,
  height: 360,
  bezel: 10,
  radius: 8,
  /** Fuß unter dem Monitor. */
  stand: { width: 140, height: 26, neckWidth: 36, neckHeight: 14 },
  caption: { text: 'HDMI OUT', fontSize: 12, height: 16, gap: 4 },
  /** Raster des Multiview (Anteile der Bildfläche): oben PVW|PGM, darunter 4 Eingänge, darunter 4 Status-Kacheln. */
  grid: { topRowFraction: 0.5, rowFraction: 0.25, columns: 4 },
  labelFontSize: 11,
  tileLabelFontSize: 10,
  sourceFontSize: 18,
  /** Rahmenbreite (Tally) in Designpixeln. */
  tallyWidth: 3
};

/** Überlagerungen im Programmbild (Multiview/PGM): Bild-in-Bild, Key-Grafik, Standbild. */
export const OVERLAY = {
  /** Breite des PIP-Fensters als Anteil der Bildbreite und Abstand zum Rand (Designpixel). */
  pipWidthFraction: 0.3,
  pipMargin: 8,
  pipBorder: 2,
  pipFontSize: 10,
  /** Key-Grafik (Lower Third) unten im Bild. */
  keyLabel: 'KEY · Titel',
  keyFontSize: 12,
  stillLabel: 'STILL · Standbild',
  stillFontSize: 18
};

/** Erklärung neben dem Monitor (Tally-Farben, Modus). */
export const LEGEND = {
  x: 1010,
  y: 40,
  width: 280,
  lineHeight: 26,
  fontSize: 13,
  swatch: 14,
  items: [
    { color: 'program', text: 'Rot = PROGRAM (on air)' },
    { color: 'preview', text: 'Grün = PREVIEW (als Nächstes)' }
  ],
  mode: 'Modus: Program/Preview'
};

/** Hinweise links neben dem Monitor. */
export const INFO = {
  x: 30,
  y: 40,
  width: 290,
  fontSize: 13,
  lineHeight: 22,
  lines: [
    'ATEM Mini Pro – Videoregie',
    '4 × HDMI-Eingang, USB-Aufnahme,',
    'Streaming per Ethernet.',
    'HDMI OUT zeigt das Multiview (M/V).'
  ]
};

/** Dialog „ATEM Software Control“ (Tutorial-Fenster über dem Monitor). */
export const SOFTWARE_WINDOW = {
  x: 360,
  y: 40,
  width: 600,
  height: 300
};

/** Simulation: Sekundentakt der Aufnahmezeit und Startwerte. */
export const SIMULATION = {
  recordTickMs: 1000,
  /** Millisekunden pro Sekunde (Übergangsdauer in s → ms). */
  msPerSecond: 1000
};

/**
 * Anschluss HDMI OUT (Gehäuse-Koordinaten, oberer Rand, frei von Tasten).
 * Ziel für Verbindungs-Tutorials (data-control `atem-hdmi-out`, Ziel-Schlüssel `atem-hdmi-out`).
 * UNSICHER: Am echten Gerät sitzt die Buchse an der Rückseite; hier vereinfacht auf der Draufsicht.
 */
export const PORT_HDMI_OUT = { x: 560, y: 8, width: 110, height: 22, radius: 4, fontSize: 11, label: 'HDMI OUT' };
