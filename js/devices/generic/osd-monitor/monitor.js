/**
 * osd-monitor/monitor.js – Baut den Monitor (Gehäuse, Bildfläche, Tasten im
 * unteren Rahmen, Fuß) und simuliert das OSD: INPUT öffnet die
 * Eingangsliste, MENU das Menü, ▲/▼ wählen bzw. ändern, OK bestätigt bzw.
 * startet das Einstellen, ↩ geht zurück. Alle Maße aus ./config.js.
 */
import { MONITOR, KEYS, MENU, DEFAULTS, SIMULATION, PORT_HDMI_IN } from './config.js';
import { renderMonitor } from './osd.js';
import { el, place, clamp } from '../../../dom.js';
import { createPanel, createLabel, createButton, createLed, createPort } from '../../av/components.js';

/** Alle Menüpunkte in Reihenfolge (Kategorie + Punkt), ohne reine Infos. */
const FLAT_ITEMS = MENU.flatMap((cat) => cat.items.filter((item) => item.type !== 'info').map((item) => ({ cat: cat.key, item })));

/**
 * @param {HTMLElement} content  Zeichenfläche (DESIGN-Größe)
 * @returns {{ windowLayer: HTMLElement }}
 */
export function buildMonitor(content) {
  content.classList.add('av-device', 'mon');
  const values = { ...DEFAULTS };
  const state = { on: true, osd: null, cursor: 0, editing: false, inputCursor: values.input, banner: '' };
  let bannerTimer = null;

  const { x, y, width, height, radius, bezel, bezelBottom, stand, model } = MONITOR;
  const neckX = x + width / 2 - stand.neckWidth / 2;
  content.append(
    createPanel({ x: neckX, y: y + height, width: stand.neckWidth, height: stand.neckHeight, className: 'mon-stand' }),
    createPanel({ x: x + width / 2 - stand.footWidth / 2, y: y + height + stand.neckHeight, width: stand.footWidth, height: stand.footHeight, radius: stand.footHeight, className: 'mon-stand' })
  );
  const housing = createPanel({ x, y, width, height, radius, className: 'mon-housing' });
  content.append(housing);
  const screen = createPanel({ x: bezel, y: bezel, width: width - 2 * bezel, height: height - bezel - bezelBottom, className: 'mon-screen', control: 'mon-screen', ariaLabel: 'Bildschirm' });
  const live = el('div', 'mon-layer');
  const windowLayer = el('div', 'av-window-layer mon-layer');
  windowLayer.hidden = true;
  screen.append(live, windowLayer);
  housing.append(screen);
  const bottomY = height - bezelBottom;
  housing.append(createLabel({ x: model.x, y: bottomY, width: model.width, height: bezelBottom, text: model.text, fontSize: model.fontSize, className: 'mon-model', align: 'left' }));

  housing.append(createPort({ ...PORT_HDMI_IN, y: bottomY + (bezelBottom - PORT_HDMI_IN.height) / 2, control: 'mon-hdmi-in', ariaLabel: 'Anschluss HDMI IN (von Videoregie oder Laptop)' }));

  const keyY = bottomY + (bezelBottom - KEYS.height) / 2;
  const keysWidth = KEYS.items.length * KEYS.width + (KEYS.items.length - 1) * KEYS.gap;
  const firstX = width - KEYS.rightInset - keysWidth;
  KEYS.items.forEach((item, index) => {
    housing.append(createButton({ x: firstX + index * (KEYS.width + KEYS.gap), y: keyY, width: KEYS.width, height: KEYS.height, label: item.label, fontSize: KEYS.fontSize, radius: KEYS.radius, control: `mon-btn-${item.key}`, ariaLabel: item.ariaLabel, variant: 'mon', onPress: () => press(item.key) }));
  });
  const led = createLed({ cx: firstX - KEYS.led.gapToKeys, cy: bottomY + bezelBottom / 2, size: KEYS.led.size, control: 'mon-led-power', ariaLabel: 'Betriebsanzeige' });
  housing.append(led.element);

  function showBanner(text) {
    state.banner = text;
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => { state.banner = ''; render(); }, SIMULATION.bannerMs);
  }

  function change(item, direction) {
    if (item.type === 'range') {
      values[item.key] = clamp(values[item.key] + direction * item.step, item.min, item.max);
    } else if (item.type === 'list') {
      const index = item.values.indexOf(values[item.key]);
      values[item.key] = item.values[(index + direction + item.values.length) % item.values.length];
    }
  }

  function press(key) {
    if (key === 'power') { state.on = !state.on; state.osd = null; render(); return; }
    if (!state.on) return;
    const inputs = MENU[0].items[0].values;
    const current = FLAT_ITEMS[state.cursor];
    switch (key) {
      case 'input':
        state.osd = state.osd === 'input' ? null : 'input';
        state.inputCursor = values.input;
        break;
      case 'menu':
        state.osd = state.osd === 'menu' ? null : 'menu';
        state.editing = false;
        break;
      case 'up':
      case 'down': {
        const direction = key === 'up' ? -1 : 1;
        if (state.osd === 'input') {
          const index = inputs.indexOf(state.inputCursor);
          state.inputCursor = inputs[clamp(index + direction, 0, inputs.length - 1)];
        } else if (state.osd === 'menu' && state.editing) {
          // ▲ erhöht, ▼ verringert (Listen: ▲ = vorheriger Eintrag).
          change(current.item, current.item.type === 'range' ? -direction : direction);
        } else if (state.osd === 'menu') {
          state.cursor = clamp(state.cursor + direction, 0, FLAT_ITEMS.length - 1);
        }
        break;
      }
      case 'ok':
        if (state.osd === 'input') {
          values.input = state.inputCursor;
          state.osd = null;
          showBanner(values.input);
        } else if (state.osd === 'menu') {
          state.editing = !state.editing;
        }
        break;
      case 'back':
        if (state.editing) state.editing = false;
        else state.osd = null;
        break;
      default: break;
    }
    render();
  }

  function render() {
    const current = FLAT_ITEMS[state.cursor];
    live.innerHTML = renderMonitor({
      ...values,
      off: !state.on,
      osd: state.osd,
      cat: current.cat,
      item: current.item.key,
      editing: state.editing,
      inputCursor: state.inputCursor,
      banner: state.banner
    });
    led.setState(state.on ? 'green' : 'orange');
  }
  render();

  return { windowLayer };
}
