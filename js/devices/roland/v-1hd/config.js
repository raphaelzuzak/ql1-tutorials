/**
 * v-1hd/config.js – Maße, Positionen und Texte des Roland V-1HD
 * (HD Video Switcher, 4 HDMI-Eingänge, OUTPUT + PREVIEW-Ausgang).
 *
 * Koordinatensystem: Designpixel, Ursprung oben links. Oben die Anschlüsse
 * der Rückseite, darunter zwei Monitore (OUTPUT = Programmbild, PREVIEW =
 * 4-fach-Multiview mit Menü), unten die Draufsicht. ITEMS sind relativ zum
 * Gehäuse (BODY). Anordnung nach „V-1HD Owner's Manual“, Panel Descriptions.
 */
// UNSICHER: eigene, vereinfachte Nachzeichnung, nicht maßstabsgetreu. Die
// Wirkung der EFFECTS-Regler (Filter, PinP, Key …) hängt am Gerät von der
// Einstellung ab; hier wird ein Farbfilter gezeigt.
import { row } from '../common/builder.js';

export const DESIGN = { width: 1500, height: 920 };
export const BODY = { x: 40, y: 500, w: 1420, h: 400, r: 18 };

export const SOURCES = {
  names: ['Kamera 1', 'Kamera 2', 'Laptop', 'Player'],
  colors: ['#c0392b', '#2471a3', '#6c3483', '#117a65']
};

/** Monitor am OUTPUT-Anschluss (Programmbild). */
export const MONITOR_OUT = { x: 120, y: 146, w: 560, h: 320, bezel: 8, r: 6, cols: 2, topFraction: 1, labelFs: 13, nameFs: 24, badgeFs: 12, pinpFraction: 0.3 };
/** Monitor am PREVIEW-Anschluss (ab Werk MULTI-VIEW: Eingänge 1–4 als 4-fach-Bild; Menüs erscheinen hier). */
export const MONITOR_PVW = { ...MONITOR_OUT, x: 820 };
export const MONITOR_CAPTIONS = [
  { t: 'label', x: 120, y: 124, w: 560, h: 18, text: 'Monitor am OUTPUT · Programmbild', fs: 12 },
  { t: 'label', x: 820, y: 124, w: 560, h: 18, text: 'Monitor am PREVIEW · Multiview (4-fach) und Menüs', fs: 12 }
];

/** Ansichten des PREVIEW-Ausgangs (SETUP-Menü „PREVIEW OUT“). */
export const PREVIEW_OUT_MODES = [
  { id: 'multi-view', label: 'MULTI-VIEW' },
  { id: 'output', label: 'OUTPUT' },
  { id: 'preview', label: 'PREVIEW' }
];

/** Filterwirkung der EFFECTS-Regler (CSS-Filter, Wert 0..1 → Grad). */
export const EFFECT_FILTER = { hueDegPerUnit: 300, saturate: 1.6 };

export const DEFAULTS = {
  bus: { A: 1, B: 2 },
  time: 1,
  extra: {
    effects: { A: { on: false, value: 0.5 }, B: { on: false, value: 0.5 } },
    memoryMode: false,
    memory: { selected: 1 },
    audioMenu: false,
    audioSel: 'in1',
    bpmSync: false,
    previewOut: 'MULTI-VIEW'
  }
};

const XPT = 98;
const XPT_PITCH = 114;
const XPT_X = 500;

export const REAR = [
  { t: 'box', x: 40, y: 12, w: 1420, h: 104, r: 12, cls: 'rl-rear', id: 'v1hd-rear', aria: 'Rückseite: Anschlüsse' },
  { t: 'label', x: 60, y: 18, w: 400, h: 16, text: 'RÜCKSEITE · ANSCHLÜSSE', fs: 11, align: 'left' },
  { t: 'label', x: 60, y: 38, w: 300, h: 14, text: 'HDMI INPUT 1–4', fs: 10, align: 'left' },
  ...row(4, (n, i) => ({ t: 'jack', id: `v1hd-hdmi-in-${n}`, x: 60 + i * 92, y: 58, w: 78, h: 36, label: `IN ${n}`, aria: `HDMI INPUT ${n}` })),
  { t: 'label', x: 450, y: 38, w: 220, h: 14, text: 'HDMI OUTPUT · PREVIEW', fs: 10, align: 'left' },
  { t: 'jack', id: 'v1hd-hdmi-out', x: 450, y: 58, w: 100, h: 36, label: 'OUTPUT', aria: 'HDMI OUTPUT (Programm)' },
  { t: 'jack', id: 'v1hd-preview-out', x: 566, y: 58, w: 100, h: 36, label: 'PREVIEW', aria: 'PREVIEW-Ausgang (Multiview)' },
  { t: 'label', x: 720, y: 38, w: 400, h: 14, text: 'AUDIO', fs: 10, align: 'left' },
  { t: 'jack', id: 'v1hd-audio-in', x: 720, y: 58, w: 96, h: 36, label: 'AUDIO IN', kind: 'audio', aria: 'AUDIO IN (Cinch)' },
  { t: 'jack', id: 'v1hd-audio-out', x: 830, y: 58, w: 96, h: 36, label: 'AUDIO OUT', kind: 'audio', aria: 'AUDIO OUT (Cinch)' },
  { t: 'jack', id: 'v1hd-mic', x: 940, y: 58, w: 80, h: 36, label: 'MIC', kind: 'audio', aria: 'MIC-Eingang' },
  { t: 'jack', id: 'v1hd-phones', x: 1034, y: 58, w: 96, h: 36, label: 'PHONES', kind: 'audio', aria: 'Kopfhörer' }
];

export const ITEMS = [
  { t: 'label', x: 24, y: 10, w: 200, h: 24, text: 'Roland', fs: 18, cls: 'rl-brand', align: 'left' },
  { t: 'label', x: 900, y: 10, w: 490, h: 24, text: 'HD VIDEO SWITCHER  V-1HD', fs: 16, cls: 'rl-model', align: 'right' },

  { t: 'box', x: 24, y: 44, w: 150, h: 170, r: 6, cls: 'rl-group' },
  { t: 'label', x: 24, y: 50, w: 150, h: 16, text: 'OUTPUT FADE', fs: 10 },
  { t: 'knob', id: 'v1hd-output-fade', cx: 99, cy: 125, size: 70, value: 0.5, aria: 'OUTPUT FADE', act: ['fade'] },
  { t: 'label', x: 30, y: 176, w: 50, h: 14, text: 'BLACK', fs: 9 },
  { t: 'label', x: 118, y: 176, w: 50, h: 14, text: 'WHITE', fs: 9 },
  { t: 'label', x: 26, y: 226, w: 80, h: 14, text: 'FREEZE', fs: 9 },
  { t: 'key', id: 'v1hd-freeze', x: 40, y: 244, w: 52, h: 34, aria: 'FREEZE', act: ['freeze'] },
  { t: 'label', x: 106, y: 226, w: 80, h: 14, text: 'MEMORY', fs: 9 },
  { t: 'key', id: 'v1hd-memory', x: 120, y: 244, w: 52, h: 34, aria: 'MEMORY', act: ['memory'] },
  { t: 'label', x: 26, y: 292, w: 80, h: 14, text: '(TAP) BPM', fs: 9 },
  { t: 'key', id: 'v1hd-bpm', x: 40, y: 310, w: 52, h: 34, aria: '(TAP) BPM / SETUP (2 s halten)', act: ['bpm'] },
  { t: 'label', x: 106, y: 292, w: 80, h: 14, text: 'AUDIO', fs: 9 },
  { t: 'key', id: 'v1hd-audio', x: 120, y: 310, w: 52, h: 34, aria: 'AUDIO (Audio-Menü)', act: ['audio'] },
  { t: 'label', x: 20, y: 350, w: 120, h: 14, text: 'SETUP (Press 2sec)', fs: 8, align: 'left' },

  { t: 'box', x: 200, y: 44, w: 210, h: 300, r: 6, cls: 'rl-group' },
  { t: 'knob', id: 'v1hd-effects-a', cx: 255, cy: 115, size: 66, value: 0.5, aria: 'EFFECTS A', act: ['effect', 'A'] },
  { t: 'label', x: 326, y: 78, w: 52, h: 14, text: 'ON', fs: 9 },
  { t: 'key', id: 'v1hd-effects-a-on', x: 330, y: 96, w: 44, h: 30, aria: 'EFFECTS A ON', act: ['toggle', 'effects.A.on'] },
  { t: 'label', x: 378, y: 92, w: 28, h: 36, text: 'A', fs: 24, cls: 'rl-bus' },
  { t: 'label', x: 200, y: 184, w: 210, h: 16, text: 'EFFECTS', fs: 10 },
  { t: 'knob', id: 'v1hd-effects-b', cx: 255, cy: 270, size: 66, value: 0.5, aria: 'EFFECTS B', act: ['effect', 'B'] },
  { t: 'label', x: 326, y: 234, w: 52, h: 14, text: 'ON', fs: 9 },
  { t: 'key', id: 'v1hd-effects-b-on', x: 330, y: 252, w: 44, h: 30, aria: 'EFFECTS B ON', act: ['toggle', 'effects.B.on'] },
  { t: 'label', x: 378, y: 248, w: 28, h: 36, text: 'B', fs: 24, cls: 'rl-bus' },
  { t: 'led', id: 'v1hd-hdcp', cx: 436, cy: 194, size: 10, aria: 'HDCP-Anzeige' },
  { t: 'label', x: 420, y: 202, w: 40, h: 14, text: 'HDCP', fs: 9 },
  { t: 'label', x: 420, y: 96, w: 50, h: 40, text: 'A', fs: 30, cls: 'rl-bus' },
  { t: 'label', x: 420, y: 232, w: 50, h: 40, text: 'B', fs: 30, cls: 'rl-bus' },

  { t: 'box', x: 480, y: 44, w: 476, h: 300, r: 6, cls: 'rl-group' },
  ...row(4, (n, i) => ({ t: 'key', id: `v1hd-a-${n}`, x: XPT_X + i * XPT_PITCH, y: 62, w: XPT, h: XPT, variant: 'rl-xpt', r: 6, aria: `A-${n}`, act: ['xpt', 'A', n] })),
  ...row(4, (n, i) => ({ t: 'label', x: XPT_X + i * XPT_PITCH, y: 172, w: XPT, h: 18, text: String(n), fs: 13 })),
  ...row(4, (n, i) => ({ t: 'key', id: `v1hd-b-${n}`, x: XPT_X + i * XPT_PITCH, y: 200, w: XPT, h: XPT, variant: 'rl-xpt', r: 6, aria: `B-${n}`, act: ['xpt', 'B', n] })),

  { t: 'label', x: 970, y: 44, w: 90, h: 14, text: 'BPM SYNC', fs: 9 },
  { t: 'key', id: 'v1hd-bpm-sync', x: 985, y: 62, w: 60, h: 26, aria: 'BPM SYNC', act: ['toggle', 'bpmSync'] },
  { t: 'box', x: 975, y: 100, w: 80, h: 244, r: 6, cls: 'rl-group' },
  { t: 'label', x: 975, y: 106, w: 80, h: 14, text: 'WIPE', fs: 9 },
  { t: 'key', id: 'v1hd-wipe', x: 990, y: 124, w: 50, h: 30, aria: 'WIPE', act: ['effectType', 'wipe'] },
  { t: 'label', x: 975, y: 172, w: 80, h: 14, text: 'MIX', fs: 9 },
  { t: 'key', id: 'v1hd-mix', x: 990, y: 190, w: 50, h: 30, aria: 'MIX', act: ['effectType', 'mix'] },
  { t: 'label', x: 975, y: 238, w: 80, h: 14, text: 'CUT', fs: 9 },
  { t: 'key', id: 'v1hd-cut', x: 990, y: 256, w: 50, h: 30, aria: 'CUT', act: ['effectType', 'cut'] },

  { t: 'box', x: 1075, y: 44, w: 110, h: 300, r: 6, cls: 'rl-fader-well' },
  { t: 'fader', id: 'v1hd-fader', x: 1095, y: 60, w: 70, h: 268, capW: 100, capH: 40, value: 1, aria: 'A/B-Fader', act: ['fader'] },

  { t: 'box', x: 1205, y: 44, w: 130, h: 300, r: 6, cls: 'rl-group' },
  { t: 'key', id: 'v1hd-trans-a', x: 1230, y: 62, w: 80, h: 100, label: '▲', fs: 22, variant: 'rl-xpt', r: 6, aria: 'TRANSFORMER ▲ (Bus A)', act: ['transformer', 'A'] },
  { t: 'label', x: 1205, y: 178, w: 130, h: 16, text: 'TRANSFORMER', fs: 10 },
  { t: 'key', id: 'v1hd-trans-b', x: 1230, y: 226, w: 80, h: 100, label: '▼', fs: 22, variant: 'rl-xpt', r: 6, aria: 'TRANSFORMER ▼ (Bus B)', act: ['transformer', 'B'] }
];
