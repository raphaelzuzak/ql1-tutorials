/**
 * v-8hd/console.js – Baut den Roland V-8HD (Rückseiten-Streifen, Draufsicht,
 * eingebauter Monitor mit Multiview) aus ./config.js und verbindet die
 * Bedienelemente mit dem gemeinsamen Zustand (../common/switcher.js).
 */
import { BODY, ITEMS, REAR, MONITOR, SOURCES, DEFAULTS, SOURCE_MODES, OUT_ASSIGN_LABEL } from './config.js';
import { createSwitcher } from '../common/switcher.js';
import { createMultiview } from '../common/multiview.js';
import { buildItems } from '../common/builder.js';
import { VIDEO_FADER } from '../common/config.js';
import { createPanel, createLabel } from '../../av/components.js';

/** @param {HTMLElement} content */
export function buildV8hd(content) {
  content.classList.add('av-device', 'rl-device', 'rl-v8hd');
  const switcher = createSwitcher({ mode: 'pgmpst', inputs: SOURCES.names.length, ...DEFAULTS });
  const { actions } = switcher;
  const menu = { open: false, show: () => {}, hide: () => {} };

  function onAction(act, item, value, phase) {
    if (!act) return;
    const [name, a, b] = act;
    const state = switcher.get();
    switch (name) {
      case 'xpt': actions.select(a, b); break;
      case 'cut': actions.cut(); break;
      case 'auto': actions.auto(); break;
      case 'fader':
        if (phase === 'move') actions.faderMove(value);
        else if (phase === 'release') actions.faderRelease(value, VIDEO_FADER.completeFraction);
        else if (phase === 'press') actions.auto();
        break;
      case 'transition': actions.setEffect(state.effect === 'mix' ? 'wipe' : 'mix'); break;
      case 'fade': if (phase === 'change') actions.setFade(value); break;
      case 'freeze': actions.toggle('freeze'); break;
      case 'toggle': actions.toggle(a); break;
      case 'pinpPos': if (phase === 'change') actions.set(`pinp.${a}.${b}`, b === 'v' ? 1 - value : value); break;
      case 'mode': {
        const index = SOURCE_MODES.findIndex((mode) => mode.id === state.srcMode);
        actions.set('srcMode', SOURCE_MODES[(index + 1) % SOURCE_MODES.length].id);
        break;
      }
      case 'src':
        if (state.srcMode === 'aux') actions.set('aux', a);
        else if (state.srcMode === 'pinp1') actions.set('pinp.1.source', a);
        else if (state.srcMode === 'pinp2') actions.set('pinp.2.source', a);
        else actions.set('memory.selected', a);
        break;
      case 'menu': if (menu.open) menu.hide(); else menu.show(); break;
      case 'exit': menu.hide(); break;
      default: break;
    }
  }

  const rear = buildItems(content, REAR, onAction);
  const assignLabels = [1, 2, 3].map((n) => {
    const { x, y, w, h, pitch, fs } = OUT_ASSIGN_LABEL;
    const label = createLabel({ x: x + (n - 1) * pitch, y, width: w, height: h, text: '', fontSize: fs, className: 'rl-assign' });
    content.append(label);
    return label;
  });
  const body = createPanel({ x: BODY.x, y: BODY.y, width: BODY.w, height: BODY.h, radius: BODY.r, className: 'rl-body rl-body--light' });
  content.append(body);
  const controls = buildItems(body, ITEMS, onAction);
  const multiview = createMultiview(content, { prefix: 'v8hd', monitor: MONITOR, sources: SOURCES, label: 'Eingebauter Monitor (Multiview)' });
  const node = (id) => controls.get(id)?.node;
  const led = (id, on, color = 'green') => controls.get(id)?.setState?.(on ? color : null);

  // Menü-Klicks im Monitor setzen die Ausgangszuweisung live (data-output/data-bus).
  multiview.windowLayer.addEventListener('click', (event) => {
    const option = event.target.closest('[data-bus]');
    if (option) actions.set(`outputs.${option.dataset.output}`, option.dataset.bus);
  });

  function light(state, reason) {
    multiview.update(state);
    if (reason === 'tick') return;
    for (let n = 1; n <= SOURCES.names.length; n++) {
      node(`v8hd-a-${n}`)?.classList.toggle('is-red', n === state.program);
      const b = node(`v8hd-b-${n}`);
      b?.classList.toggle('is-green', n === state.preview && !state.transition);
      b?.classList.toggle('is-red', n === state.preview && Boolean(state.transition));
      const src = node(`v8hd-src-${n}`);
      const active = { aux: state.aux, pinp1: state.pinp[1].source, pinp2: state.pinp[2].source, memory: state.memory.selected }[state.srcMode];
      src?.classList.toggle('is-on', n === active);
      src?.setAttribute('data-mode', state.srcMode);
    }
    node('v8hd-auto')?.classList.toggle('is-red', Boolean(state.transition));
    led('v8hd-trans-led-mix', state.effect === 'mix');
    led('v8hd-trans-led-wipe', state.effect === 'wipe');
    SOURCE_MODES.forEach((mode) => led(`v8hd-mode-led-${mode.id}`, state.srcMode === mode.id, mode.id === 'memory' ? 'orange' : 'green'));
    [1, 2].forEach((n) => {
      node(`v8hd-pinp${n}-on`)?.classList.toggle('is-red', state.pinp[n].on);
      node(`v8hd-pinp${n}-pvw`)?.classList.toggle('is-green', state.pinp[n].pvw);
    });
    node('v8hd-dsk-on')?.classList.toggle('is-red', state.dsk[1].on);
    node('v8hd-dsk-pvw')?.classList.toggle('is-green', state.dsk[1].pvw);
    node('v8hd-vfx-a')?.classList.toggle('is-on', state.vfx.A);
    node('v8hd-vfx-b')?.classList.toggle('is-on', state.vfx.B);
    node('v8hd-user-1')?.classList.toggle('is-on', state.freeze);
    node('v8hd-user-2')?.classList.toggle('is-on', state.autoSwitching);
    node('v8hd-capture')?.classList.toggle('is-red', state.fade !== 0.5);
    if (reason !== 'tick') controls.get('v8hd-fader')?.set?.(state.fader, false);
    led('v8hd-fader-led-a', state.onAir === 'A', 'orange');
    led('v8hd-fader-led-b', state.onAir === 'B', 'orange');
    assignLabels.forEach((label, index) => { label.textContent = state.outputs[index + 1]; });
  }
  switcher.onChange(light);
  light(switcher.get());

  return { windowLayer: multiview.windowLayer, switcher, menu, controls, rear };
}
