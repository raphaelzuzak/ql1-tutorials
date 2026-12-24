/**
 * yamaha/dm7/config.js – Zentrale Konfiguration und Maße der Yamaha DM7.
 * Orientiert an der Standard-DM7 (28 Fader: 12 + 12 + 4 Master, 2× 12,1″-Touchscreens + 7″-Utility-Screen).
 * // ANNAHME: Schematische Pixelmaße für kompakte Browser-Darstellung skaliert; Positionen folgen dem DM7-Panel-Layout.
 */
import { DM_CHANNEL_COLORS } from '../dm-common/config.js';

export const DESIGN = {
  width: 1440,
  height: 820
};

export const CSS_VARS = {
  'dm-pad': 14,
  'dm-gap': 10,
  'dm7-screen1-w': 486,
  'dm7-screen2-w': 430,
  'dm-fader-row-h': 296,
  'dm-bank-col-w': 86,
  'dm-strip-gap': 4,
  'dm-strip-min-w': 40,
  'dm-master-strip-w': 52
};

export const DM7_BANKS = [
  { id: 'ch1-12', label: 'CH 1–12', sub: 'Input A' },
  { id: 'ch13-24', label: 'CH 13–24', sub: 'Input B' },
  { id: 'mix', label: 'MIX 1–12', sub: 'Sends' },
  { id: 'dca', label: 'DCA 1–12', sub: 'Gruppen' },
  { id: 'custom-a', label: 'CUSTOM A', sub: 'User' }
];

export const DM7_UDKS = [
  { id: 1, label: 'UDK 1', sub: 'Tap Tempo' },
  { id: 2, label: 'UDK 2', sub: 'Talkback' },
  { id: 3, label: 'UDK 3', sub: 'Mute FX' },
  { id: 4, label: 'UDK 4', sub: 'Dante Patch' },
  { id: 5, label: 'UDK 5', sub: 'Scene +1' },
  { id: 6, label: 'UDK 6', sub: 'Scene -1' },
  { id: 7, label: 'UDK 7', sub: 'Oscillator' },
  { id: 8, label: 'UDK 8', sub: 'Clear Solo' }
];

export const DM7_CHANNELS = [
  { id: 1, name: 'Kick', color: DM_CHANNEL_COLORS.drums, gain: 24, phantom: false, hpfOn: false, hpfFreq: 40, fader: 72, meter: 58, danteIn: 'Dante 1 (Rio 1)' },
  { id: 2, name: 'Snare', color: DM_CHANNEL_COLORS.drums, gain: 28, phantom: false, hpfOn: true, hpfFreq: 90, fader: 70, meter: 52, danteIn: 'Dante 2 (Rio 2)' },
  { id: 3, name: 'HiHat', color: DM_CHANNEL_COLORS.drums, gain: 22, phantom: true, hpfOn: true, hpfFreq: 200, fader: 56, meter: 38, danteIn: 'Dante 3 (Rio 3)' },
  { id: 4, name: 'Bass DI', color: DM_CHANNEL_COLORS.bass, gain: 18, phantom: true, hpfOn: true, hpfFreq: 45, fader: 68, meter: 48, danteIn: 'Dante 4 (Rio 4)' },
  { id: 5, name: 'E-Git L', color: DM_CHANNEL_COLORS.guitar, gain: 16, phantom: false, hpfOn: true, hpfFreq: 100, fader: 64, meter: 44, danteIn: 'Dante 5 (Rio 5)' },
  { id: 6, name: 'Keys L', color: DM_CHANNEL_COLORS.keys, gain: 12, phantom: false, hpfOn: false, hpfFreq: 80, fader: 62, meter: 40, danteIn: 'Dante 6 (Rio 6)' },
  { id: 7, name: 'Vox Lead', color: DM_CHANNEL_COLORS.vocals, gain: 30, phantom: true, hpfOn: false, hpfFreq: 100, fader: 76, meter: 62, danteIn: 'Dante 7 (Rio 7)' },
  { id: 8, name: 'Vox Back', color: DM_CHANNEL_COLORS.vocals, gain: 26, phantom: true, hpfOn: true, hpfFreq: 110, fader: 66, meter: 46, danteIn: 'Dante 8 (Rio 8)' },
  { id: 9, name: 'Host Mic', color: DM_CHANNEL_COLORS.speech, gain: 32, phantom: true, hpfOn: true, hpfFreq: 120, fader: 74, meter: 50, danteIn: 'Local 1' },
  { id: 10, name: 'Guest 1', color: DM_CHANNEL_COLORS.speech, gain: 29, phantom: true, hpfOn: true, hpfFreq: 120, fader: 68, meter: 36, danteIn: 'Local 2' },
  { id: 11, name: 'Playback L', color: DM_CHANNEL_COLORS.fx, gain: 6, phantom: false, hpfOn: false, hpfFreq: 40, fader: 60, meter: 34, danteIn: 'Dante 11' },
  { id: 12, name: 'Playback R', color: DM_CHANNEL_COLORS.fx, gain: 6, phantom: false, hpfOn: false, hpfFreq: 40, fader: 60, meter: 34, danteIn: 'Dante 12' }
];

export const DM7_MASTERS = [
  { id: 'dca1', chNumber: 'DCA 1', name: 'Drums', color: DM_CHANNEL_COLORS.drums, fader: 74, meter: 56 },
  { id: 'dca2', chNumber: 'DCA 2', name: 'Vocals', color: DM_CHANNEL_COLORS.vocals, fader: 76, meter: 60 },
  { id: 'st', chNumber: 'ST L/R', name: 'Master', color: DM_CHANNEL_COLORS.master, fader: 75, meter: 64 },
  { id: 'mono', chNumber: 'MONO', name: 'Sub/M', color: DM_CHANNEL_COLORS.master, fader: 68, meter: 48 }
];

export const DM7_INITIAL_SCENES = [
  { num: 0, title: 'Initial Data', note: 'Werkseinstellung' },
  { num: 1, title: 'Soundcheck Band', note: 'Basis-Mix 96 kHz' },
  { num: 2, title: 'Opener Live', note: 'Band + Host Mic' },
  { num: 3, title: 'Panel Talk', note: 'Sprache + Automixer' },
  { num: 4, title: '— frei —', note: '' },
  { num: 5, title: '— frei —', note: '' }
];

export const DM7_DANTE_SOURCES = [
  { id: 1, label: 'Rio3224 Ch 1' },
  { id: 2, label: 'Rio3224 Ch 2' },
  { id: 3, label: 'Rio3224 Ch 3' },
  { id: 4, label: 'Rio3224 Ch 4' }
];
