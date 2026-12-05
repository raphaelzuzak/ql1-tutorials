/**
 * rear/config.js – Positionen, Größen und Texte der QL1-Rückseite.
 *
 * Koordinatensystem: Design-Pixel, Ursprung oben links, REAR.width x
 * REAR.height. Abgemessen an der offiziellen Yamaha-Rückansicht des QL1
 * (Produktfoto), skaliert auf REAR.width und mit Raster überlagert.
 * Bezeichnungen und Funktionen nach dem QL5/QL1 Owner's Manual, „Rear panel“
 * (S. 16–17). Das Handbuch-Diagramm zeigt die QL5; maßgeblich für die
 * Anordnung der QL1 ist deshalb das Foto.
 *
 * Alle x/y-Werte sind absolut. "cx/cy" = Mittelpunkt, "x/y" = linke obere Ecke.
 * Unsichere Werte sind mit `// UNSICHER:` oder `// ANNAHME:` markiert.
 */

/** Gesamtmaße der Rückansicht (inkl. Seitenwangen und Füße). */
export const REAR = {
  width: 1200,
  height: 720,
  cornerRadius: 18,
  /** Seitliche Wangen/Griffe (Foto: hellere, gerundete Seitenteile). */
  sideCheekWidth: 22,
  /** Oberer Gehäuserand. */
  topRimHeight: 26,
  /** Oberes Blendenfeld (Logo, LAMP) und Stufe zur Anschlussfläche. */
  upperPanel: { x: 30, y: 26, width: 1140, height: 172 },
  /** Unterkante des Gehäuses (darunter die Füße). */
  bodyBottom: 690
};

/** Gerätefüße unten. */
export const FEET = { y: 686, height: 30, width: 66, xs: [30, 1104], cornerRadius: 8 };

/** Gehäuseschrauben im oberen Blendenfeld. */
export const PANEL_SCREWS = { cy: 80, xs: [95, 345, 600, 857, 1110], radius: 7 };

/** Branding (dekorativ, nicht interaktiv). */
export const REAR_BRANDING = {
  emblem: { cx: 118, cy: 135, radius: 33, innerRatio: 0.7 },
  wordmark: { x: 160, cy: 135, fontSize: 64 },
  model: { x: 945, cy: 132, fontSize: 44 },
  modelSubtitle: { x: 982, cy: 162, fontSize: 7 }
  // UNSICHER: Logo/Schriftzüge nur angenähert, keine Markengrafik.
};

/** Gemeinsame Maße der Steckverbinder. */
export const CONNECTOR = {
  /** Außenradius XLR-3 (Flansch). */
  xlrRadius: 28,
  /** Abstand der Befestigungsschrauben vom Mittelpunkt (diagonal). */
  xlrScrewOffset: 31,
  screwRadius: 5,
  /** PUSH-Lasche über Buchsen (female). */
  pushTab: { offsetY: -33, width: 26, height: 10, fontSize: 6 },
  /** Nummernreiter über den Anschlüssen. */
  numberTab: { width: 54, height: 12, fontSize: 9 },
  /** Mindestgröße der Tippfläche (Design-Pixel). */
  minHitSize: 40,
  /** Rahmenlinien der Anschlussgruppen. */
  groupFrameLineWidth: 1.5,
  groupFrameRadius: 8,
  groupLabelFontSize: 10,
  /** Schrift der Feldbeschriftungen (INPUT, OMNI OUT) und der Zusatzzeile (+4dBu). */
  panelLabelFontSize: 9,
  panelSubLabelFontSize: 8
};

/** LAMP (Handbuch Nr. 1): QL1 hat einen Anschluss, XLR-4 female. */
export const LAMP = {
  cx: 580, cy: 135, radius: 24,
  label: { x: 608, y: 120, fontSize: 12 },
  subLabel: ['12V ⎓', 'MAX 5W'],
  subLabelFontSize: 7,
  pushTabOffsetY: 33
};

/** OMNI OUT 1–8 (Handbuch Nr. 2): XLR male, Reihenfolge im Foto von links 8 → 1. */
export const OMNI_OUT = {
  frame: { x: 50, y: 258, width: 562, height: 94 },
  cy: 316,
  numberTabY: 266,
  /** x-Mittelpunkte von links nach rechts; Kanalnummern dazu in `numbers`. */
  centersX: [92, 158, 225, 292, 358, 425, 492, 558],
  numbers: [8, 7, 6, 5, 4, 3, 2, 1],
  /** Beschriftung "OMNI OUT +4dBu" rechts unter dem Block. */
  label: { x: 545, y: 354, width: 66, height: 22 }
};

/** INPUT 1–16 (Handbuch Nr. 3): XLR female, zwei Reihen, jeweils rechts beginnend. */
export const INPUT = {
  frame: { x: 616, y: 258, width: 508, height: 182 },
  rows: [
    { cy: 318, numberTabY: 264, numbers: [8, 7, 6, 5, 4, 3, 2, 1] },
    { cy: 403, numberTabY: 349, numbers: [16, 15, 14, 13, 12, 11, 10, 9] }
  ],
  centersX: [655, 717, 780, 842, 905, 968, 1030, 1093],
  label: { x: 1128, y: 344, width: 40, height: 14 }
};

/** Kleine Anschlussgruppen in der Reihe unter OMNI OUT (Handbuch Nr. 8–A). */
export const MIDI = {
  frame: { x: 50, y: 357, width: 150, height: 84 },
  label: 'MIDI',
  radius: 19,
  ports: [
    { id: 'out', label: 'OUT', cx: 88, cy: 404 },
    { id: 'in', label: 'IN', cx: 160, cy: 404 }
  ],
  portLabelOffsetY: -30
};

export const WORD_CLOCK = {
  frame: { x: 205, y: 357, width: 130, height: 84 },
  label: 'WORD CLOCK',
  radius: 15,
  ports: [
    { id: 'out', label: 'OUT', cx: 240, cy: 406 },
    { id: 'in', label: 'IN', cx: 300, cy: 406 }
  ],
  portLabelOffsetY: -30,
  /** Hinweis unter IN (Foto: "75Ω TERMINATED"). */
  terminationLabel: { cx: 300, cy: 432, fontSize: 6 }
};

export const GPI = {
  frame: { x: 340, y: 357, width: 100, height: 84 },
  label: 'GPI',
  /** D-Sub 15-polig, Gehäuse (ohne Schraubflansch). */
  cx: 390, cy: 410, shellWidth: 56, shellHeight: 22,
  flangeWidth: 84, flangeHeight: 28
};

export const DIGITAL_OUT = {
  frame: { x: 445, y: 357, width: 95, height: 84 },
  label: 'DIGITAL OUT',
  cx: 490, cy: 403, radius: 25,
  subLabel: { cx: 490, cy: 433, text: 'AES/EBU', fontSize: 6 }
};

/** Erdungsschraube (Handbuch Nr. 7) und Hinweistext daneben. */
export const GROUND_SCREW = { cx: 457, cy: 477, radius: 11 };
/** Mehrsprachiger Sicherheitshinweis (Foto); hier nur als Textzeilen angedeutet. */
// ANNAHME: Wortlaut des Hinweises wird nicht wiedergegeben, nur seine Lage.
export const NOTICE = { x: 474, y: 466, width: 170, lineHeight: 9, lines: 3, lineWidths: [0.98, 0.72, 0.8] };

/** Lüfter / Exhaust port (Handbuch Nr. 4). */
export const EXHAUST = {
  x: 58, y: 465, width: 212, height: 215,
  fan: { cx: 165, cy: 572, radius: 100, rings: 5 },
  cornerScrewInset: 10
};

/** Netzschalter (Handbuch Nr. 5), Wippe. */
export const POWER_SWITCH = {
  x: 345, y: 485, width: 56, height: 82,
  onSymbol: { cx: 330, cy: 505 },
  standbySymbol: { cx: 328, cy: 553 },
  symbolFontSize: 12
};

/** AC IN mit V-Lock (Handbuch Nr. 6). */
export const AC_IN = { cx: 372, cy: 628, flangeWidth: 134, flangeHeight: 50, socketWidth: 60, socketHeight: 36 };

/** SLOT 1–2 (Handbuch Nr. B): Mini-YGDAI-Steckplätze mit Blindblech. */
export const SLOTS = [
  { id: 1, cover: { x: 830, y: 576, width: 320, height: 110 }, label: { cx: 1112, cy: 548 } },
  { id: 2, cover: { x: 495, y: 576, width: 322, height: 110 }, label: { cx: 512, cy: 548 } }
];
/** Slot-Abdeckungen: Beschriftung, Nummernfeld (Abstand unter "SLOT", Textverkleinerung), Schrauben. */
export const SLOT_STYLE = { labelFontSize: 13, numberBoxWidth: 30, numberBoxHeight: 11, numberBoxGap: 2, numberTextInset: 1, screwInset: 14 };

/** Dante-Block (Handbuch Nr. C–E). */
export const DANTE = {
  frame: { x: 757, y: 468, width: 266, height: 102 },
  ports: [
    { id: 'primary', label: 'PRIMARY', cx: 823, cy: 527 },
    { id: 'secondary', label: 'SECONDARY', cx: 898, cy: 527 }
  ],
  /** etherCON-Gehäuse (silbern, quadratisch). */
  etherConWidth: 60,
  etherConHeight: 72,
  portLabelOffsetY: -46,
  portLabelFontSize: 9,
  // UNSICHER: Dante-Logo nur als Schriftzug angenähert, keine Markengrafik.
  logo: { x: 940, cy: 494, fontSize: 22 },
  /** Kleine Beschriftungen über den LEDs. */
  ledGroupLabels: [{ text: 'PRIMARY', cx: 958 }, { text: 'SECONDARY', cx: 993 }],
  ledGroupLabelY: 519,
  ledLabelY: 537,
  ledCy: 553,
  ledRadius: 3.5,
  /** LEDs von links: PRIMARY LINK/ACT, PRIMARY 1G, SECONDARY LINK/ACT, SECONDARY 1G (Foto: grün/orange). */
  // ANNAHME: Statisch leuchtend dargestellt (Demo-Zustand "Link aktiv, 1 Gbit/s"), kein Blinken.
  leds: [
    { id: 'primary-link', kind: 'link', label: 'LINK/ACT', cx: 951 },
    { id: 'primary-1g', kind: 'gigabit', label: '1G', cx: 965 },
    { id: 'secondary-link', kind: 'link', label: 'LINK/ACT', cx: 986 },
    { id: 'secondary-1g', kind: 'gigabit', label: '1G', cx: 1000 }
  ],
  smallFontSize: 5.5
};

/** NETWORK (Handbuch Nr. F): RJ-45. */
export const NETWORK = {
  frame: { x: 1027, y: 468, width: 72, height: 102 },
  cx: 1063, cy: 536, width: 40, height: 34,
  icon: { cx: 1063, cy: 484 }
};

/**
 * Kurzbeschreibungen für das Info-Label (eigene Zusammenfassung des
 * Owner's Manual, Rear panel S. 16–17).
 */
export const INFO = {
  lamp: { name: 'LAMP', text: '4-polige XLR-Buchse für eine Schwanenhalslampe (z. B. Yamaha LA1L). Das QL1 hat einen Anschluss, 12 V, max. 5 W.' },
  omniOut: { name: 'OMNI OUT', text: 'Analoger XLR-Ausgang (male), nominal +4 dBu. Meist für MIX- oder MATRIX-Kanäle.' },
  input: { name: 'INPUT', text: 'Symmetrischer XLR-Eingang (female) für Mikrofon- oder Line-Signale, −62 dBu bis +10 dBu.' },
  exhaust: { name: 'Exhaust port', text: 'Lüfteröffnung. Luftein- und -auslässe nie abdecken.' },
  power: { name: 'Power Switch (I / ⏻)', text: 'Schaltet das Gerät ein und aus. Nach dem Ausschalten mindestens 6 Sekunden warten.' },
  acIn: { name: 'AC IN', text: 'Netzanschluss für das mitgelieferte Kabel mit V-Lock-Verriegelung. Zum Abziehen die Verriegelung drücken.' },
  ground: { name: 'Grounding screw', text: 'Erdungsschraube. Zusätzliche Erdung kann Brummen und Störungen verringern.' },
  midi: { name: 'MIDI', text: 'MIDI IN empfängt, MIDI OUT sendet MIDI-Befehle, z. B. für Szenenwechsel oder Fernsteuerung.' },
  wordClock: { name: 'WORD CLOCK', text: 'BNC-Anschlüsse für Wordclock von/zu externen Geräten. IN ist intern mit 75 Ω terminiert.' },
  gpi: { name: 'GPI', text: 'D-Sub-Buchse, 15-polig: 5 Eingänge und 5 Ausgänge zur Steuerung mit GPI-Geräten.' },
  digitalOut: { name: 'DIGITAL OUT (AES/EBU)', text: 'Digitaler XLR-Ausgang (male) im AES/EBU-Format, meist für den STEREO- oder MONO-Kanal.' },
  slot: { name: 'SLOT', text: 'Steckplatz für Mini-YGDAI-I/O- oder DSP-Karten zur Erweiterung der Ein- und Ausgänge.' },
  dante: { name: 'Dante', text: 'etherCON-Anschluss (RJ-45, CAT5e) für das Dante-Audionetzwerk, z. B. zu einer Rio3224-D.' },
  link: { name: 'LINK/ACT', text: 'Zeigt den Verbindungsstatus des Dante-Ports. Blinkt schnell bei korrekt angeschlossenem Kabel.' },
  gigabit: { name: '1G', text: 'Leuchtet, wenn das Dante-Netzwerk mit Gigabit-Ethernet läuft.' },
  network: { name: 'NETWORK', text: 'RJ-45 für einen Computer (QL Editor) oder die iPad-App QL StageMix über einen WLAN-Access-Point.' }
};

/** Darstellung des Info-Labels (HTML, außerhalb der Skalierung → gut lesbar). */
export const INFO_LABEL = {
  /** Verzögerung, bevor ein Hover-Label wieder verschwindet (ms). */
  hideDelayMs: 1200
};
