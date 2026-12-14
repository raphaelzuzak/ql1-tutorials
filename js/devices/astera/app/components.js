/**
 * astera/app/components.js – Bausteine der Astera-App-Oberfläche:
 * Knopf, Schieber, Segment-Auswahl, Leuchtpunkte (Effekt-Vorschau).
 *
 * Jedes bedienbare Element trägt eine data-control-ID (Highlights, Erklärfenster).
 * Maße kommen aus config.js über CSS-Variablen (--aa-*), nicht aus diesem Code.
 */
import { el } from '../../../dom.js';
import { BEHAVIOR, EFFECT_ANIMATION, PREVIEW } from './config.js';
import { clamp, displayRgb, fromFraction, rgbCss, toFraction } from './color.js';
import { icon } from './icons.js';

/** Beschriftung/Steuerung setzen. */
export function setControl(node, control, label) {
  if (control) node.dataset.control = control;
  if (label) node.setAttribute('aria-label', label);
  return node;
}

/**
 * Knopf. content = Text oder (mit html:true) Markup.
 * @param {{ control: string, label?: string, text?: string, html?: string, className?: string,
 *           onClick?: (event: MouseEvent) => void, disabled?: boolean, pressed?: boolean }} options
 */
export function createButton({ control, label, text, html, className = '', onClick, disabled = false, pressed }) {
  const button = el('button', `aa-btn ${className}`.trim());
  button.type = 'button';
  setControl(button, control, label ?? text);
  if (html !== undefined) button.innerHTML = html;
  else if (text !== undefined) button.textContent = text;
  if (disabled) button.disabled = true;
  if (pressed !== undefined) button.setAttribute('aria-pressed', String(pressed));
  if (onClick) button.addEventListener('click', onClick);
  return button;
}

/** Symbolknopf (Kopfzeile). */
export function createIconButton({ control, label, iconName, className = '', onClick, active = false }) {
  return createButton({ control, label, html: icon(iconName), className: `aa-iconbtn ${active ? 'is-active' : ''} ${className}`.trim(), onClick });
}

/**
 * Auswahl aus wenigen Werten als Chips (Segment). Die Chips sind einzeln bedienbar.
 * @param {{ control: string, label: string, options: Array<{ id: string, label: string, control?: string }>,
 *           value: string, onChange: (id: string) => void, className?: string }} options
 */
export function createChips({ control, label, options, value, onChange, className = '' }) {
  const group = el('div', `aa-chips ${className}`.trim());
  group.setAttribute('role', 'group');
  setControl(group, control, label);
  options.forEach((option) => {
    group.append(createButton({
      control: option.control ?? `${control}-${option.id}`,
      label: option.label,
      text: option.label,
      className: `aa-chip ${option.id === value ? 'is-active' : ''}`,
      pressed: option.id === value,
      onClick: () => onChange(option.id)
    }));
  });
  return group;
}

/**
 * Schieber mit Beschriftung und Wert. Ziehen per Zeiger, Pfeiltasten, Doppelklick
 * öffnet die Zahleneingabe („Double tab and be 100 % accurate“, Handbuch).
 * onInput(value) beim Ziehen (nur die eigene Anzeige wird aktualisiert),
 * onCommit(value) beim Loslassen, per Tastatur und nach der Eingabe.
 * @param {{ control: string, label: string, range: { min: number, max: number, step: number, unit?: string },
 *           value: number, onInput?: (v: number) => void, onCommit?: (v: number) => void,
 *           track?: string, thumbColor?: string, format?: (v: number) => string, disabled?: boolean }} options
 */
export function createSlider({ control, label, range, value, onInput, onCommit, track, format, disabled = false }) {
  const row = el('div', 'aa-slider');
  setControl(row, control);
  const caption = el('span', 'aa-slider__label', label);
  const area = el('div', 'aa-slider__area');
  area.tabIndex = disabled ? -1 : 0;
  area.setAttribute('role', 'slider');
  area.setAttribute('aria-label', label);
  area.setAttribute('aria-valuemin', String(range.min));
  area.setAttribute('aria-valuemax', String(range.max));
  const bar = el('div', 'aa-slider__track');
  if (track) bar.style.background = track;
  const thumb = el('div', 'aa-slider__thumb');
  area.append(bar, thumb);
  const readout = el('button', 'aa-slider__value');
  readout.type = 'button';
  readout.tabIndex = -1;
  row.append(caption, area, readout);

  let current = value;
  const show = () => {
    thumb.style.left = `${toFraction(current, range) * 100}%`;
    readout.textContent = format ? format(current) : `${current}${range.unit ?? ''}`;
    area.setAttribute('aria-valuenow', String(current));
  };
  show();
  if (disabled) { row.classList.add('is-disabled'); return row; }

  const valueAt = (clientX) => {
    const rect = area.getBoundingClientRect();
    return fromFraction((clientX - rect.left) / rect.width, range);
  };
  const move = (next, commit) => {
    if (next === current && !commit) return;
    current = next;
    show();
    onInput?.(current);
  };
  area.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    area.setPointerCapture(event.pointerId);
    area.focus({ preventScroll: true });
    move(valueAt(event.clientX));
    const drag = (e) => move(valueAt(e.clientX));
    const end = () => {
      area.removeEventListener('pointermove', drag);
      area.removeEventListener('pointerup', end);
      area.removeEventListener('pointercancel', end);
      // Übernehmen erst nach dem click-Ereignis: sonst wird der Schieber vorher neu gezeichnet
      // und ein Tippen darauf erreicht das Tutorial/Erklärfenster nicht.
      setTimeout(() => onCommit?.(current), 0);
    };
    area.addEventListener('pointermove', drag);
    area.addEventListener('pointerup', end);
    area.addEventListener('pointercancel', end);
  });
  area.addEventListener('keydown', (event) => {
    const step = Math.max(range.step, (range.max - range.min) * BEHAVIOR.keyStepFraction);
    const delta = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    current = clamp(fromFraction(toFraction(current + delta, range), range), range.min, range.max);
    show();
    onInput?.(current);
    onCommit?.(current);
  });

  // Zahleneingabe per Doppelklick.
  row.addEventListener('dblclick', () => {
    const input = el('input', 'aa-slider__input');
    input.type = 'number';
    input.min = String(range.min);
    input.max = String(range.max);
    input.step = String(range.step);
    input.value = String(current);
    input.setAttribute('aria-label', `${label} (exact value)`);
    readout.replaceWith(input);
    input.focus();
    input.select();
    let done = false;
    const finish = (accept) => {
      if (done) return;
      done = true;
      if (accept && input.value !== '') {
        current = clamp(Number(input.value), range.min, range.max);
        onInput?.(current);
        onCommit?.(current);
      }
      if (input.isConnected) { input.replaceWith(readout); show(); }
    };
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') finish(true);
      if (event.key === 'Escape') finish(false);
    });
    input.addEventListener('blur', () => finish(true));
  });
  return row;
}

/**
 * Leuchtpunkte, die ein Programm als Vorschau abspielen (CSS-Animationen).
 * @param {{ kind: string, colours: Array<Object>, speed: number, brightness?: number, strobe?: string }} program
 * @param {number} count
 * @param {number} [level]  zusätzlicher Faktor 0…100 (Target-/Master-Helligkeit)
 */
export function createDots(program, count = PREVIEW.maxDots, level = 100) {
  const row = el('div', `aa-dots aa-fx aa-fx--${program?.kind ?? 'off'}`);
  if (!program) {
    for (let i = 0; i < count; i++) row.append(el('span', 'aa-dot'));
    return row;
  }
  const bri = (program.brightness ?? 100) * (level / 100);
  const cols = program.colours.length ? program.colours : [{ hue: 0, sat: 100, cct: 6500, green: 0, int: 100 }];
  const css = (index) => rgbCss(displayRgb(cols[index % cols.length], (cols[index % cols.length].int ?? 100) * (bri / 100)));
  const period = Math.max(EFFECT_ANIMATION.minPeriodS, program.speed);
  row.style.setProperty('--aa-c1', css(0));
  row.style.setProperty('--aa-c2', css(1));
  row.style.setProperty('--aa-c3', css(2));
  row.style.setProperty('--aa-period', `${period}s`);
  row.style.setProperty('--aa-bri', String(Math.max(bri / 100, 0.05)));
  for (let i = 0; i < count; i++) {
    const dot = el('span', 'aa-dot');
    dot.style.setProperty('--aa-delay', `${((i / count) * period).toFixed(3)}s`);
    dot.style.setProperty('--aa-chase-delay', `${(i * period * EFFECT_ANIMATION.chaseDelayFraction).toFixed(3)}s`);
    dot.style.setProperty('--aa-rand', `${(((i * 7) % count) / count * period * EFFECT_ANIMATION.fireFlickerFraction).toFixed(3)}s`);
    row.append(dot);
  }
  return row;
}
