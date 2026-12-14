/**
 * vr-120hd/screens.js – Bildschirme des Touchscreens (schematisch, keine
 * Bildschirmkopie) nach Reference Manual: Streaming/Recording-Einstellungen
 * mit <ON AIR>, PinP-&-KEY-Einstellung, Audio-SETUP, SCENE MEMORY.
 * Antippbare Felder tragen data-control (Präfix vr120-touch-).
 */
import { menuFrame, menuRow } from '../common/menu.js';
import { STREAM_PLATFORMS, SOURCES } from './config.js';

const HOME = [
  { id: 'streaming', label: 'STREAMING / RECORDING' },
  { id: 'input', label: 'VIDEO INPUT' },
  { id: 'output', label: 'VIDEO OUTPUT' },
  { id: 'audio', label: 'AUDIO' },
  { id: 'system', label: 'SYSTEM' }
];
const TOUCH_HINT = 'Antippen oder VALUE drehen/drücken · EXIT = zurück';

export const SCREENS = {
  home: {
    title: 'MENU',
    render: ({ sel = 'streaming' } = {}) => menuFrame('MENU', HOME.map((r) => menuRow(`vr120-touch-${r.id}`, r.label, '▶', r.id === sel)).join(''), TOUCH_HINT)
  },
  stream: {
    title: 'STREAMING / RECORDING',
    render: ({ platformId = 'youtube' } = {}) => menuFrame('STREAMING / RECORDING › Plattform', STREAM_PLATFORMS.map((p) => menuRow(`vr120-touch-platform-${p.id}`, p.label, p.id === platformId ? '●' : '', p.id === platformId)).join('') + menuRow('vr120-touch-onair', 'ON AIR', 'Stopp', false, { action: 'onair' }), TOUCH_HINT)
  },
  'stream-live': {
    title: 'STREAMING läuft',
    render: ({ platform = 'YouTube Live' } = {}) => menuFrame('STREAMING / RECORDING', menuRow('vr120-touch-status', `${platform}`, '● LIVE 00:00:05', true) + menuRow('vr120-touch-onair', 'ON AIR', 'Läuft – Tippen stoppt', false, { action: 'onair' }), TOUCH_HINT)
  },
  'pinp-setup': {
    title: 'PinP & KEY',
    render: ({ pinp = 1, input = 5 } = {}) => menuFrame(`PinP & KEY ${pinp} › SOURCE`, SOURCES.names.map((name, i) => menuRow(`vr120-touch-pinp-source-${i + 1}`, `${i + 1} · ${name}`, Number(input) === i + 1 ? '◀' : '', Number(input) === i + 1, { action: 'pinp-source', pinp, input: i + 1 })).join(''), 'Quelle antippen · Position/Größe ebenfalls hier')
  },
  'audio-setup': {
    title: 'AUDIO SETUP',
    render: ({ channel = 1 } = {}) => menuFrame(`AUDIO › CH ${channel}`, [['gain', 'GAIN', '+30 dB'], ['phantom', 'PHANTOM +48V', 'OFF'], ['hpf', 'LOW CUT', '80 Hz'], ['comp', 'COMPRESSOR', 'ON'], ['eq', 'EQ', 'FLAT'], ['afv', 'AUDIO FOLLOW VIDEO', 'OFF']].map(([id, label, value], i) => menuRow(`vr120-touch-audio-${id}`, label, value, i === 0)).join(''), TOUCH_HINT)
  },
  scene: {
    title: 'SCENE MEMORY',
    render: ({ scene = 1 } = {}) => menuFrame('SCENE MEMORY', [1, 2, 3, 4, 5, 6, 7, 8].map((n) => menuRow(`vr120-touch-scene-${n}`, `SCENE ${n}`, Number(scene) === n ? 'gespeichert' : '', Number(scene) === n)).join(''), 'Taste kurz = abrufen · lange halten = speichern')
  }
};
