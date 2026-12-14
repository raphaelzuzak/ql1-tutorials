/**
 * vr-120hd/config.js – Maße, Positionen und Texte des Roland VR-120HD
 * (Direct Streaming AV Mixer: 7-Zoll-Touchscreen, Audiomischer, Video-
 * Switcher 1–8, Streaming/Aufnahme).
 *
 * Designpixel, Ursprung oben links. Oben die Anschlüsse der Rückseite,
 * darunter die Draufsicht. ITEMS relativ zum Gehäuse (BODY). Anordnung nach
 * „VR-120HD Reference Manual“, Panel Descriptions / Top Panel (Nr. 1–27).
 */
// UNSICHER: eigene, vereinfachte Nachzeichnung, nicht maßstabsgetreu; die
// Rückseite ist schematisch (Anzahl und Reihenfolge der Buchsen vereinfacht).
import { row } from '../common/builder.js';

export const DESIGN = { width: 1500, height: 1040 };
export const BODY = { x: 40, y: 136, w: 1420, h: 884, r: 18 };

export const SOURCES = {
  names: ['Kamera 1', 'Kamera 2', 'Kamera 3', 'Kamera 4', 'Laptop', 'Folien', 'Online 1', 'Online 2'],
  colors: ['#c0392b', '#2471a3', '#1e8449', '#b9770e', '#6c3483', '#34495e', '#117a65', '#a04000']
};

/** Touchscreen (12): zeigt Multiview und Einstellungsbildschirme. */
export const TOUCH = { x: BODY.x + 736, y: BODY.y + 14, w: 556, h: 322, bezel: 8, r: 8, cols: 4, topFraction: 0.5, labelFs: 11, nameFs: 15, badgeFs: 12, pinpFraction: 0.32 };

export const STREAM_PLATFORMS = [
  { id: 'youtube', label: 'YouTube Live' },
  { id: 'facebook', label: 'Facebook Live' },
  { id: 'twitch', label: 'Twitch' },
  { id: 'rtmp', label: 'Eigener RTMP-Server' }
];

export const CHANNELS = 8;

export const DEFAULTS = {
  bus: { A: 1, B: 2 },
  time: 1,
  extra: {
    pinp: { 1: { on: false, pvw: false, source: 5, h: 0.9, v: 0.12 }, 2: { on: false, pvw: false, source: 7, h: 0.1, v: 0.12 }, 3: { on: false, pvw: false, source: 3, h: 0.9, v: 0.9 }, 4: { on: false, pvw: false, source: 4, h: 0.1, v: 0.9 } },
    dsk: { 1: { on: false, pvw: false, text: 'Bauchbinde · Name / Titel' }, 2: { on: false, pvw: false, text: 'LOGO' } },
    audio: Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i === 8 ? 'main' : String(i + 1), { level: 0.7, mute: false, solo: false }])),
    mode: 'none',
    scene: { selected: null },
    monitorView: 'multi',
    streaming: false,
    recording: false,
    user: {}
  }
};

const K = 30; // kleine Tasten
const CH_X = 47;
const CH_PITCH = 74;
const XPT_X = 742;
const XPT_PITCH = 70;

export const REAR = [
  { t: 'box', x: 40, y: 12, w: 1420, h: 108, r: 12, cls: 'rl-rear', id: 'vr120-rear', aria: 'Rückseite: Anschlüsse' },
  { t: 'label', x: 60, y: 18, w: 400, h: 16, text: 'RÜCKSEITE · ANSCHLÜSSE', fs: 11, align: 'left' },
  { t: 'label', x: 60, y: 38, w: 360, h: 14, text: 'HDMI IN 1–6', fs: 10, align: 'left' },
  ...row(6, (n, i) => ({ t: 'jack', id: `vr120-hdmi-in-${n}`, x: 60 + i * 60, y: 58, w: 52, h: 34, label: `${n}`, fs: 11, aria: `HDMI IN ${n}` })),
  { t: 'label', x: 430, y: 38, w: 360, h: 14, text: 'SDI IN 1–6', fs: 10, align: 'left' },
  ...row(6, (n, i) => ({ t: 'jack', id: `vr120-sdi-in-${n}`, x: 430 + i * 50, y: 58, w: 40, h: 34, label: `${n}`, kind: 'sdi', fs: 11, aria: `SDI IN ${n}` })),
  { t: 'label', x: 740, y: 38, w: 200, h: 14, text: 'HDMI OUT 1–3', fs: 10, align: 'left' },
  ...row(3, (n, i) => ({ t: 'jack', id: `vr120-hdmi-out-${n}`, x: 740 + i * 60, y: 58, w: 52, h: 34, label: `${n}`, fs: 11, aria: `HDMI OUT ${n}` })),
  { t: 'label', x: 930, y: 38, w: 200, h: 14, text: 'SDI OUT 1–3', fs: 10, align: 'left' },
  ...row(3, (n, i) => ({ t: 'jack', id: `vr120-sdi-out-${n}`, x: 930 + i * 50, y: 58, w: 40, h: 34, label: `${n}`, kind: 'sdi', fs: 11, aria: `SDI OUT ${n}` })),
  { t: 'label', x: 1100, y: 38, w: 340, h: 14, text: 'STREAM · USB · AUDIO', fs: 10, align: 'left' },
  { t: 'jack', id: 'vr120-direct-stream', x: 1100, y: 58, w: 76, h: 34, label: 'DIRECT STREAM', fs: 8, aria: 'DIRECT STREAM (LAN)' },
  { t: 'jack', id: 'vr120-usb-stream', x: 1182, y: 58, w: 64, h: 34, label: 'USB STREAM', fs: 8, kind: 'usb', aria: 'USB STREAM (USB-C)' },
  { t: 'jack', id: 'vr120-usb-host', x: 1252, y: 58, w: 56, h: 34, label: 'USB', fs: 9, kind: 'usb', aria: 'USB-Speicher (Aufnahme)' },
  { t: 'jack', id: 'vr120-audio-in', x: 1314, y: 58, w: 64, h: 34, label: 'AUDIO IN', fs: 8, kind: 'audio', aria: 'AUDIO IN (XLR/TRS)' },
  { t: 'jack', id: 'vr120-phones', x: 1384, y: 58, w: 60, h: 34, label: 'PHONES', fs: 8, kind: 'audio', aria: 'Kopfhörer' }
];

const strip = (n, i) => {
  const x = CH_X + i * CH_PITCH;
  return [
    { t: 'knob', id: `vr120-gain-${n}`, cx: x, cy: 272, size: 48, value: 0.5, aria: `GAIN Kanal ${n}` },
    { t: 'key', id: `vr120-ch-${n}-setup`, x: x - 25, y: 338, w: 50, h: K - 4, label: 'SETUP', fs: 8, variant: 'rl-key-small', aria: `SETUP Kanal ${n}`, act: ['setup', 'audio', n] },
    { t: 'key', id: `vr120-ch-${n}-solo`, x: x - 25, y: 400, w: 50, h: K - 4, label: 'SOLO', fs: 8, variant: 'rl-key-small', aria: `SOLO Kanal ${n}`, act: ['toggle', `audio.${n}.solo`] },
    { t: 'key', id: `vr120-ch-${n}-mute`, x: x - 25, y: 462, w: 50, h: K - 4, label: 'MUTE', fs: 8, variant: 'rl-key-small', aria: `MUTE Kanal ${n}`, act: ['toggle', `audio.${n}.mute`] },
    { t: 'fader', id: `vr120-fader-${n}`, x: x - 22, y: 520, w: 44, h: 290, capW: 40, capH: 30, value: 0.7, cls: 'rl-fader--audio', aria: `Fader Kanal ${n}`, act: ['level', String(n)] },
    { t: 'label', x: x - 30, y: 826, w: 60, h: 18, text: n === 7 ? '7/8' : (n === 8 ? '9/10' : String(n)), fs: 12 }
  ];
};

export const ITEMS = [
  { t: 'label', x: 20, y: 0, w: 200, h: 22, text: 'Roland', fs: 16, cls: 'rl-brand', align: 'left' },
  { t: 'label', x: 900, y: 0, w: 500, h: 22, text: 'DIRECT STREAMING AV MIXER  VR-120HD', fs: 13, cls: 'rl-model', align: 'right' },

  // 1 AUDIO PLAYER
  { t: 'box', x: 12, y: 26, w: 380, h: 180, r: 6, cls: 'rl-group' },
  { t: 'label', x: 12, y: 30, w: 380, h: 14, text: 'AUDIO PLAYER', fs: 10 },
  { t: 'knob', id: 'vr120-player-level', cx: 47, cy: 92, size: 48, value: 0.7, aria: 'AUDIO PLAYER LEVEL' },
  { t: 'key', id: 'vr120-player-setup', x: 25, y: 160, w: 44, h: K - 4, label: 'SETUP', fs: 8, variant: 'rl-key-small', aria: 'AUDIO PLAYER SETUP' },
  ...row(8, (n, i) => ({ t: 'key', id: `vr120-pad-${n}`, x: 110 + (i % 4) * 68, y: 56 + Math.floor(i / 4) * 72, w: 56, h: 56, label: String(n), fs: 13, variant: 'rl-key', r: 8, aria: `AUDIO PLAYER Pad ${n}`, act: ['pad', n] })),

  // 2 AUDIO EFFECT, 3 Busse
  { t: 'box', x: 404, y: 26, w: 314, h: 76, r: 6, cls: 'rl-group' },
  { t: 'label', x: 404, y: 30, w: 314, h: 14, text: 'AUDIO EFFECT', fs: 10 },
  { t: 'key', id: 'vr120-afx-setup', x: 416, y: 62, w: 48, h: K - 4, label: 'SETUP', fs: 8, variant: 'rl-key-small', aria: 'AUDIO EFFECT SETUP' },
  ...row(4, (n, i) => ({ t: 'key', id: `vr120-afx-${n}`, x: 476 + i * 60, y: 62, w: 48, h: K - 4, label: ['AUTO MIX', 'CEREMONY', 'KERFUL', 'REVERB'][i], fs: 7, variant: 'rl-key-small', aria: `AUDIO EFFECT ${n}`, act: ['toggle', `afx.${n}`] })),
  { t: 'box', x: 404, y: 110, w: 314, h: 96, r: 6, cls: 'rl-group' },
  ...[['aux1', 'AUX 1'], ['aux2', 'AUX 2'], ['usb', 'USB OUT'], ['stream', 'STREAM/REC']].map(([id, label], i) => ({ t: 'knob', id: `vr120-bus-${id}`, cx: 445 + i * 78, cy: 152, size: 44, value: 0.7, aria: `${label} Pegel` })),
  ...[['AUX 1'], ['AUX 2'], ['USB OUT'], ['STREAM/REC']].map(([label], i) => ({ t: 'label', x: 410 + i * 78, y: 180, w: 70, h: 14, text: label, fs: 8 })),

  // 4–7 GAIN, SETUP, SOLO, MUTE; 10 Fader; 11 MAIN
  ...row(CHANNELS, strip).flat(),
  { t: 'box', x: 616, y: 230, w: 102, h: 90, r: 4, cls: 'rl-meter', id: 'vr120-meter', aria: 'Pegelanzeige MAIN' },
  { t: 'key', id: 'vr120-main-setup', x: 642, y: 338, w: 50, h: K - 4, label: 'SETUP', fs: 8, variant: 'rl-key-small', aria: 'SETUP MAIN', act: ['setup', 'audio', 'main'] },
  { t: 'key', id: 'vr120-main-solo', x: 642, y: 400, w: 50, h: K - 4, label: 'SOLO', fs: 8, variant: 'rl-key-small', aria: 'SOLO MAIN', act: ['toggle', 'audio.main.solo'] },
  { t: 'key', id: 'vr120-main-mute', x: 642, y: 462, w: 50, h: K - 4, label: 'MUTE', fs: 8, variant: 'rl-key-small', aria: 'MUTE MAIN', act: ['toggle', 'audio.main.mute'] },
  { t: 'fader', id: 'vr120-main-fader', x: 645, y: 520, w: 44, h: 290, capW: 40, capH: 30, value: 0.7, cls: 'rl-fader--red', aria: 'MAIN-Fader', act: ['level', 'main'] },
  { t: 'label', x: 632, y: 826, w: 70, h: 18, text: 'MAIN', fs: 12 },
  { t: 'label', x: 12, y: 850, w: 600, h: 16, text: 'AUDIO MIXER', fs: 10 },

  // 13–16, 19, 22, 27 rechte Spalte
  { t: 'label', x: 1338, y: 34, w: 70, h: 14, text: 'REC', fs: 9 },
  { t: 'key', id: 'vr120-rec', x: 1353, y: 52, w: 40, h: 34, aria: 'REC (Aufnahme)', act: ['toggle', 'recording'] },
  { t: 'label', x: 1338, y: 102, w: 70, h: 14, text: 'EXIT', fs: 9 },
  { t: 'key', id: 'vr120-exit', x: 1353, y: 120, w: 40, h: 34, aria: 'EXIT', act: ['exit'] },
  { t: 'knob', id: 'vr120-value', cx: 1373, cy: 220, size: 58, endless: true, aria: 'VALUE (Drehen/Drücken)' },
  { t: 'label', x: 1328, y: 252, w: 90, h: 14, text: 'VALUE', fs: 9 },
  { t: 'key', id: 'vr120-output-fade', x: 1343, y: 290, w: 60, h: 56, label: 'OUTPUT FADE', fs: 8, aria: 'OUTPUT FADE', act: ['fadeToggle'] },
  { t: 'label', x: 1328, y: 368, w: 90, h: 14, text: 'AUDIO LEVEL', fs: 8 },
  { t: 'key', id: 'vr120-audio-level', x: 1353, y: 386, w: 40, h: 30, aria: 'AUDIO LEVEL', act: ['setup', 'audio-level'] },
  { t: 'label', x: 1328, y: 430, w: 90, h: 14, text: 'CAPTURE IMAGE', fs: 8 },
  { t: 'key', id: 'vr120-capture', x: 1353, y: 448, w: 40, h: 30, aria: 'CAPTURE IMAGE' },
  { t: 'led', id: 'vr120-bt', cx: 1373, cy: 506, size: 10, aria: 'Bluetooth-Anzeige' },
  { t: 'box', x: 1326, y: 560, w: 94, h: 290, r: 6, cls: 'rl-group' },
  { t: 'label', x: 1326, y: 566, w: 94, h: 14, text: 'PANEL OPERATION', fs: 8 },
  { t: 'key', id: 'vr120-cut', x: 1338, y: 600, w: 70, h: 70, label: 'CUT', fs: 13, variant: 'rl-xpt', r: 8, aria: 'CUT', act: ['cut'] },
  { t: 'key', id: 'vr120-auto', x: 1338, y: 740, w: 70, h: 70, label: 'AUTO', fs: 13, variant: 'rl-xpt', r: 8, aria: 'AUTO', act: ['auto'] },

  // 17 USER, 18 MONITOR
  { t: 'box', x: 736, y: 352, w: 286, h: 80, r: 6, cls: 'rl-group' },
  { t: 'label', x: 736, y: 356, w: 286, h: 14, text: 'USER', fs: 10 },
  { t: 'key', id: 'vr120-user-setup', x: 746, y: 388, w: 46, h: K - 4, label: 'SETUP', fs: 8, variant: 'rl-key-small', aria: 'USER SETUP' },
  ...row(4, (n, i) => ({ t: 'key', id: `vr120-user-${n}`, x: 800 + i * 54, y: 388, w: 46, h: K - 4, label: ['FREEZE', 'AUTO SW', 'STREAM', 'SEQUENCER'][i], fs: 7, variant: 'rl-key-small', aria: `USER ${n}`, act: n === 1 ? ['toggle', 'freeze'] : ['toggle', `user.${n}`] })),
  { t: 'box', x: 1032, y: 352, w: 286, h: 80, r: 6, cls: 'rl-group' },
  { t: 'label', x: 1032, y: 356, w: 286, h: 14, text: 'MONITOR', fs: 10 },
  { t: 'key', id: 'vr120-monitor-setup', x: 1042, y: 388, w: 46, h: K - 4, label: 'SETUP', fs: 8, variant: 'rl-key-small', aria: 'MONITOR SETUP' },
  ...[['multi', 'MULTI VIEW'], ['input', 'INPUT VIEW'], ['still', 'STILL VIEW'], ['program', 'PROGRAM']].map(([id, label], i) => ({ t: 'key', id: `vr120-monitor-${id}`, x: 1096 + i * 54, y: 388, w: 46, h: K - 4, label, fs: 7, variant: 'rl-key-small', aria: `MONITOR ${label}`, act: ['set', 'monitorView', id] })),

  // 20 PinP & KEY 1–4, 21 DSK 1/2
  { t: 'box', x: 736, y: 444, w: 410, h: 176, r: 6, cls: 'rl-group' },
  ...[1, 2, 3, 4].flatMap((n) => {
    const x = 746 + ((n - 1) % 2) * 202;
    const y = 450 + Math.floor((n - 1) / 2) * 86;
    return [
      { t: 'label', x, y, w: 190, h: 14, text: `PinP & KEY ${n}`, fs: 9, align: 'left' },
      { t: 'key', id: `vr120-pinp${n}-setup`, x, y: y + 24, w: 46, h: K, label: 'SETUP', fs: 8, variant: 'rl-key-small', aria: `PinP & KEY ${n} SETUP`, act: ['setup', 'pinp', n] },
      { t: 'key', id: `vr120-pinp${n}-pvw`, x: x + 66, y: y + 24, w: 46, h: K, label: 'PVW', fs: 8, variant: 'rl-key-small', aria: `PinP & KEY ${n} PVW`, act: ['toggle', `pinp.${n}.pvw`] },
      { t: 'key', id: `vr120-pinp${n}-pgm`, x: x + 128, y: y + 24, w: 46, h: K, label: 'PGM', fs: 8, variant: 'rl-key-small', aria: `PinP & KEY ${n} PGM`, act: ['toggle', `pinp.${n}.on`] }
    ];
  }),
  { t: 'box', x: 1156, y: 444, w: 162, h: 176, r: 6, cls: 'rl-group' },
  ...[1, 2].flatMap((n) => {
    const y = 450 + (n - 1) * 86;
    return [
      { t: 'label', x: 1162, y, w: 150, h: 14, text: `DSK ${n}`, fs: 9, align: 'left' },
      { t: 'key', id: `vr120-dsk${n}-setup`, x: 1162, y: y + 24, w: 44, h: K, label: 'SETUP', fs: 8, variant: 'rl-key-small', aria: `DSK ${n} SETUP`, act: ['setup', 'dsk', n] },
      { t: 'key', id: `vr120-dsk${n}-pvw`, x: 1212, y: y + 24, w: 44, h: K, label: 'PVW', fs: 8, variant: 'rl-key-small', aria: `DSK ${n} PVW`, act: ['toggle', `dsk.${n}.pvw`] },
      { t: 'key', id: `vr120-dsk${n}-pgm`, x: 1262, y: y + 24, w: 44, h: K, label: 'PGM', fs: 8, variant: 'rl-key-small', aria: `DSK ${n} PGM`, act: ['toggle', `dsk.${n}.on`] }
    ];
  }),

  // 24 MODE, 25 TRANSITION
  { t: 'box', x: 736, y: 632, w: 286, h: 80, r: 6, cls: 'rl-group' },
  { t: 'label', x: 736, y: 636, w: 286, h: 14, text: 'MODE', fs: 10 },
  ...[['setup', 'SETUP'], ['input', 'INPUT ASSIGN'], ['aux', 'AUX'], ['scene', 'SCENE MEMORY'], ['macro', 'MACRO']].map(([id, label], i) => ({ t: 'key', id: `vr120-mode-${id}`, x: 746 + i * 54, y: 668, w: 46, h: K - 4, label, fs: 6, variant: 'rl-key-small', aria: `MODE ${label}`, act: id === 'setup' ? ['setup', 'mode'] : ['mode', id] })),
  { t: 'box', x: 1032, y: 632, w: 286, h: 80, r: 6, cls: 'rl-group' },
  { t: 'label', x: 1032, y: 636, w: 286, h: 14, text: 'TRANSITION', fs: 10 },
  ...[['setup', 'SETUP'], ['mix', 'MIX'], ['wipe', 'WIPE'], ['split1', 'SPLIT 1'], ['split2', 'SPLIT 2']].map(([id, label], i) => ({ t: 'key', id: `vr120-trans-${id}`, x: 1042 + i * 54, y: 668, w: 46, h: K - 4, label, fs: 7, variant: 'rl-key-small', aria: `TRANSITION ${label}`, act: id === 'setup' ? ['setup', 'transition'] : ['effect', id] })),

  // 26 VIDEO SWITCHER
  { t: 'box', x: 736, y: 724, w: 582, h: 126, r: 6, cls: 'rl-group' },
  ...row(8, (n, i) => ({ t: 'key', id: `vr120-xpt-${n}`, x: XPT_X + 6 + i * XPT_PITCH, y: 740, w: 60, h: 60, label: String(n), fs: 15, variant: 'rl-xpt', r: 8, aria: `VIDEO SWITCHER ${n}`, act: ['xpt', 'pst', n] })),
  { t: 'label', x: 736, y: 816, w: 582, h: 16, text: 'VIDEO SWITCHER', fs: 10 }
];
