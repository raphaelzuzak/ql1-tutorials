/**
 * l-acoustics/la4x/config.js – Maße, Zeiten und Demo-Daten des LA4X-Moduls.
 *
 * Quelle der Bedienung: L-Acoustics „LA4X owner's manual (EN) version 16.1“
 * (Front and rear panels S. 13, Powering on S. 29, LEDs S. 30–31, Main screen
 * S. 32, Quick access S. 33–35, Main menu S. 36, LOAD PRESET S. 37–38,
 * PRESET PARAMETERS S. 40–41).
 *
 * Alle Positionen/Größen in Design-Pixeln (Bezugsrahmen DESIGN).
 */

// ANNAHME: Modellwahl LA4X als erstes L-Acoustics-Gerät (Auftrag: LA-Verstärker LA4X).
export const MODEL = { id: 'la4x', name: 'LA4X', outputs: 4, inputs: ['A', 'B', 'C', 'D'] };

/** Bezugsrahmen der Ansicht: 19"-Rackgerät (2 HE) mittig, Seitenverhältnis ca. 2,8 : 1. */
export const DESIGN = { width: 1400, height: 500 };

/** Gehäuse mit Rack-Ohren. */
export const CHASSIS = { x: 20, y: 120, width: 1360, height: 260, earWidth: 44, radius: 10 };

/** Linke Zone: STATUS-LED, Schriftzug, POWER-Taste. */
export const LEFT = {
  statusLed: { x: 110, y: 150, width: 26, height: 10 },
  logo: { x: 76, y: 215, width: 112, height: 60, fontPx: 42 },
  power: { x: 128, y: 318, width: 44, height: 26, ledWidth: 22, ledHeight: 8 }
};

/** LED-Meter: 4 Spalten à 6 LEDs (LIMIT/CLIP, -5, -10, -20 dB, SIGNAL, LOAD). */
export const METERS = {
  x: 272, y: 146, columnPitch: 92, ledWidth: 24, ledHeight: 9, ledGap: 5,
  labelX: 196, labelFontPx: 11,
  segments: ['LIMIT/CLIP', '-5dB', '-10dB', '-20dB', 'SIGNAL', 'LOAD'],
  lnet: { column: 1.5, width: 26, height: 10 } // zwischen Spalte 2 und 3, auf Höhe der SIGNAL-LED // UNSICHER: genaue Lage der L-NET-LED laut Abbildung nur grob
};

/** LCD: 2 Zeilen × 24 Zeichen. */
export const LCD = { x: 236, y: 232, width: 520, height: 84, columns: 24, rows: 2, fontPx: 27, padX: 12 };

/** Encoder (drehen, drücken) mit Beschriftung MENU. */
export const ENCODER = {
  cx: 850, cy: 262, radius: 52, knobRadius: 38,
  menuLabel: { x: 770, y: 250, fontPx: 15 },
  // Dreh-Hilfen: zwei Pfeiltasten unter dem Encoder, weil Drehen mit Maus/Finger am Bildschirm unpraktisch ist.
  // ANNAHME: Hilfselemente der Simulation, am echten LA4X nicht vorhanden.
  turnButtons: { y: 404, width: 120, height: 40, gap: 16, fontPx: 18 },
  dragPxPerStep: 14
};

/** Menütasten ESC / OK (eine Wippe unter dem Encoder). */
export const MENU_KEYS = { x: 792, y: 326, width: 116, height: 40, gap: 3 };

/** Kanalwahl-Tasten OUT1–OUT4 mit LED (weiß = stumm). */
export const OUT_KEYS = {
  x: 262, y: 330, width: 60, height: 28, pitch: 122, ledWidth: 22, ledHeight: 7,
  labelOffsetY: 36, labelFontPx: 14
};

/** Lüftungsgitter rechts. */
export const GRILLE = { x: 960, y: 136, width: 356, height: 228, cellPx: 14 };

/** Zeiten (ms). */
export const TIMING = {
  bootMs: 6000,            // Startsequenz „Initializing Controller“ ca. 6 s (Handbuch S. 29)
  powerPressMs: 1000,      // POWER-Taste 1 s drücken (Handbuch S. 29) – Klick startet den Vorgang
  holdMs: 450,             // ab dieser Druckdauer gilt eine OUT-Taste als „gehalten“ (Handbuch: kurz < 0,3 s)
  muteInfoMs: 2000,        // MUTE OUT wird 2 s angezeigt (Handbuch S. 33)
  meterTickMs: 120         // Aktualisierung der Pegelanzeigen in der Simulation
};

/** Gain-Bereich der Preset-Parameter (Handbuch S. 40). */
export const GAIN = { min: -60, max: 15, step: 0.1, coarseStep: 1, initial: 0 };

/**
 * Eingangsauswahl je Ausgang (Handbuch S. 32): A, B, A+ (A+B), A- (A−B), C, D,
 * C+ (C+D), C- (C−D), X (A+B+C+D).
 */
export const INPUT_SELECTIONS = ['A', 'B', 'A+', 'A-', 'C', 'D', 'C+', 'C-', 'X'];

/**
 * Werks-Presets (Auszug). Nummern und Belegung aus Handbuch-Abbildungen:
 * 011:K2 70 (S. 13/38), 033:SB18_60 (S. 38). Die übrigen Nummern sind
 * Platzhalter innerhalb 011–199.
 */
export const FACTORY_PRESETS = [
  { memory: 11, family: 'K2', name: 'K2 70', outputs: [['LF', 'A'], ['LF', 'A'], ['MF', 'A'], ['HF', 'A']] },
  // ANNAHME: Speicherplatz 012 für „K2 90“ nicht aus der Preset-Liste geprüft.
  { memory: 12, family: 'K2', name: 'K2 90', outputs: [['LF', 'A'], ['LF', 'A'], ['MF', 'A'], ['HF', 'A']] },
  // ANNAHME: Speicherplatz 020 für „KARA 70“ nicht geprüft.
  { memory: 20, family: 'KARA', name: 'KARA 70', outputs: [['PA', 'A'], ['PA', 'A'], ['PA', 'B'], ['PA', 'B']] },
  { memory: 33, family: 'SB18', name: 'SB18_60', outputs: [['SB', 'A'], ['SB', 'A'], ['SB', 'B'], ['SB', 'B']] }
];

/** Hauptmenü (Handbuch S. 36). */
export const MAIN_MENU = [
  { id: 'load-user', label: 'LOAD PRESET USER', submenu: true },
  { id: 'load-factory', label: 'LOAD PRESET FACTORY', submenu: true },
  { id: 'store', label: 'STORE PRESET', submenu: true },
  { id: 'delete', label: 'DELETE PRESET', submenu: false }, // UNSICHER: Pfeil rechts bei DELETE PRESET (S. 39 zeigt Unterseite)
  { id: 'preset-params', label: 'PRESET PARAMETERS', submenu: true },
  { id: 'clear-groups', label: 'CLEAR GROUP PARAMS', submenu: false },
  { id: 'input-settings', label: 'INPUT SETTINGS', submenu: true },
  { id: 'monitoring', label: 'MONITORING & INFO', submenu: true },
  { id: 'options', label: 'OPTIONS', submenu: true }
];

/** Untermenü PRESET PARAMETERS (Handbuch S. 40). */
export const PRESET_PARAMS = [
  { id: 'gain', label: 'GAIN (dB)' },
  { id: 'delay', label: 'DELAY (ms)' },
  { id: 'polarity', label: 'POLARITY' },
  { id: 'input-selection', label: 'INPUT SELECTION' },
  { id: 'reset', label: 'RESET PRESET' }
];

/** Startzustand nach dem Einschalten. */
export const INITIAL = {
  // ANNAHME: Nach dem Einschalten ist das zuletzt geladene Preset aktiv; hier 011:K2 70 wie in der Handbuch-Abbildung.
  presetMemory: 11,
  ipLast: 100,           // letzte Stelle der IP-Adresse (Handbuch-Abbildung S. 13: „100“)
  allMuted: true         // Werks-Presets: alle Ausgänge stumm (Handbuch S. 33)
};

/** Demo-Pegel der Simulation (Anteil 0–1 je Ausgang), nur für die LED-Meter. */
export const DEMO_LEVELS = [0.62, 0.58, 0.5, 0.42]; // ANNAHME: rein illustrative Pegel

/** CSS-Variablen aus den Maßen oben. */
export function cssVariables() {
  const vars = {
    'la-chassis-x': CHASSIS.x, 'la-chassis-y': CHASSIS.y, 'la-chassis-w': CHASSIS.width, 'la-chassis-h': CHASSIS.height,
    'la-ear-w': CHASSIS.earWidth, 'la-chassis-r': CHASSIS.radius,
    'la-lcd-x': LCD.x, 'la-lcd-y': LCD.y, 'la-lcd-w': LCD.width, 'la-lcd-h': LCD.height, 'la-lcd-font': LCD.fontPx, 'la-lcd-pad': LCD.padX,
    'la-enc-r': ENCODER.radius, 'la-knob-r': ENCODER.knobRadius,
    'la-menu-x': MENU_KEYS.x, 'la-menu-w': MENU_KEYS.width, 'la-menu-h': MENU_KEYS.height,
    'la-grille-x': GRILLE.x, 'la-grille-y': GRILLE.y, 'la-grille-w': GRILLE.width, 'la-grille-h': GRILLE.height, 'la-grille-cell': GRILLE.cellPx
  };
  return vars;
}
