/**
 * midas/m32/config.js – Zentrale Maße, Farben, Regler-Bereiche und Demo-Daten für das Midas M32.
 * Alle Positionen, Größen und Standardwerte liegen hier (keine Magic Numbers).
 */

// ANNAHME: Design-Maße 1360×760 px (~16:9) für gute Lesbarkeit von 16 Input-Zügen + 8 Bus/DCA-Zügen + Main LR auf Desktop, Tablet und Handy.
export const DESIGN = { width: 1360, height: 760 };

export const LAYOUT = {
  padding: 12,
  gap: 8,
  headerHeight: 30,
  upperHeight: 326,
  screenWidth: 446,
  rightPanelWidth: 226,
  layerColWidth: 58,
  inputChannels: 16,
  busChannels: 8,
  faderTrackHeight: 152,
  faderCapHeight: 26,
  faderCapWidth: 20,
  knobSize: 28,
  smallKnobSize: 24,
  encoderRowHeight: 42,
  clickFlashMs: 140
};

export const CSS_VARS = {
  'm32-pad': LAYOUT.padding,
  'm32-gap': LAYOUT.gap,
  'm32-header-h': LAYOUT.headerHeight,
  'm32-upper-h': LAYOUT.upperHeight,
  'm32-screen-w': LAYOUT.screenWidth,
  'm32-right-w': LAYOUT.rightPanelWidth,
  'm32-layer-w': LAYOUT.layerColWidth,
  'm32-fader-h': LAYOUT.faderTrackHeight,
  'm32-cap-h': LAYOUT.faderCapHeight,
  'm32-cap-w': LAYOUT.faderCapWidth,
  'm32-knob': LAYOUT.knobSize,
  'm32-knob-sm': LAYOUT.smallKnobSize
};

// ANNAHME: M32-Faderweg 0..100 % entspricht -∞ bis +10 dB mit 0 dB bei 75 %.
export const FADER_CFG = {
  min: 0,
  max: 100,
  zeroPos: 75,
  keyboardStep: 2,
  dragSlopPx: 4
};

// ANNAHME: Vertikaler Ziehweg (140 px für Vollbereich) und Drehwinkel 270° (-135°..+135°).
export const KNOB_CFG = {
  dragPxFullRange: 140,
  sweepDeg: 270,
  keyboardStepRatio: 0.04,
  dragSlopPx: 4
};

export const KNOB_RANGES = {
  gain:       { min: -12, max: 60,  step: 0.5, defaultValue: 18 },
  lowCutFreq: { min: 20,  max: 400, step: 5,   defaultValue: 80 },
  gateThresh: { min: -80, max: 0,   step: 1,   defaultValue: -65 },
  compThresh: { min: -60, max: 0,   step: 1,   defaultValue: -18 },
  eqGain:     { min: -15, max: 15,  step: 0.5, defaultValue: 0 },
  eqFreq:     { min: 20,  max: 20000, step: 10, defaultValue: 320, log: true },
  eqQ:        { min: 0.3, max: 10,  step: 0.1, defaultValue: 2.0 },
  busSend:    { min: 0,   max: 100, step: 1,   defaultValue: 0 },
  monLevel:   { min: 0,   max: 100, step: 1,   defaultValue: 62 },
  screenEnc:  { min: 0,   max: 100, step: 1,   defaultValue: 50 }
};

export const MONITOR_DEFAULTS = {
  phones: 64,
  monitor: 58,
  screenEncoders: [50, 50, 50, 50, 50, 50]
};

export function formatFaderDb(pos) {
  if (pos <= 1) return '-∞ dB';
  if (pos >= FADER_CFG.zeroPos) {
    const db = ((pos - FADER_CFG.zeroPos) / (FADER_CFG.max - FADER_CFG.zeroPos)) * 10;
    return `+${db.toFixed(1)} dB`;
  }
  const ratio = pos / FADER_CFG.zeroPos;
  const db = -60 * Math.pow(1 - ratio, 1.6);
  return `${db.toFixed(1)} dB`;
}

export function formatFreq(hz) {
  if (hz >= 1000) return `${(hz / 1000).toFixed(hz >= 10000 ? 0 : 1)} kHz`;
  return `${Math.round(hz)} Hz`;
}

export const EQ_BANDS = [
  { id: 'low',   label: 'LOW',    freq: 100,  gain: 0.0,  q: 1.2, mode: 'LShv' },
  { id: 'lomid', label: 'LO MID', freq: 320,  gain: -3.0, q: 2.2, mode: 'PEQ' },
  { id: 'himid', label: 'HI MID', freq: 2800, gain: 2.0,  q: 1.6, mode: 'PEQ' },
  { id: 'high',  label: 'HIGH',   freq: 8500, gain: 1.5,  q: 1.0, mode: 'HShv' }
];

// ANNAHME: Praxisnahe Demo-Belegung für ein typisches Live-Setup auf CH 1–16.
export const DEMO_CHANNELS = [
  { id: 1,  name: 'Kick',     color: 'red',     gain: 18, phantom: false, lowCut: false, lowCutFreq: 40,  gateThresh: -42, compThresh: -16, eqOn: true,  bus1: 15, bus2: 0,  fader: 74, meter: 62 },
  { id: 2,  name: 'Snare',    color: 'red',     gain: 22, phantom: false, lowCut: true,  lowCutFreq: 90,  gateThresh: -48, compThresh: -18, eqOn: true,  bus1: 25, bus2: 20, fader: 70, meter: 54 },
  { id: 3,  name: 'HiHat',    color: 'yellow',  gain: 28, phantom: true,  lowCut: true,  lowCutFreq: 180, gateThresh: -65, compThresh: -20, eqOn: true,  bus1: 0,  bus2: 0,  fader: 56, meter: 36 },
  { id: 4,  name: 'OH L',     color: 'yellow',  gain: 30, phantom: true,  lowCut: true,  lowCutFreq: 160, gateThresh: -70, compThresh: -22, eqOn: false, bus1: 0,  bus2: 0,  fader: 60, meter: 42 },
  { id: 5,  name: 'OH R',     color: 'yellow',  gain: 30, phantom: true,  lowCut: true,  lowCutFreq: 160, gateThresh: -70, compThresh: -22, eqOn: false, bus1: 0,  bus2: 0,  fader: 60, meter: 40 },
  { id: 6,  name: 'E-Bass',   color: 'blue',    gain: 16, phantom: true,  lowCut: true,  lowCutFreq: 35,  gateThresh: -65, compThresh: -14, eqOn: true,  bus1: 45, bus2: 30, fader: 72, meter: 58 },
  { id: 7,  name: 'A-Git',    color: 'green',   gain: 24, phantom: true,  lowCut: true,  lowCutFreq: 95,  gateThresh: -65, compThresh: -18, eqOn: true,  bus1: 55, bus2: 40, fader: 64, meter: 46 },
  { id: 8,  name: 'E-Git',    color: 'green',   gain: 20, phantom: false, lowCut: true,  lowCutFreq: 85,  gateThresh: -60, compThresh: -18, eqOn: false, bus1: 35, bus2: 50, fader: 62, meter: 48 },
  { id: 9,  name: 'Keys L',   color: 'cyan',    gain: 12, phantom: false, lowCut: true,  lowCutFreq: 60,  gateThresh: -70, compThresh: -20, eqOn: false, bus1: 40, bus2: 35, fader: 65, meter: 44 },
  { id: 10, name: 'Keys R',   color: 'cyan',    gain: 12, phantom: false, lowCut: true,  lowCutFreq: 60,  gateThresh: -70, compThresh: -20, eqOn: false, bus1: 40, bus2: 35, fader: 65, meter: 44 },
  { id: 11, name: 'Vox Lead', color: 'magenta', gain: 32, phantom: false, lowCut: true,  lowCutFreq: 100, gateThresh: -58, compThresh: -15, eqOn: true,  bus1: 75, bus2: 65, fader: 78, meter: 66 },
  { id: 12, name: 'Vox BG 1', color: 'magenta', gain: 30, phantom: false, lowCut: true,  lowCutFreq: 110, gateThresh: -58, compThresh: -18, eqOn: true,  bus1: 50, bus2: 60, fader: 66, meter: 45 },
  { id: 13, name: 'Vox BG 2', color: 'magenta', gain: 30, phantom: false, lowCut: true,  lowCutFreq: 110, gateThresh: -58, compThresh: -18, eqOn: false, bus1: 45, bus2: 55, fader: 64, meter: 38 },
  { id: 14, name: 'Moderat.', color: 'white',   gain: 34, phantom: false, lowCut: true,  lowCutFreq: 105, gateThresh: -55, compThresh: -16, eqOn: true,  bus1: 30, bus2: 30, fader: 68, meter: 30 },
  { id: 15, name: 'Zusp. L',  color: 'white',   gain: 6,  phantom: false, lowCut: false, lowCutFreq: 20,  gateThresh: -80, compThresh: -24, eqOn: false, bus1: 20, bus2: 20, fader: 54, meter: 28 },
  { id: 16, name: 'Zusp. R',  color: 'white',   gain: 6,  phantom: false, lowCut: false, lowCutFreq: 20,  gateThresh: -80, compThresh: -24, eqOn: false, bus1: 20, bus2: 20, fader: 54, meter: 28 }
];

export const INPUT_LAYERS = [
  { id: 'ch1-16',  label: 'CH 1–16' },
  { id: 'ch17-32', label: 'CH 17–32' },
  { id: 'aux-usb', label: 'AUX / USB' },
  { id: 'bus-mst', label: 'BUS MST' }
];

export const BUS_LAYERS = [
  { id: 'dca1-8',  label: 'DCA 1–8' },
  { id: 'bus1-8',  label: 'BUS 1–8' },
  { id: 'bus9-16', label: 'BUS 9–16' },
  { id: 'mtx',     label: 'MTX / M/C' }
];

export const DEMO_BUSES = {
  'dca1-8': [
    { id: 1, name: 'Drums',  color: 'red',     fader: 76, meter: 60 },
    { id: 2, name: 'Bass',   color: 'blue',    fader: 74, meter: 54 },
    { id: 3, name: 'Guitars',color: 'green',   fader: 68, meter: 48 },
    { id: 4, name: 'Keys',   color: 'cyan',    fader: 66, meter: 44 },
    { id: 5, name: 'Vocals', color: 'magenta', fader: 78, meter: 64 },
    { id: 6, name: 'Speech', color: 'white',   fader: 70, meter: 32 },
    { id: 7, name: 'FX Ret', color: 'yellow',  fader: 56, meter: 38 },
    { id: 8, name: 'All In', color: 'white',   fader: 75, meter: 68 }
  ],
  'bus1-8': [
    { id: 1, name: 'Mon 1',  color: 'cyan',    fader: 70, meter: 46 },
    { id: 2, name: 'Mon 2',  color: 'cyan',    fader: 68, meter: 42 },
    { id: 3, name: 'Mon 3',  color: 'cyan',    fader: 66, meter: 40 },
    { id: 4, name: 'Mon 4',  color: 'cyan',    fader: 66, meter: 38 },
    { id: 5, name: 'IEM L',  color: 'blue',    fader: 72, meter: 50 },
    { id: 6, name: 'IEM R',  color: 'blue',    fader: 72, meter: 50 },
    { id: 7, name: 'SubGrp', color: 'green',   fader: 74, meter: 56 },
    { id: 8, name: 'RecBus', color: 'white',   fader: 68, meter: 48 }
  ],
  'bus9-16': [
    { id: 9,  name: 'Bus 9',  color: 'white',   fader: 60, meter: 30 },
    { id: 10, name: 'Bus 10', color: 'white',   fader: 60, meter: 30 },
    { id: 11, name: 'Bus 11', color: 'white',   fader: 60, meter: 26 },
    { id: 12, name: 'Bus 12', color: 'white',   fader: 60, meter: 26 },
    { id: 13, name: 'FX1 Hall', color: 'yellow', fader: 64, meter: 42 },
    { id: 14, name: 'FX2 Plate',color: 'yellow', fader: 58, meter: 34 },
    { id: 15, name: 'FX3 Delay',color: 'yellow', fader: 54, meter: 28 },
    { id: 16, name: 'FX4 Chor', color: 'yellow', fader: 50, meter: 24 }
  ],
  'mtx': [
    { id: 1, name: 'MTX PA L', color: 'red',    fader: 75, meter: 62 },
    { id: 2, name: 'MTX PA R', color: 'red',    fader: 75, meter: 62 },
    { id: 3, name: 'Frontfil', color: 'yellow', fader: 64, meter: 44 },
    { id: 4, name: 'Delay L',  color: 'cyan',   fader: 62, meter: 40 },
    { id: 5, name: 'Delay R',  color: 'cyan',   fader: 62, meter: 40 },
    { id: 6, name: 'Stream',   color: 'green',  fader: 70, meter: 52 },
    { id: 7, name: 'M/C Sub',  color: 'blue',   fader: 68, meter: 48 },
    { id: 8, name: 'Main M',   color: 'white',  fader: 75, meter: 58 }
  ]
};

export const SCREEN_TABS = [
  { id: 'home',    label: 'HOME' },
  { id: 'meters',  label: 'METERS' },
  { id: 'routing', label: 'ROUTING' },
  { id: 'setup',   label: 'SETUP' },
  { id: 'library', label: 'LIBRARY' },
  { id: 'effects', label: 'EFFECTS' },
  { id: 'muteg',   label: 'MUTE GRP' },
  { id: 'utility', label: 'UTILITY' }
];

export const DEMO_SCENES = [
  { num: '00', name: 'Init Console' },
  { num: '01', name: 'Soundcheck' },
  { num: '02', name: 'Band Live' },
  { num: '03', name: 'Moderation' },
  { num: '04', name: '--- frei ---' }
];

export const ROUTING_DEFAULTS = {
  in1_8: 'Local 1–8',
  in9_16: 'Local 9–16',
  in17_24: 'AES50 A1–8',
  in25_32: 'AES50 A9–16',
  out15: 'Main L (Post Fader)',
  out16: 'Main R (Post Fader)'
};
