/**
 * v-1hd/console.js – Baut den Roland V-1HD (Anschlüsse, zwei Monitore,
 * Draufsicht) aus ./config.js und verbindet ihn mit ../common/switcher.js
 * (Modus 'ab': Reihe A → Bus A, Reihe B → Bus B; A/B-Fader oben = Bus A).
 */
import { BODY, ITEMS, REAR, MONITOR_OUT, MONITOR_PVW, MONITOR_CAPTIONS, SOURCES, DEFAULTS, EFFECT_FILTER } from './config.js';
import { createSwitcher } from '../common/switcher.js';
import { createMultiview } from '../common/multiview.js';
import { buildItems } from '../common/builder.js';
import { VIDEO_FADER } from '../common/config.js';
import { createPanel } from '../../av/components.js';

const MEMORY_PER_ROW = 4;

/** @param {HTMLElement} content */
export function buildV1hd(content) {
  content.classList.add('av-device', 'rl-device', 'rl-v1hd');
  const switcher = createSwitcher({ mode: 'ab', inputs: SOURCES.names.length, ...DEFAULTS });
  const { actions } = switcher;
  /** Menü-Anbindung, wird in device.js mit den Bildschirmfenstern verbunden. */
  const menu = { show: () => {}, hide: () => {} };

  function onAction(act, item, value, phase) {
    if (!act) return;
    const [name, a, b] = act;
    const state = switcher.get();
    switch (name) {
      case 'xpt':
        if (state.memoryMode) { actions.set('memory.selected', a === 'A' ? b : b + MEMORY_PER_ROW); menu.show('memory', { sel: switcher.get().memory.selected }); }
        else if (state.audioMenu) { actions.set('audioSel', a === 'A' ? `in${b}` : ['line', 'mic', 'master', 'follow'][b - 1]); menu.show('audio', { sel: switcher.get().audioSel }); }
        else actions.select(a, b);
        break;
      case 'fader':
        if (state.audioMenu || state.memoryMode) break;
        if (phase === 'move') actions.faderMove(1 - value);
        else if (phase === 'release') actions.faderRelease(1 - value, VIDEO_FADER.completeFraction);
        else if (phase === 'press') actions.auto();
        break;
      case 'transformer': if (state.onAir !== a) actions.auto(); break;
      case 'effectType': actions.setEffect(a); break;
      case 'fade': if (phase === 'change') actions.setFade(value); break;
      case 'freeze': actions.toggle('freeze'); break;
      case 'toggle': actions.toggle(a); break;
      case 'effect': if (phase === 'change') actions.set(`effects.${a}.value`, value); break;
      case 'memory':
        actions.set('audioMenu', false);
        actions.toggle('memoryMode');
        if (switcher.get().memoryMode) menu.show('memory', { sel: state.memory.selected }); else menu.hide();
        break;
      case 'audio':
        actions.set('memoryMode', false);
        actions.toggle('audioMenu');
        if (switcher.get().audioMenu) menu.show('audio', { sel: state.audioSel }); else menu.hide();
        break;
      default: break;
    }
  }

  buildItems(content, REAR, onAction);
  buildItems(content, MONITOR_CAPTIONS, onAction);
  const programMonitor = createMultiview(content, { prefix: 'v1hd', monitor: MONITOR_OUT, sources: SOURCES, layout: 'pgm', frameControl: 'v1hd-out-monitor', label: 'Monitor am OUTPUT (Programmbild)' });
  const previewMonitor = createMultiview(content, { prefix: 'v1hd', monitor: MONITOR_PVW, sources: SOURCES, layout: 'quad', frameControl: 'v1hd-multiview', label: 'Monitor am PREVIEW (Multiview)' });
  const body = createPanel({ x: BODY.x, y: BODY.y, width: BODY.w, height: BODY.h, radius: BODY.r, className: 'rl-body' });
  content.append(body);
  const controls = buildItems(body, ITEMS, onAction);
  const node = (id) => controls.get(id)?.node;

  previewMonitor.windowLayer.addEventListener('click', (event) => {
    const option = event.target.closest('[data-previewout]');
    if (option) actions.set('previewOut', option.dataset.previewout);
  });

  function light(state, reason) {
    const filter = state.effects[state.onAir].on ? `hue-rotate(${Math.round(state.effects[state.onAir].value * EFFECT_FILTER.hueDegPerUnit)}deg) saturate(${EFFECT_FILTER.saturate})` : '';
    const view = { ...state, pgmFilter: filter };
    programMonitor.update(view);
    previewMonitor.update(view);
    if (reason === 'tick') return;
    ['A', 'B'].forEach((side) => {
      for (let n = 1; n <= SOURCES.names.length; n++) {
        const key = node(`v1hd-${side.toLowerCase()}-${n}`);
        if (!key) continue;
        const memoryNumber = side === 'A' ? n : n + MEMORY_PER_ROW;
        const selected = !state.memoryMode && state.bus[side] === n;
        key.classList.toggle('is-blue', state.memoryMode && state.memory.selected === memoryNumber);
        key.classList.toggle('is-red', selected && state.onAir === side);
        key.classList.toggle('is-green', selected && state.onAir !== side);
      }
    });
    ['wipe', 'mix', 'cut'].forEach((type) => node(`v1hd-${type}`)?.classList.toggle('is-on', state.effect === type));
    node('v1hd-effects-a-on')?.classList.toggle('is-on', state.effects.A.on);
    node('v1hd-effects-b-on')?.classList.toggle('is-on', state.effects.B.on);
    node('v1hd-memory')?.classList.toggle('is-on', state.memoryMode);
    node('v1hd-audio')?.classList.toggle('is-on', state.audioMenu);
    node('v1hd-freeze')?.classList.toggle('is-on', state.freeze);
    node('v1hd-bpm-sync')?.classList.toggle('is-on', state.bpmSync);
    node('v1hd-trans-a')?.classList.toggle('is-on', state.onAir === 'A' && !state.transition);
    node('v1hd-trans-b')?.classList.toggle('is-on', state.onAir === 'B' && !state.transition);
    controls.get('v1hd-fader')?.set?.(1 - state.fader, false);
  }
  switcher.onChange(light);
  light(switcher.get());

  return { windowLayer: previewMonitor.windowLayer, switcher, menu, controls };
}
