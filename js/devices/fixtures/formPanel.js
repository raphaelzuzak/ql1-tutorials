/**
 * fixtures/formPanel.js – Bedienfeld für Leuchten ohne Display (Astera AX3):
 * Einstellungen laufen über die Astera App („DMX Configuration“ → Senden →
 * Leuchte am Knopf antippen). Farbe und Helligkeit kommen ebenfalls aus der App.
 *
 * Modell-Konfiguration (model.form):
 *   rows        [{ id, label, kind: 'cycle'|'stepper', key, values? | min, max, step }]
 *   send        { label }                  Senden
 *   colours     { key, label, swatches: [{ id, label, color }] }
 *   level       { key, label, min, max, step, unit }
 *   layout      Maße (Designpixel im Bedienfeld)
 * data-control: <prefix>-form-<row>-prev|next|value, <prefix>-form-send, <prefix>-colour-<id>,
 * <prefix>-level-minus|plus|value, die Taste der Leuchte <prefix>-button.
 */
import { el, place, clamp } from '../../dom.js';
import { FIXTURE_LAYOUT, TOAST_MS, PANEL_NOTE, DMX } from './config.js';

export function buildFormPanel(content, model, { overview, info }) {
  const L = FIXTURE_LAYOUT.panel;
  const { form } = model;
  const g = form.layout;
  const p = model.prefix;
  const section = el('section', 'fx-panel fx-panel--form');
  place(section, L.x, L.y, L.width, L.height);
  section.style.borderRadius = `${L.radius}px`;
  section.dataset.control = `${p}-panel`;
  const caption = el('h3', 'fx-caption');
  caption.append(`${form.title} `, el('small', '', PANEL_NOTE));
  caption.style.cssText = `left:${FIXTURE_LAYOUT.caption.inset}px;top:${FIXTURE_LAYOUT.caption.inset / 2}px;height:${FIXTURE_LAYOUT.caption.height}px;line-height:${FIXTURE_LAYOUT.caption.height}px;font-size:${FIXTURE_LAYOUT.caption.fontSize}px`;
  section.append(caption);

  const state = { ...model.defaults, pending: false };
  /** Was die Leuchte tatsächlich eingestellt hat (nach Senden + Antippen). */
  let lamp = { ...model.defaults };
  const toast = el('div', 'fx-toast');
  toast.hidden = true;
  place(toast, g.padding, L.height - g.toastBottom, L.width - g.padding * 2);
  let toastTimer = 0;
  const say = (text) => {
    toast.textContent = text; toast.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, TOAST_MS);
  };

  const refs = {};
  const small = (control, label, x, y, width, height, aria) => {
    const b = el('button', 'fx-key fx-key--step', label);
    b.type = 'button'; b.dataset.control = control; b.setAttribute('aria-label', aria ?? label);
    place(b, x, y, width, height); b.style.fontSize = `${g.fontSize}px`;
    section.append(b);
    return b;
  };
  const labelAt = (text, y) => {
    const t = el('span', 'fx-form__label', text);
    place(t, g.padding, y, g.labelWidth, g.rowHeight);
    t.style.fontSize = `${g.fontSize}px`; t.style.lineHeight = `${g.rowHeight}px`;
    section.append(t);
  };
  const valueAt = (control, x, y, width) => {
    const v = el('output', 'fx-form__value');
    v.dataset.control = control;
    place(v, x, y, width, g.rowHeight);
    v.style.fontSize = `${g.fontSize}px`; v.style.lineHeight = `${g.rowHeight}px`;
    section.append(v);
    return v;
  };

  let y = g.top;
  form.rows.forEach((row) => {
    labelAt(row.label, y);
    const x0 = g.padding + g.labelWidth;
    const minus = small(`${p}-form-${row.id}-prev`, row.kind === 'cycle' ? '◀' : '−', x0, y, g.stepWidth, g.rowHeight, `${row.label} zurück`);
    const value = valueAt(`${p}-form-${row.id}-value`, x0 + g.stepWidth + g.gap, y, g.valueWidth);
    const plus = small(`${p}-form-${row.id}-next`, row.kind === 'cycle' ? '▶' : '+', x0 + g.stepWidth + g.gap * 2 + g.valueWidth, y, g.stepWidth, g.rowHeight, `${row.label} weiter`);
    const move = (delta) => {
      if (row.kind === 'cycle') {
        const at = row.values.indexOf(state[row.key]);
        state[row.key] = row.values[(at + delta + row.values.length) % row.values.length];
      } else {
        state[row.key] = clamp(Number(state[row.key]) + delta * row.step, row.min, row.max);
      }
      state.pending = false; render();
    };
    minus.addEventListener('click', () => move(-1));
    plus.addEventListener('click', () => move(1));
    refs[row.id] = { value, row };
    y += g.rowHeight + g.rowGap;
  });

  const send = el('button', 'fx-key fx-key--accent', form.send.label);
  send.type = 'button'; send.dataset.control = `${p}-form-send`;
  place(send, g.padding, y, g.sendWidth, g.rowHeight + g.sendExtra); send.style.fontSize = `${g.fontSize}px`;
  const hint = el('span', 'fx-form__hint', '');
  place(hint, g.padding + g.sendWidth + g.gap, y, L.width - g.padding * 2 - g.sendWidth - g.gap, g.rowHeight + g.sendExtra);
  hint.style.fontSize = `${g.fontSize - 1}px`;
  section.append(send, hint);
  send.addEventListener('click', () => { state.pending = true; render(); say(form.send.toast); });
  y += g.rowHeight + g.sendExtra + g.sectionGap;

  labelAt(form.colours.label, y);
  const swatchBox = el('div', 'fx-swatches');
  place(swatchBox, g.padding + g.labelWidth, y, L.width - g.padding * 2 - g.labelWidth, g.rowHeight + g.sendExtra);
  const swatches = form.colours.swatches.map((sw) => {
    const b = el('button', 'fx-swatch');
    b.type = 'button'; b.dataset.control = `${p}-colour-${sw.id}`; b.setAttribute('aria-label', sw.label); b.title = sw.label;
    b.style.background = sw.color; b.style.width = `${g.swatchSize}px`; b.style.height = `${g.swatchSize}px`;
    b.addEventListener('click', () => { state[form.colours.key] = sw.id; render(); });
    swatchBox.append(b);
    return { b, sw };
  });
  section.append(swatchBox);
  y += g.rowHeight + g.sendExtra + g.sectionGap;

  labelAt(form.level.label, y);
  const lx = g.padding + g.labelWidth;
  const lminus = small(`${p}-level-minus`, '−', lx, y, g.stepWidth, g.rowHeight, 'Helligkeit senken');
  const lvalue = valueAt(`${p}-level-value`, lx + g.stepWidth + g.gap, y, g.valueWidth);
  const lplus = small(`${p}-level-plus`, '+', lx + g.stepWidth + g.gap * 2 + g.valueWidth, y, g.stepWidth, g.rowHeight, 'Helligkeit erhöhen');
  const stepLevel = (d) => { state[form.level.key] = clamp(Number(state[form.level.key]) + d * form.level.step, form.level.min, form.level.max); render(); };
  lminus.addEventListener('click', () => stepLevel(-1));
  lplus.addEventListener('click', () => stepLevel(1));
  section.append(toast);
  content.append(section);

  // Taste an der Leuchte (Gesamtansicht): „Leuchte antippen“ übernimmt die gesendete Konfiguration.
  const lampButton = content.querySelector(`[data-control="${p}-button"]`);
  lampButton?.addEventListener('click', () => {
    if (state.pending) {
      lamp = { ...state }; state.pending = false; render(); say(form.send.done);
    } else {
      say(form.button.idle);
    }
  });

  function render() {
    Object.values(refs).forEach(({ value, row }) => { value.textContent = row.kind === 'stepper' ? String(state[row.key]).padStart(DMX.addressDigits, '0') : String(state[row.key]); });
    swatches.forEach(({ b, sw }) => b.classList.toggle('is-on', state[form.colours.key] === sw.id));
    lvalue.textContent = `${state[form.level.key]} ${form.level.unit}`;
    hint.textContent = state.pending ? form.send.pendingHint : form.send.idleHint;
    send.classList.toggle('is-pending', state.pending);
    overview.setLed(state.pending ? form.pendingLed : model.ledOn);
    lampButton?.classList.toggle('is-flicker', state.pending);
    overview.setGlow(model.glow(state));
    info.update(lamp);
  }

  const screenWindows = {
    show(id, params = {}) {
      if (!id) return;
      const next = { ...model.defaults };
      Object.keys(model.defaults).forEach((key) => {
        if (key in params) next[key] = typeof model.defaults[key] === 'number' ? Number(params[key]) : params[key];
      });
      Object.assign(state, next, { pending: params.pending === true || params.pending === 'true' });
      lamp = params.done === true || params.done === 'true' ? { ...next } : { ...model.defaults };
      render();
    },
    hide() {}
  };
  render();
  return { screenWindows };
}
