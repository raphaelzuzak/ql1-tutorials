/**
 * fixtures/menuPanel.js – Bedienfeld mit Display und Tasten (Cameo, Astera mit Display).
 *
 * Alles Modellspezifische kommt aus der Modell-Konfiguration:
 *   model.panel.display   { x, y, width, height, fontSize, lineHeight }
 *   model.panel.keys      [{ id, label, x, y, width, height, kind?, repeat?, aria }]
 *   model.menu            { tree, keymap }  (Menü-Maschine, siehe menu.js)
 *   model.specials, model.status(values), model.glow(snapshot), model.onConfirm, model.actions …
 * Jede Taste trägt data-control = <prefix>-key-<id>, das Display <prefix>-display.
 */
import { el, place } from '../../dom.js';
import { FIXTURE_LAYOUT, HOLD, TOAST_MS, PANEL_NOTE } from './config.js';
import { createMenuMachine, snapshotFromParams } from './menu.js';
import { renderDisplay } from './display.js';

export function buildMenuPanel(content, model, { overview, info }) {
  const L = FIXTURE_LAYOUT.panel;
  const { display, keys } = model.panel;
  const section = el('section', 'fx-panel');
  place(section, L.x, L.y, L.width, L.height);
  section.style.borderRadius = `${L.radius}px`;
  section.dataset.control = `${model.prefix}-panel`;
  const caption = el('h3', 'fx-caption');
  caption.append(`${model.label} · Bedienfeld `, el('small', '', PANEL_NOTE));
  caption.style.cssText = `left:${FIXTURE_LAYOUT.caption.inset}px;top:${FIXTURE_LAYOUT.caption.inset / 2}px;height:${FIXTURE_LAYOUT.caption.height}px;line-height:${FIXTURE_LAYOUT.caption.height}px;font-size:${FIXTURE_LAYOUT.caption.fontSize}px`;
  section.append(caption);

  const screen = el('div', `fx-display fx-display--${model.display.style}`);
  screen.dataset.control = `${model.prefix}-display`;
  place(screen, display.x, display.y, display.width, display.height);
  screen.style.fontSize = `${display.fontSize}px`;
  screen.style.lineHeight = `${display.lineHeight}px`;
  const toast = el('div', 'fx-toast');
  toast.hidden = true;
  place(toast, display.x, display.y + display.height + 6, display.width);
  section.append(screen, toast);

  if (model.panel.legend) {
    const legend = el('p', 'fx-legend', model.panel.legend.text);
    place(legend, model.panel.legend.x, model.panel.legend.y, model.panel.legend.width, model.panel.legend.height);
    legend.style.fontSize = `${model.panel.legend.fontSize}px`;
    section.append(legend);
  }
  let toastTimer = 0;
  const machine = createMenuMachine({
    tree: model.menu.tree,
    keymap: model.menu.keymap,
    defaults: model.defaults,
    specials: model.specials ?? {},
    hooks: {
      onConfirm: (node, value, values) => model.onConfirm?.(node, value, values),
      onSpecialChange: (name, page, field, values) => model.onSpecialChange?.(name, page, field, values),
      onAction: (action, values) => model.actions?.[action]?.(values, machine)
    }
  });

  function render() {
    const snap = machine.snapshot();
    renderDisplay(screen, snap, model, machine);
    overview.setGlow(model.glow(snap));
    overview.setLed?.(snap.on ? model.ledOn ?? '#35d07f' : '#2a2d33');
    info.update(snap.values);
    if (snap.toast) {
      toast.textContent = snap.toast;
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toast.hidden = true; }, TOAST_MS);
    }
  }

  keys.forEach((key) => {
    const button = el('button', `fx-key fx-key--${key.kind ?? 'default'}`, key.label);
    button.type = 'button';
    button.dataset.control = `${model.prefix}-key-${key.id}`;
    button.setAttribute('aria-label', key.aria ?? key.label);
    place(button, key.x, key.y, key.width, key.height);
    if (key.fontSize) button.style.fontSize = `${key.fontSize}px`;
    let repeatTimer = 0;
    let repeated = false;
    const stop = () => { clearTimeout(repeatTimer); clearInterval(repeatTimer); };
    if (key.repeat) {
      button.addEventListener('pointerdown', () => {
        repeated = false;
        stop();
        repeatTimer = setTimeout(() => {
          repeated = true;
          repeatTimer = setInterval(() => { machine.press(key.id); render(); }, HOLD.intervalMs);
        }, HOLD.delayMs);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((type) => button.addEventListener(type, stop));
    }
    button.addEventListener('click', () => {
      if (repeated) { repeated = false; return; }
      machine.press(key.id);
      render();
    });
    section.append(button);
  });
  content.append(section);

  const screenWindows = {
    show(id, params = {}) {
      if (!id) return;
      machine.restore(snapshotFromParams({ view: id, ...params }, model.defaults));
      render();
    },
    hide() {}
  };
  render();
  return { screenWindows, machine };
}
