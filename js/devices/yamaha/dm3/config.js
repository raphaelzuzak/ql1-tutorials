/**
 * yamaha/dm3/config.js – Zentrale Konfiguration und Maße der Yamaha DM3.
 * Orientiert an der kompakten Yamaha DM3 (9″-Touchscreen, 1× TOUCH AND TURN, 6 UDKs, 8+1 Motorfader).
 * // ANNAHME: Schematische Pixelmaße für kompakte Browser-Darstellung skaliert; Bedienstruktur folgt dem DM3 Reference Manual.
 */
import { DM_CHANNEL_COLORS } from '../dm-common/config.js';

export const DESIGN = {
  width: 980,
  height: 740
};

export const CSS_VARS = {
  'dm-pad': 14,
  'dm-gap': 10,
  'dm3-screen-w': 636,
  'dm-fader-row-h': 276,
  'dm-strip-gap': 6,
  'dm-strip-min-w': 56,
  'dm-master-strip-w': 74
};

export const DM3_BANKS = [
  { id: 'ch1-8', label: 'CH 1–8', sub: 'Input 1–8' },
  { id: 'ch9-16', label: 'CH 9–16', sub: 'Input 9–16' },
  { id: 'st-fx', label: 'ST / FX', sub: 'Returns' },
  { id: 'mix-mtx', label: 'MIX / MTX', sub: 'Busse' },
  { id: 'custom1', label: 'CUSTOM 1', sub: 'User' },
  { id: 'custom2', label: 'CUSTOM 2', sub: 'User' }
];

export const DM3_UDKS = [
  { id: 1, label: 'UDK 1', sub: 'Tap Tempo' },
  { id: 2, label: 'UDK 2', sub: 'Mute FX' },
  { id: 3, label: 'UDK 3', sub: 'Scene +1' },
  { id: 4, label: 'UDK 4', sub: 'Scene -1' },
  { id: 5, label: 'UDK 5', sub: 'Talkback' },
  { id: 6, label: 'UDK 6', sub: 'Clear Cue' }
];

export const DM3_CHANNELS = [
  { id: 1, name: 'Kick', color: DM_CHANNEL_COLORS.drums, gain: 22, phantom: false, hpfOn: false, hpfFreq: 40, fader: 72, meter: 56, source: 'OMNI IN 1' },
  { id: 2, name: 'Snare', color: DM_CHANNEL_COLORS.drums, gain: 26, phantom: false, hpfOn: true, hpfFreq: 90, fader: 68, meter: 50, source: 'OMNI IN 2' },
  { id: 3, name: 'Bass', color: DM_CHANNEL_COLORS.bass, gain: 18, phantom: true, hpfOn: false, hpfFreq: 45, fader: 66, meter: 46, source: 'OMNI IN 3' },
  { id: 4, name: 'E-Git', color: DM_CHANNEL_COLORS.guitar, gain: 16, phantom: false, hpfOn: true, hpfFreq: 100, fader: 64, meter: 42, source: 'OMNI IN 4' },
  { id: 5, name: 'Keys', color: DM_CHANNEL_COLORS.keys, gain: 10, phantom: false, hpfOn: false, hpfFreq: 80, fader: 60, meter: 38, source: 'OMNI IN 5' },
  { id: 6, name: 'Vox Lead', color: DM_CHANNEL_COLORS.vocals, gain: 30, phantom: true, hpfOn: false, hpfFreq: 100, fader: 76, meter: 62, source: 'OMNI IN 6' },
  { id: 7, name: 'Vox Back', color: DM_CHANNEL_COLORS.vocals, gain: 26, phantom: true, hpfOn: true, hpfFreq: 110, fader: 66, meter: 44, source: 'OMNI IN 7' },
  { id: 8, name: 'Host Mic', color: DM_CHANNEL_COLORS.speech, gain: 32, phantom: true, hpfOn: true, hpfFreq: 120, fader: 74, meter: 52, source: 'OMNI IN 8' }
];

export const DM3_MASTER = {
  id: 'st',
  chNumber: 'ST',
  name: 'Master L/R',
  color: DM_CHANNEL_COLORS.master,
  fader: 76,
  meter: 62
};

export const DM3_INITIAL_SCENES = [
  { num: 0, title: 'Initial Data', note: 'Werkseinstellung' },
  { num: 1, title: 'Club Gig Setup', note: 'Basis 96 kHz' },
  { num: 2, title: 'Band Soundcheck', note: 'Live Mix' },
  { num: 3, title: 'Moderation', note: 'Sprache + Playback' },
  { num: 4, title: '— frei —', note: '' },
  { num: 5, title: '— frei —', note: '' }
];

export const DM3_DANTE_SOURCES = [
  { id: 1, label: 'Tio1608 Ch 1' },
  { id: 2, label: 'Tio1608 Ch 2' },
  { id: 3, label: 'Tio1608 Ch 3' },
  { id: 4, label: 'Tio1608 Ch 4' }
];
