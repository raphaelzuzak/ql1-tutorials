/**
 * v-1hd/screens.js – Menüs des V-1HD am PREVIEW-Monitor (SETUP, MEMORY,
 * AUDIO). Schematisch nach Owner's Manual „Menu Operations“ und „Menu List“.
 * Bedienung am Gerät: TRANSFORMER ▲/▼ = Zeile, A/B-Fader = Wert, MIX/WIPE = Seite.
 */
import { menuFrame, menuRow } from '../common/menu.js';
import { PREVIEW_OUT_MODES } from './config.js';

const HINT = 'TRANSFORMER ▲/▼ = Zeile · A/B-Fader = Wert · MIX/WIPE = Seite';
const AUDIO_ROWS = [
  { id: 'in1', label: 'HDMI INPUT 1 LEVEL', key: 'A-1' },
  { id: 'in2', label: 'HDMI INPUT 2 LEVEL', key: 'A-2' },
  { id: 'in3', label: 'HDMI INPUT 3 LEVEL', key: 'A-3' },
  { id: 'in4', label: 'HDMI INPUT 4 LEVEL', key: 'A-4' },
  { id: 'line', label: 'AUDIO IN LEVEL', key: 'B-1' },
  { id: 'mic', label: 'MIC LEVEL', key: 'B-2' },
  { id: 'master', label: 'MASTER OUT LEVEL', key: 'B-3' },
  { id: 'follow', label: 'AUDIO FOLLOW', key: 'B-4' }
];
const SETUP_ROWS = [
  { id: 'output-color', label: 'OUTPUT COLOR SPACE', value: 'AUTO' },
  { id: 'preview-color', label: 'PREVIEW COLOR SPACE', value: 'AUTO' },
  { id: 'preview-out', label: 'PREVIEW OUT', value: 'MULTI-VIEW' },
  { id: 'frame-rate', label: 'FRAME RATE', value: '59.94' },
  { id: 'hdcp', label: 'HDCP', value: 'OFF' }
];

export const SCREENS = {
  audio: {
    title: 'AUDIO-Menü',
    render: ({ sel = 'in1' } = {}) => menuFrame('AUDIO', AUDIO_ROWS.map((r) => menuRow(`v1hd-menu-audio-${r.id}`, `${r.label}  [${r.key}]`, r.id === 'follow' ? 'OFF' : '0 dB', r.id === sel)).join(''), HINT)
  },
  memory: {
    title: 'MEMORY-Menü',
    render: ({ sel = 1 } = {}) => menuFrame('MEMORY', [1, 2, 3, 4, 5, 6, 7, 8].map((n) => menuRow(`v1hd-menu-memory-${n}`, `MEMORY = ${n}`, n <= 4 ? `A-${n}` : `B-${n - 4}`, Number(sel) === n)).join(''), 'A-1…B-4 kurz = abrufen · lange halten = speichern')
  },
  setup: {
    title: 'SETUP-Menü',
    render: ({ sel = 'preview-out' } = {}) => menuFrame('SETUP', SETUP_ROWS.map((r) => menuRow(`v1hd-menu-setup-${r.id}`, r.label, r.value, r.id === sel)).join(''), HINT)
  },
  'setup-preview-out': {
    title: 'PREVIEW OUT',
    render: ({ viewId = 'multi-view' } = {}) => menuFrame('SETUP › PREVIEW OUT', PREVIEW_OUT_MODES.map((m) => menuRow(`v1hd-menu-pvwout-${m.id}`, m.label, m.id === viewId ? '◀' : '', m.id === viewId, { previewout: m.label })).join(''), 'MULTI-VIEW = 4-fach-Bild · OUTPUT = Programmbild · PREVIEW = nächstes Bild')
  }
};
