/**
 * v-8hd/config.js – Maße, Positionen und Texte des Roland V-8HD
 * (HD Video Switcher, 8 HDMI-Eingänge, 3 HDMI-Ausgänge, eingebauter Monitor).
 *
 * Koordinatensystem: Designpixel, Ursprung oben links. Oben ein Streifen mit
 * den Anschlüssen der Rückseite, darunter die Draufsicht. Die Elemente der
 * Draufsicht (ITEMS) sind relativ zur linken oberen Ecke des Gehäuses (BODY).
 * Anordnung nach „V-8HD Reference Manual“, Abschnitt „Panel Descriptions /
 * Top Panel“ (Nummern 1–17 in den Kommentaren).
 */
// UNSICHER: eigene, vereinfachte Nachzeichnung (nicht maßstabsgetreu). Die
// Anordnung der Rückseiten-Anschlüsse ist nur schematisch.
import { row } from '../common/builder.js';

export const DESIGN = { width: 1500, height: 990 };

/** Gehäuse (Draufsicht). */
export const BODY = { x: 40, y: 166, w: 1420, h: 800, r: 22 };

/** Quellen an den Eingängen 1–8 (Namen und Farben der Platzhalterbilder). */
export const SOURCES = {
  names: ['Kamera 1', 'Kamera 2', 'Kamera 3', 'Kamera 4', 'Laptop', 'Player 1', 'Player 2', 'Titel'],
  colors: ['#c0392b', '#2471a3', '#1e8449', '#b9770e', '#6c3483', '#117a65', '#a04000', '#34495e']
};

/** Werkseinstellung der Ausgänge (Handbuch „OUTPUT ASSIGN“, Default). */
export const OUTPUTS = { 1: 'PROGRAM', 2: 'PREVIEW', 3: 'MULTI-VIEW' };
/** Wählbare Busse für OUTPUT ASSIGN (id → Anzeigename). */
export const OUTPUT_BUSES = [
  { id: 'program', label: 'PROGRAM' },
  { id: 'preview', label: 'PREVIEW' },
  { id: 'aux', label: 'AUX' },
  { id: 'multi-view', label: 'MULTI-VIEW' }
];

/** Eingebauter Monitor (14) – zeigt das Multiview und das Menü. */
export const MONITOR = { x: 787 + BODY.x, y: 46 + BODY.y, w: 446, h: 284, bezel: 7, r: 6, cols: 4, topFraction: 0.5, labelFs: 11, nameFs: 15, badgeFs: 12, pinpFraction: 0.32 };

/** Zustand beim Start. */
export const DEFAULTS = {
  bus: { A: 1, B: 2 },
  time: 1,
  extra: {
    pinp: { 1: { on: false, pvw: false, source: 3, h: 0.9, v: 0.1 }, 2: { on: false, pvw: false, source: 4, h: 0.1, v: 0.1 } },
    dsk: { 1: { on: false, pvw: false, text: 'TELOP · Titel' } },
    srcMode: 'aux',
    aux: 1,
    memory: { selected: null, saved: {} },
    outputs: { ...OUTPUTS },
    vfx: { A: false, B: false },
    autoSwitching: false
  }
};

/** Reihenfolge der MODE-Taste (7). */
export const SOURCE_MODES = [
  { id: 'aux', label: 'AUX' },
  { id: 'pinp1', label: 'PinP1 SOURCE' },
  { id: 'pinp2', label: 'PinP2 SOURCE' },
  { id: 'memory', label: 'MEMORY' }
];

const KEY = 38; // kleine Tasten (USER, DSK, PinP, MENU …)
const XPT = 74; // Kreuzschienen-Tasten
const XPT_PITCH = 100;
const XPT_X = 320;
const SRC_PITCH = 95;

/** Rückseiten-Streifen mit Anschlüssen (Design-Koordinaten). */
export const REAR = [
  { t: 'box', x: 40, y: 14, w: 1420, h: 132, r: 12, cls: 'rl-rear', id: 'v8hd-rear', aria: 'Rückseite: Anschlüsse' },
  { t: 'label', x: 60, y: 20, w: 400, h: 18, text: 'RÜCKSEITE · ANSCHLÜSSE', fs: 11, align: 'left' },
  { t: 'label', x: 60, y: 44, w: 300, h: 14, text: 'HDMI INPUT 1–8', fs: 10, align: 'left' },
  ...row(8, (n, i) => ({ t: 'jack', id: `v8hd-hdmi-in-${n}`, x: 60 + i * 92, y: 62, w: 78, h: 36, label: `IN ${n}`, aria: `HDMI INPUT ${n}` })),
  { t: 'label', x: 840, y: 44, w: 300, h: 14, text: 'HDMI OUTPUT 1–3', fs: 10, align: 'left' },
  ...row(3, (n, i) => ({ t: 'jack', id: `v8hd-hdmi-out-${n}`, x: 840 + i * 100, y: 62, w: 86, h: 36, label: `OUT ${n}`, aria: `HDMI OUTPUT ${n}` })),
  { t: 'jack', id: 'v8hd-audio-in', x: 1160, y: 62, w: 80, h: 36, label: 'AUDIO IN', kind: 'audio', aria: 'AUDIO IN (Klinke)' },
  { t: 'jack', id: 'v8hd-usb', x: 1256, y: 62, w: 80, h: 36, label: 'USB', kind: 'usb', aria: 'USB-Anschluss' },
  { t: 'jack', id: 'v8hd-phones', x: 1352, y: 62, w: 86, h: 36, label: 'PHONES', kind: 'audio', aria: 'Kopfhörer (Seite)' }
];
/** Anzeige der Ausgangszuweisung unter den Ausgangsbuchsen. */
export const OUT_ASSIGN_LABEL = { x: 840, y: 104, w: 86, h: 16, pitch: 100, fs: 10 };

/** Draufsicht (Gehäuse-Koordinaten). */
export const ITEMS = [
  { t: 'label', x: 28, y: 8, w: 200, h: 24, text: 'Roland', fs: 18, cls: 'rl-brand', align: 'left' },
  { t: 'label', x: 900, y: 8, w: 490, h: 24, text: 'HD VIDEO SWITCHER  V-8HD', fs: 16, cls: 'rl-model', align: 'right' },

  // 1 OUTPUT FADE, 2 CAPTURE IMAGE
  { t: 'label', x: 39, y: 46, w: 100, h: 16, text: 'OUTPUT FADE', fs: 10 },
  { t: 'knob', id: 'v8hd-output-fade', cx: 89, cy: 110, size: 64, value: 0.5, aria: 'OUTPUT FADE', act: ['fade'] },
  { t: 'label', x: 39, y: 146, w: 40, h: 14, text: 'BLACK', fs: 9 },
  { t: 'label', x: 99, y: 146, w: 40, h: 14, text: 'WHITE', fs: 9 },
  { t: 'label', x: 140, y: 46, w: 80, h: 16, text: 'CAPTURE IMAGE', fs: 9 },
  { t: 'key', id: 'v8hd-capture', x: 161, y: 92, w: KEY, h: KEY, variant: 'rl-key', aria: 'CAPTURE IMAGE', act: ['capture'] },

  // 3 USER
  { t: 'box', x: 245, y: 32, w: 170, h: 148, r: 6, cls: 'rl-group' },
  { t: 'label', x: 245, y: 38, w: 170, h: 16, text: 'USER', fs: 10 },
  { t: 'key', id: 'v8hd-user-1', x: 270, y: 92, w: KEY, h: KEY, label: '1', aria: 'USER 1 (FREEZE)', act: ['freeze'] },
  { t: 'key', id: 'v8hd-user-2', x: 345, y: 92, w: KEY, h: KEY, label: '2', aria: 'USER 2 (AUTO SWITCHING)', act: ['toggle', 'autoSwitching'] },
  { t: 'label', x: 254, y: 140, w: 70, h: 14, text: 'FREEZE', fs: 9 },
  { t: 'label', x: 324, y: 140, w: 84, h: 14, text: 'AUTO SWITCHING', fs: 8 },

  // 4 DSK
  { t: 'box', x: 425, y: 32, w: 330, h: 148, r: 6, cls: 'rl-group' },
  { t: 'label', x: 425, y: 38, w: 330, h: 16, text: 'DSK', fs: 10 },
  { t: 'knob', id: 'v8hd-dsk-level', cx: 470, cy: 108, size: 52, value: 0.5, aria: 'DSK LEVEL' },
  { t: 'knob', id: 'v8hd-dsk-gain', cx: 560, cy: 108, size: 52, value: 0.5, aria: 'DSK GAIN' },
  { t: 'key', id: 'v8hd-dsk-pvw', x: 623, y: 90, w: KEY, h: KEY, aria: 'DSK PVW', act: ['toggle', 'dsk.1.pvw'] },
  { t: 'key', id: 'v8hd-dsk-on', x: 691, y: 90, w: KEY, h: KEY, aria: 'DSK ON', act: ['toggle', 'dsk.1.on'] },
  { t: 'label', x: 440, y: 140, w: 60, h: 14, text: 'LEVEL', fs: 9 },
  { t: 'label', x: 530, y: 140, w: 60, h: 14, text: 'GAIN', fs: 9 },
  { t: 'label', x: 612, y: 140, w: 60, h: 14, text: 'PVW', fs: 9 },
  { t: 'label', x: 680, y: 140, w: 60, h: 14, text: 'ON', fs: 9 },

  // 15–17 MENU, EXIT, VALUE
  { t: 'label', x: 1252, y: 40, w: 80, h: 16, text: 'MENU', fs: 10 },
  { t: 'key', id: 'v8hd-menu', x: 1272, y: 60, w: 40, h: 40, variant: 'rl-key', aria: 'MENU', act: ['menu'] },
  { t: 'label', x: 1252, y: 134, w: 80, h: 16, text: 'EXIT', fs: 10 },
  { t: 'key', id: 'v8hd-exit', x: 1272, y: 154, w: 40, h: 40, aria: 'EXIT', act: ['exit'] },
  { t: 'knob', id: 'v8hd-value', cx: 1292, cy: 262, size: 60, endless: true, aria: 'VALUE (Drehen wählt, Drücken bestätigt)' },
  { t: 'label', x: 1236, y: 298, w: 112, h: 14, text: 'VALUE (PUSH ENTER)', fs: 9 },

  // 5 PinP 1, 6 PinP 2
  ...[1, 2].flatMap((n) => {
    const x0 = n === 1 ? 60 : 425;
    const key = n === 1 ? 275 : 623;
    return [
      { t: 'box', x: x0, y: 196, w: n === 1 ? 355 : 330, h: 150, r: 6, cls: 'rl-group' },
      { t: 'label', x: x0, y: 202, w: n === 1 ? 355 : 330, h: 16, text: `PinP ${n}`, fs: 10 },
      { t: 'knob', id: `v8hd-pinp${n}-h`, cx: x0 + 50, cy: 268, size: 52, value: n === 1 ? 0.9 : 0.1, aria: `PinP ${n} POSITION H`, act: ['pinpPos', n, 'h'] },
      { t: 'knob', id: `v8hd-pinp${n}-v`, cx: x0 + 140, cy: 268, size: 52, value: 0.9, aria: `PinP ${n} POSITION V`, act: ['pinpPos', n, 'v'] },
      { t: 'key', id: `v8hd-pinp${n}-pvw`, x: key, y: 250, w: KEY, h: KEY, aria: `PinP ${n} PVW`, act: ['toggle', `pinp.${n}.pvw`] },
      { t: 'key', id: `v8hd-pinp${n}-on`, x: key + 68, y: 250, w: KEY, h: KEY, aria: `PinP ${n} ON`, act: ['toggle', `pinp.${n}.on`] },
      { t: 'label', x: x0 + 15, y: 302, w: 70, h: 26, text: 'POSITION H', fs: 9 },
      { t: 'label', x: x0 + 105, y: 302, w: 70, h: 26, text: 'POSITION V', fs: 9 },
      { t: 'label', x: key - 11, y: 302, w: 60, h: 14, text: 'PVW', fs: 9 },
      { t: 'label', x: key + 57, y: 302, w: 60, h: 14, text: 'ON', fs: 9 }
    ];
  }),

  // 7 MODE
  { t: 'box', x: 60, y: 362, w: 190, h: 112, r: 6, cls: 'rl-group' },
  { t: 'label', x: 60, y: 366, w: 190, h: 14, text: 'MODE', fs: 10 },
  ...SOURCE_MODES.flatMap((mode, i) => [
    { t: 'led', id: `v8hd-mode-led-${mode.id}`, cx: 78, cy: 394 + i * 18, size: 9, aria: `MODE-Anzeige ${mode.label}` },
    { t: 'label', x: 88, y: 387 + i * 18, w: 100, h: 14, text: mode.label, fs: 9, align: 'left' }
  ]),
  { t: 'key', id: 'v8hd-mode', x: 196, y: 400, w: 40, h: 40, aria: 'MODE (Funktion der Tasten 1–8)', act: ['mode'] },

  // 8 AUX / PinP SOURCE / MEMORY
  { t: 'box', x: 270, y: 362, w: 830, h: 112, r: 6, cls: 'rl-group' },
  { t: 'label', x: 270, y: 366, w: 830, h: 14, text: 'AUX / PinP SOURCE / MEMORY', fs: 10 },
  ...row(8, (n, i) => ({ t: 'key', id: `v8hd-src-${n}`, x: XPT_X + 18 + i * SRC_PITCH, y: 404, w: 40, h: 40, label: String(n), fs: 12, variant: 'rl-key-small', aria: `AUX / PinP SOURCE / MEMORY ${n}`, act: ['src', n] })),

  // 11 TRANSITION
  { t: 'label', x: 1110, y: 366, w: 110, h: 14, text: 'TRANSITION', fs: 10 },
  { t: 'led', id: 'v8hd-trans-led-mix', cx: 1132, cy: 392, size: 9, aria: 'Anzeige MIX' },
  { t: 'label', x: 1140, y: 385, w: 34, h: 14, text: 'MIX', fs: 9, align: 'left' },
  { t: 'led', id: 'v8hd-trans-led-wipe', cx: 1180, cy: 392, size: 9, aria: 'Anzeige WIPE' },
  { t: 'label', x: 1188, y: 385, w: 40, h: 14, text: 'WIPE', fs: 9, align: 'left' },
  { t: 'key', id: 'v8hd-transition', x: 1142, y: 408, w: 44, h: 40, aria: 'TRANSITION (MIX/WIPE)', act: ['transition'] },

  // 9 SPLIT / VFX
  { t: 'box', x: 60, y: 490, w: 190, h: 250, r: 6, cls: 'rl-group' },
  { t: 'knob', id: 'v8hd-vfx-a-knob', cx: 106, cy: 545, size: 54, value: 0.5, aria: 'SPLIT/VFX A Regler' },
  { t: 'key', id: 'v8hd-vfx-a', x: 180, y: 526, w: 40, h: 40, aria: 'SPLIT/VFX A', act: ['toggle', 'vfx.A'] },
  { t: 'label', x: 60, y: 596, w: 190, h: 16, text: 'SPLIT / VFX', fs: 10 },
  { t: 'knob', id: 'v8hd-vfx-b-knob', cx: 106, cy: 668, size: 54, value: 0.5, aria: 'SPLIT/VFX B Regler' },
  { t: 'key', id: 'v8hd-vfx-b', x: 180, y: 649, w: 40, h: 40, aria: 'SPLIT/VFX B', act: ['toggle', 'vfx.B'] },

  // 10 A/PGM, B/PST
  { t: 'label', x: 256, y: 520, w: 40, h: 26, text: 'A', fs: 22, cls: 'rl-bus' },
  { t: 'label', x: 256, y: 548, w: 40, h: 14, text: 'PGM', fs: 9 },
  { t: 'label', x: 256, y: 624, w: 40, h: 26, text: 'B', fs: 22, cls: 'rl-bus' },
  { t: 'label', x: 256, y: 652, w: 40, h: 14, text: 'PST', fs: 9 },
  { t: 'box', x: 300, y: 490, w: 830, h: 250, r: 6, cls: 'rl-group' },
  ...row(8, (n, i) => ({ t: 'key', id: `v8hd-a-${n}`, x: XPT_X + i * XPT_PITCH, y: 506, w: XPT, h: XPT, label: String(n), fs: 16, variant: 'rl-xpt', r: 6, aria: `A/PGM ${n}`, act: ['xpt', 'pgm', n] })),
  ...row(8, (n, i) => ({ t: 'key', id: `v8hd-b-${n}`, x: XPT_X + i * XPT_PITCH, y: 612, w: XPT, h: XPT, label: String(n), fs: 16, variant: 'rl-xpt', r: 6, aria: `B/PST ${n}`, act: ['xpt', 'pst', n] })),

  // 12 CUT / AUTO, 13 Video-Fader
  { t: 'box', x: 1140, y: 490, w: 90, h: 250, r: 6, cls: 'rl-group' },
  { t: 'key', id: 'v8hd-cut', x: 1150, y: 510, w: 70, h: 70, label: 'CUT', fs: 14, variant: 'rl-xpt', r: 6, aria: 'CUT', act: ['cut'] },
  { t: 'key', id: 'v8hd-auto', x: 1150, y: 640, w: 70, h: 70, label: 'AUTO', fs: 14, variant: 'rl-xpt', r: 6, aria: 'AUTO', act: ['auto'] },
  { t: 'box', x: 1250, y: 380, w: 84, h: 370, r: 6, cls: 'rl-fader-well' },
  { t: 'fader', id: 'v8hd-fader', x: 1257, y: 400, w: 70, h: 330, capW: 104, capH: 44, value: 0, aria: 'Video-Fader (A/B)', act: ['fader'] },
  { t: 'led', id: 'v8hd-fader-led-a', cx: 1240, cy: 412, size: 9, aria: 'Übergangsanzeige A-Ende' },
  { t: 'led', id: 'v8hd-fader-led-b', cx: 1240, cy: 718, size: 9, aria: 'Übergangsanzeige B-Ende' }
];
