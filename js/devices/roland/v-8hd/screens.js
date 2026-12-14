/**
 * v-8hd/screens.js – Menü des V-8HD, eingeblendet über dem Multiview auf dem
 * eingebauten Monitor (und an OUTPUT 3). Schematisch, keine Bildschirmkopie.
 * Pfad laut Handbuch „Changing Output Bus Assignments“:
 * [MENU] → VIDEO OUTPUT → OUTPUT 1–3 → OUTPUT ASSIGN → Bus.
 * Jedes antippbare Feld trägt eine data-control-ID (Präfix v8hd-menu-).
 */
import { OUTPUT_BUSES } from './config.js';
import { menuFrame, menuRow } from '../common/menu.js';

const TOP_ITEMS = [
  { id: 'video-input', label: 'VIDEO INPUT' },
  { id: 'video-output', label: 'VIDEO OUTPUT' },
  { id: 'audio-input', label: 'AUDIO INPUT' },
  { id: 'audio-output', label: 'AUDIO OUTPUT' },
  { id: 'transition-time', label: 'TRANSITION TIME' },
  { id: 'pinp', label: 'PinP 1/2' },
  { id: 'dsk', label: 'DSK' },
  { id: 'system', label: 'SYSTEM' }
];
const OUTPUT_ITEMS = [
  { id: 'assign', label: 'OUTPUT ASSIGN' },
  { id: 'color-space', label: 'COLOR SPACE' },
  { id: 'signal', label: 'DVI-D/HDMI SIGNAL' },
  { id: 'contrast', label: 'CONTRAST' }
];

export const SCREENS = {
  menu: {
    title: 'V-8HD Menü',
    render: ({ sel = 'video-output' } = {}) => menuFrame('MENU', TOP_ITEMS.map((item) => menuRow(`v8hd-menu-${item.id}`, item.label, '▶', item.id === sel)).join(''))
  },
  'menu-output-select': {
    title: 'VIDEO OUTPUT',
    render: ({ output = 3 } = {}) => menuFrame('MENU › VIDEO OUTPUT', [1, 2, 3].map((n) => menuRow(`v8hd-menu-output-${n}`, `OUTPUT ${n}`, '▶', Number(output) === n)).join(''))
  },
  'menu-output': {
    title: 'OUTPUT',
    render: ({ output = 3, current = 'MULTI-VIEW' } = {}) => menuFrame(`MENU › VIDEO OUTPUT › OUTPUT ${output}`, OUTPUT_ITEMS.map((item, i) => menuRow(`v8hd-menu-${item.id}`, item.label, i === 0 ? current : '…', i === 0)).join(''))
  },
  'menu-assign': {
    title: 'OUTPUT ASSIGN',
    render: ({ output = 3, busId = 'multi-view' } = {}) => menuFrame(`OUTPUT ${output} › OUTPUT ASSIGN`, OUTPUT_BUSES.map((bus) => menuRow(`v8hd-menu-bus-${bus.id}`, bus.label, bus.id === busId ? '◀' : '', bus.id === busId, { output, bus: bus.label })).join(''))
  },
  'memory-saved': {
    title: 'PRESET MEMORY',
    render: ({ memory = 1 } = {}) => menuFrame('PRESET MEMORY', menuRow('v8hd-menu-memory', `MEMORY ${memory}`, 'SAVED', true), 'Langes Drücken speichert · kurzes Drücken ruft auf')
  }
};
