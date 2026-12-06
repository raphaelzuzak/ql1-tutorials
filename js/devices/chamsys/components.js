/**
 * chamsys/components.js – Bausteine der Chamsys-Pulte: Taste, Fader,
 * Encoder, LED, Beschriftung und Bereichsrahmen.
 *
 * Alle Bausteine bekommen ihre Geometrie (in Designpixeln des Pults) vom
 * Aufrufer, der sie aus der config.js des Pults liest. Jedes bedienbare
 * Element trägt eine data-control-ID für das Tutorial-System.
 */
import { el, place, placeCentered, onDrag, clamp } from '../../dom.js';
import { FADER_BEHAVIOR, ENCODER_BEHAVIOR, KEY_FLASH_MS } from './config.js';

/**
 * Beschriftung (absolut positioniert).
 * @param {{ x: number, y: number, width: number, height: number, text: string,
 *           fontSize: number, className?: string, align?: 'left'|'center'|'right' }} options
 */
export function createLabel({ x, y, width, height, text, fontSize, className = '', align = 'center' }) {
  const label = el('span', `cs-label ${className}`.trim(), text);
  place(label, x, y, width, height);
  label.style.fontSize = `${fontSize}px`;
  label.style.lineHeight = `${height}px`;
  label.style.textAlign = align;
  return label;
}

/**
 * Bereichsrahmen mit Beschriftung unten mittig (QuickQ: blaue Linien).
 * @param {{ x: number, y: number, width: number, height: number, label?: string,
 *           labelFontSize?: number, labelHeight?: number, lineWidth: number,
 *           radius: number, control?: string, className?: string }} options
 */
export function createFrame({ x, y, width, height, label, labelFontSize, labelHeight, lineWidth, radius, control, className = '' }) {
  const frame = el('div', `cs-frame ${className}`.trim());
  place(frame, x, y, width, height);
  frame.style.borderWidth = `${lineWidth}px`;
  frame.style.borderRadius = `${radius}px`;
  if (control) frame.dataset.control = control;
  if (label) {
    const text = el('span', 'cs-frame__label', label);
    text.style.fontSize = `${labelFontSize}px`;
    text.style.height = `${labelHeight}px`;
    text.style.lineHeight = `${labelHeight}px`;
    frame.append(text);
  }
  return frame;
}

/**
 * Taste. variant steuert die Optik (css/devices.css: .cs-key--<variant>).
 * @param {{ x: number, y: number, width: number, height: number, label?: string,
 *           fontSize?: number, control: string, ariaLabel?: string,
 *           variant?: string, radius: number, latch?: boolean }} options
 */
export function createKey({ x, y, width, height, label = '', fontSize, control, ariaLabel, variant = 'default', radius, latch = false }) {
  const key = el('button', `cs-key cs-key--${variant}`);
  key.type = 'button';
  key.dataset.control = control;
  key.setAttribute('aria-label', ariaLabel ?? (label || control));
  place(key, x, y, width, height);
  key.style.borderRadius = `${radius}px`;
  if (label) {
    const text = el('span', 'cs-key__label', label);
    if (fontSize) text.style.fontSize = `${fontSize}px`;
    key.append(text);
  }
  let timer = null;
  key.addEventListener('click', () => {
    if (latch) {
      const lit = !key.classList.contains('is-lit');
      key.classList.toggle('is-lit', lit);
      key.setAttribute('aria-pressed', String(lit));
      return;
    }
    key.classList.add('is-flash');
    clearTimeout(timer);
    timer = setTimeout(() => key.classList.remove('is-flash'), KEY_FLASH_MS);
  });
  return key;
}

/**
 * LED (rund oder rechteckig) zur Statusanzeige.
 * @param {{ cx: number, cy: number, width: number, height: number, color: string, radius: number, lit?: boolean }} options
 */
export function createLed({ cx, cy, width, height, color, radius, lit = true }) {
  const led = el('span', 'cs-led');
  placeCentered(led, cx, cy, width, height);
  led.style.borderRadius = `${radius}px`;
  led.style.setProperty('--cs-led-color', color);
  led.classList.toggle('is-lit', lit);
  return led;
}

/**
 * Vertikaler Fader mit Schlitz und Kappe. Wert 0..1 (unten = 0).
 * @param {{ x: number, y: number, width: number, height: number, slotWidth: number,
 *           capWidth: number, capHeight: number, value?: number, control: string,
 *           ariaLabel: string, trackColor?: string, variant?: string, onChange?: (value: number) => void }} options
 */
export function createFader({ x, y, width, height, slotWidth, capWidth, capHeight, value = 0, control, ariaLabel, trackColor, variant = 'default', onChange }) {
  const fader = el('div', `cs-fader cs-fader--${variant}`);
  place(fader, x, y, width, height);
  fader.dataset.control = control;
  fader.tabIndex = 0;
  fader.setAttribute('role', 'slider');
  fader.setAttribute('aria-label', ariaLabel);
  fader.setAttribute('aria-orientation', 'vertical');
  fader.setAttribute('aria-valuemin', '0');
  fader.setAttribute('aria-valuemax', String(FADER_BEHAVIOR.percentFactor));

  const slot = el('span', 'cs-fader__slot');
  placeCentered(slot, width / 2, height / 2, slotWidth, height - capHeight);
  if (trackColor) {
    slot.style.setProperty('--cs-track-color', trackColor);
    slot.classList.add('is-lit');
  }
  const cap = el('span', 'cs-fader__cap');
  cap.style.width = `${capWidth}px`;
  cap.style.height = `${capHeight}px`;
  cap.style.left = `${(width - capWidth) / 2}px`;
  fader.append(slot, cap);

  const travel = height - capHeight;
  let current = value;
  const set = (next) => {
    current = clamp(next, 0, 1);
    cap.style.top = `${(1 - current) * travel}px`;
    fader.setAttribute('aria-valuenow', String(Math.round(current * FADER_BEHAVIOR.percentFactor)));
    onChange?.(current);
  };
  set(value);

  let startValue = 0;
  onDrag(fader, {
    onStart: () => { startValue = current; },
    onMove: (event, start) => {
      // Bildschirm-Pixel → Designpixel: Fader-Höhe auf dem Bildschirm / Designhöhe.
      const screenHeight = fader.getBoundingClientRect().height;
      const scale = screenHeight / height;
      set(startValue - (event.clientY - start.clientY) / scale / travel);
    }
  });
  fader.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? FADER_BEHAVIOR.keyboardPageStep : FADER_BEHAVIOR.keyboardStep;
    const moves = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: FADER_BEHAVIOR.keyboardPageStep, PageDown: -FADER_BEHAVIOR.keyboardPageStep, Home: -1, End: 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    set(current + moves[event.key]);
  });
  // Klick (ohne Ziehen) zählt für das Tutorial als "Fader bedient".
  return { element: fader, set, get: () => current };
}

/**
 * Drehgeber (Encoder). Ziehen nach oben = im Uhrzeigersinn.
 * @param {{ cx: number, cy: number, size: number, control: string, ariaLabel: string,
 *           variant?: string, ringColor?: string }} options
 */
export function createEncoder({ cx, cy, size, control, ariaLabel, variant = 'default', ringColor }) {
  const encoder = el('div', `cs-encoder cs-encoder--${variant}`);
  placeCentered(encoder, cx, cy, size, size);
  encoder.dataset.control = control;
  encoder.tabIndex = 0;
  encoder.setAttribute('role', 'slider');
  encoder.setAttribute('aria-label', ariaLabel);
  encoder.setAttribute('aria-valuemin', '0');
  encoder.setAttribute('aria-valuemax', String(ENCODER_BEHAVIOR.fullTurnDegrees));
  if (ringColor) encoder.style.setProperty('--cs-ring-color', ringColor);
  const knob = el('span', 'cs-encoder__knob');
  const mark = el('span', 'cs-encoder__mark');
  knob.append(mark);
  encoder.append(knob);

  let angle = 0;
  const set = (next) => {
    angle = ((next % ENCODER_BEHAVIOR.fullTurnDegrees) + ENCODER_BEHAVIOR.fullTurnDegrees) % ENCODER_BEHAVIOR.fullTurnDegrees;
    knob.style.transform = `rotate(${angle}deg)`;
    encoder.setAttribute('aria-valuenow', String(Math.round(angle)));
  };
  set(0);
  let startAngle = 0;
  onDrag(encoder, {
    onStart: () => { startAngle = angle; },
    onMove: (event, start) => {
      const scale = encoder.getBoundingClientRect().height / size;
      set(startAngle - ((event.clientY - start.clientY) / scale) * ENCODER_BEHAVIOR.degreesPerPixel);
    }
  });
  encoder.addEventListener('keydown', (event) => {
    const moves = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    set(angle + moves[event.key] * ENCODER_BEHAVIOR.keyboardDegrees);
  });
  return encoder;
}
