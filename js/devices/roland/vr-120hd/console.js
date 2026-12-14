/**
 * vr-120hd/console.js – Baut den Roland VR-120HD aus ./config.js und
 * verbindet ihn mit ../common/switcher.js (Modus 'single': eine Reihe
 * VIDEO SWITCHER legt auf Preset, CUT/AUTO schalten).
 */
import { BODY, ITEMS, REAR, TOUCH, SOURCES, DEFAULTS } from './config.js';
import { createSwitcher } from '../common/switcher.js';
import { createMultiview } from '../common/multiview.js';
import { buildItems } from '../common/builder.js';
import { createPanel } from '../../av/components.js';

/** @param {HTMLElement} content */
export function buildVr120hd(content) {
  content.classList.add('av-device', 'rl-device', 'rl-vr120hd');
  const switcher = createSwitcher({ mode: 'single', inputs: SOURCES.names.length, ...DEFAULTS });
  const { actions } = switcher;
  const menu = { show: () => {}, hide: () => {} };

  function onAction(act, item, value, phase) {
    if (!act) return;
    const [name, a, b] = act;
    const state = switcher.get();
    switch (name) {
      case 'xpt':
        if (state.mode === 'scene') { actions.set('scene.selected', b); menu.show('scene', { scene: b }); }
        else actions.select(a, b);
        break;
      case 'cut': actions.cut(); break;
      case 'auto': actions.auto(); break;
      case 'effect': actions.setEffect(a); break;
      case 'toggle': actions.toggle(a); break;
      case 'set': actions.set(a, b); break;
      case 'level': if (phase === 'move' || phase === 'release') actions.set(`audio.${a}.level`, value); break;
      case 'fadeToggle': actions.setFade(state.fade === 0.5 ? 0 : 0.5); break;
      case 'mode': actions.set('mode', state.mode === a ? 'none' : a); break;
      case 'setup':
        if (a === 'pinp') menu.show('pinp-setup', { pinp: b });
        else if (a === 'audio') menu.show('audio-setup', { channel: b });
        else menu.show('home', {});
        break;
      case 'exit': menu.hide(); break;
      default: break;
    }
  }

  buildItems(content, REAR, onAction);
  const body = createPanel({ x: BODY.x, y: BODY.y, width: BODY.w, height: BODY.h, radius: BODY.r, className: 'rl-body' });
  content.append(body);
  const controls = buildItems(body, ITEMS, onAction);
  const touch = createMultiview(content, { prefix: 'vr120', monitor: TOUCH, sources: SOURCES, frameControl: 'vr120-touchscreen', label: 'Touchscreen (Multiview)' });
  touch.frame.classList.add('rl-touch');
  const node = (id) => controls.get(id)?.node;

  // Live-Bedienung im Touchscreen: ON AIR, Plattform, PinP-Quelle.
  touch.windowLayer.addEventListener('click', (event) => {
    const hit = event.target.closest('[data-action]');
    if (!hit) return;
    const { action } = hit.dataset;
    if (action === 'onair') actions.toggle('streaming');
    if (action === 'pinp-source') actions.set(`pinp.${hit.dataset.pinp}.source`, Number(hit.dataset.input));
  });

  function light(state, reason) {
    touch.update(state);
    if (reason === 'tick') return;
    for (let n = 1; n <= SOURCES.names.length; n++) {
      const key = node(`vr120-xpt-${n}`);
      if (!key) continue;
      const scene = state.mode === 'scene';
      key.classList.toggle('is-blue', scene && state.scene.selected === n);
      key.classList.toggle('is-red', !scene && (n === state.program || (state.transition && n === state.preview)));
      key.classList.toggle('is-green', !scene && n === state.preview && !state.transition && n !== state.program);
    }
    node('vr120-auto')?.classList.toggle('is-green', !state.transition);
    node('vr120-auto')?.classList.toggle('is-red', Boolean(state.transition));
    ['mix', 'wipe', 'split1', 'split2'].forEach((id) => node(`vr120-trans-${id}`)?.classList.toggle('is-green', state.effect === id));
    ['input', 'aux', 'scene', 'macro'].forEach((id) => node(`vr120-mode-${id}`)?.classList.toggle('is-on', state.mode === id));
    ['multi', 'input', 'still', 'program'].forEach((id) => node(`vr120-monitor-${id}`)?.classList.toggle('is-green', state.monitorView === id));
    [1, 2, 3, 4].forEach((n) => {
      node(`vr120-pinp${n}-pgm`)?.classList.toggle('is-red', state.pinp[n].on);
      node(`vr120-pinp${n}-pvw`)?.classList.toggle('is-green', state.pinp[n].pvw);
    });
    [1, 2].forEach((n) => {
      node(`vr120-dsk${n}-pgm`)?.classList.toggle('is-red', state.dsk[n].on);
      node(`vr120-dsk${n}-pvw`)?.classList.toggle('is-green', state.dsk[n].pvw);
    });
    Object.entries(state.audio).forEach(([ch, value]) => {
      const prefix = ch === 'main' ? 'vr120-main' : `vr120-ch-${ch}`;
      node(`${prefix}-mute`)?.classList.toggle('is-red', value.mute);
      node(`${prefix}-solo`)?.classList.toggle('is-on', value.solo);
    });
    node('vr120-rec')?.classList.toggle('is-red', state.recording);
    node('vr120-output-fade')?.classList.toggle('is-red', state.fade !== 0.5);
    node('vr120-user-1')?.classList.toggle('is-on', state.freeze);
    [2, 3, 4].forEach((n) => node(`vr120-user-${n}`)?.classList.toggle('is-on', Boolean(state.user[n])));
    [1, 2, 3, 4].forEach((n) => node(`vr120-afx-${n}`)?.classList.toggle('is-on', Boolean(state.afx?.[n])));
    const meter = node('vr120-meter');
    if (meter) meter.style.setProperty('--rl-meter', String(state.audio.main.mute ? 0 : state.audio.main.level));
  }
  switcher.onChange(light);
  light(switcher.get());

  return { windowLayer: touch.windowLayer, switcher, menu, controls };
}
