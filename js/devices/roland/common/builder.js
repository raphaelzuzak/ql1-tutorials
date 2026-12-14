/**
 * roland/common/builder.js – Baut eine Geräteoberfläche aus einer Liste von
 * Elementen (Daten in der config.js des Geräts). Kein Maß steht hier; alles
 * kommt aus den Einträgen.
 *
 * Eintrag (t = Typ):
 *  { t: 'box',   x, y, w, h, r?, cls?, id?, aria? }            Fläche/Rahmen
 *  { t: 'label', x, y, w, h, text, fs?, cls?, align? }          Beschriftung
 *  { t: 'key',   id, x, y, w, h, label?, fs?, variant?, r?, aria?, act? }
 *  { t: 'led',   id?, cx, cy, size, aria? }
 *  { t: 'knob',  id, cx, cy, size, aria, value?, endless?, act?, press? }
 *  { t: 'fader', id, x, y, w, h, capW, capH, value?, aria, act?, cls? }
 *  { t: 'jack',  id, x, y, w, h, label, fs?, kind?, aria? }     Anschluss
 * act = [aktion, argument] – wird an onAction(act, item, value, phase) gegeben.
 */
import { createLabel, createPanel, createButton, createLed, createPort } from '../../av/components.js';
import { createKnob, createFader } from './components.js';

/**
 * @param {HTMLElement} parent
 * @param {Object[]} items
 * @param {(act: any[]|undefined, item: Object, value?: number, phase?: string) => void} onAction
 * @returns {Map<string, { node: HTMLElement, set?: Function, get?: Function, setState?: Function }>}
 */
export function buildItems(parent, items, onAction) {
  const controls = new Map();
  items.forEach((item) => {
    let node;
    let api = null;
    switch (item.t) {
      case 'box':
        node = createPanel({ x: item.x, y: item.y, width: item.w, height: item.h, radius: item.r ?? 0, className: item.cls ?? '', control: item.id, ariaLabel: item.aria });
        break;
      case 'label':
        node = createLabel({ x: item.x, y: item.y, width: item.w, height: item.h, text: item.text, fontSize: item.fs ?? 11, className: item.cls ?? 'rl-caption', align: item.align ?? 'center' });
        break;
      case 'key':
        node = createButton({ x: item.x, y: item.y, width: item.w, height: item.h, label: item.label ?? '', fontSize: item.fs ?? 11, control: item.id, ariaLabel: item.aria, variant: item.variant ?? 'rl-key', radius: item.r ?? 4, onPress: () => onAction(item.act, item) });
        break;
      case 'led':
        api = createLed({ cx: item.cx, cy: item.cy, size: item.size, control: item.id, ariaLabel: item.aria });
        node = api.element ?? api;
        break;
      case 'knob':
        api = createKnob({
          cx: item.cx, cy: item.cy, size: item.size, control: item.id, ariaLabel: item.aria, value: item.value ?? 0.5, endless: Boolean(item.endless), className: item.cls ?? '',
          onChange: (value) => onAction(item.act, item, value, 'change'),
          onStep: (delta) => onAction(item.act, item, delta, 'step'),
          onPress: () => onAction(item.press, item, undefined, 'press')
        });
        node = api.element;
        break;
      case 'fader':
        api = createFader({
          x: item.x, y: item.y, width: item.w, height: item.h, capWidth: item.capW, capHeight: item.capH, value: item.value ?? 0, control: item.id, ariaLabel: item.aria, className: item.cls ?? '',
          onChange: (value) => onAction(item.act, item, value, 'move'),
          onRelease: (value) => onAction(item.act, item, value, 'release'),
          onPress: () => onAction(item.act, item, undefined, 'press')
        });
        node = api.element;
        break;
      case 'jack':
        node = createPort({ x: item.x, y: item.y, width: item.w, height: item.h, label: item.label, fontSize: item.fs ?? 10, radius: item.r ?? 3, control: item.id, ariaLabel: item.aria });
        node.classList.add('rl-jack', `rl-jack--${item.kind ?? 'hdmi'}`);
        node.tabIndex = 0;
        node.setAttribute('role', 'button');
        break;
      default:
        console.warn(`Unbekannter Elementtyp: ${item.t}`);
        return;
    }
    parent.append(node);
    if (item.id) controls.set(item.id, { node, ...(api && api !== node ? api : {}) });
  });
  return controls;
}

/** Hilfen für config.js: Reihe gleichartiger Elemente erzeugen. */
export function row(count, make) {
  return Array.from({ length: count }, (_, index) => make(index + 1, index));
}
