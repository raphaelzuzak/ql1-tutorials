/**
 * av/components.js – Bausteine der AV-Geräte: Beschriftung, Taste, LED,
 * Fläche, Drehring und Schieber.
 *
 * Geometrie (Designpixel) kommt immer vom Aufrufer, der sie aus der config.js
 * des Geräts liest. Jedes bedienbare Element trägt eine data-control-ID für das
 * Tutorial-System (Highlight + Klick-Weiterschaltung).
 */
import { el, place, placeCentered, onDrag, clamp } from '../../dom.js';
import { AV_STYLESHEET, KEY_FLASH_MS, RING_BEHAVIOR, SLIDER_BEHAVIOR } from './config.js';

/** Lädt css/av-devices.css einmalig (gleiches Muster wie js/devices/index.js). */
export function ensureAvStylesheet() {
  if (document.querySelector(`link[href="${AV_STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = AV_STYLESHEET;
  document.head.append(link);
}

/**
 * Beschriftung (absolut positioniert, nicht bedienbar).
 * @param {{ x: number, y: number, width: number, height: number, text: string,
 *           fontSize: number, className?: string, align?: 'left'|'center'|'right' }} options
 */
export function createLabel({ x, y, width, height, text, fontSize, className = '', align = 'center' }) {
  const label = el('span', `av-label ${className}`.trim(), text);
  place(label, x, y, width, height);
  label.style.fontSize = `${fontSize}px`;
  label.style.lineHeight = `${height}px`;
  label.style.textAlign = align;
  return label;
}

/**
 * Fläche (Gehäuse, Bildschirm, Rahmen). Optional mit data-control, damit sie
 * als Tutorial-Ziel dienen kann.
 * @param {{ x: number, y: number, width: number, height: number, radius?: number,
 *           className?: string, control?: string, ariaLabel?: string }} options
 */
export function createPanel({ x, y, width, height, radius = 0, className = '', control, ariaLabel }) {
  const panel = el('div', `av-panel ${className}`.trim());
  place(panel, x, y, width, height);
  if (radius) panel.style.borderRadius = `${radius}px`;
  if (control) panel.dataset.control = control;
  if (ariaLabel) panel.setAttribute('aria-label', ariaLabel);
  return panel;
}

/**
 * Anschluss (Buchse mit Beschriftung), z. B. „HDMI OUT“. Nicht bedienbar, aber
 * Tutorial-Ziel und Erklärfenster über data-control (Verbindungs-Tutorials).
 * @param {{ x: number, y: number, width: number, height: number, label: string, fontSize: number,
 *           radius?: number, control: string, ariaLabel: string }} options
 */
export function createPort({ x, y, width, height, label, fontSize, radius = 0, control, ariaLabel }) {
  const port = createPanel({ x, y, width, height, radius, className: 'av-port', control, ariaLabel });
  port.append(el('span', 'av-port__label', label));
  port.querySelector('.av-port__label').style.fontSize = `${fontSize}px`;
  return port;
}

/**
 * Taste. variant steuert die Optik (css/av-devices.css: .av-btn--<variant>).
 * @param {{ x: number, y: number, width: number, height: number, label?: string,
 *           fontSize?: number, control: string, ariaLabel?: string, variant?: string,
 *           radius: number, onPress?: (event: MouseEvent) => void }} options
 */
export function createButton({ x, y, width, height, label = '', fontSize, control, ariaLabel, variant = 'default', radius, onPress }) {
  const button = el('button', `av-btn av-btn--${variant}`);
  button.type = 'button';
  button.dataset.control = control;
  button.setAttribute('aria-label', ariaLabel ?? (label || control));
  place(button, x, y, width, height);
  button.style.borderRadius = `${radius}px`;
  if (label) {
    const text = el('span', 'av-btn__label', label);
    if (fontSize) text.style.fontSize = `${fontSize}px`;
    button.append(text);
  }
  let timer = null;
  button.addEventListener('click', (event) => {
    button.classList.add('is-flash');
    clearTimeout(timer);
    timer = setTimeout(() => button.classList.remove('is-flash'), KEY_FLASH_MS);
    onPress?.(event);
  });
  return button;
}

/**
 * Status-LED. setState(name) setzt die Klasse is-<name> (z. B. is-green,
 * is-blink-green, is-orange); null = aus.
 * @param {{ cx: number, cy: number, size: number, control?: string, ariaLabel?: string }} options
 */
export function createLed({ cx, cy, size, control, ariaLabel }) {
  const led = el('span', 'av-led');
  placeCentered(led, cx, cy, size, size);
  if (control) led.dataset.control = control;
  if (ariaLabel) led.setAttribute('aria-label', ariaLabel);
  let current = null;
  function setState(name) {
    if (current) led.classList.remove(`is-${current}`);
    current = name;
    if (name) led.classList.add(`is-${name}`);
  }
  return { element: led, setState };
}

/**
 * Drehring (z. B. Fokus- oder Zoomring am Objektiv, Draufsicht als Band mit
 * Riffelung). Ziehen nach links/rechts oder Pfeiltasten ändern den Wert 0..1.
 * @param {{ x: number, y: number, width: number, height: number, radius: number,
 *           value?: number, control: string, ariaLabel: string,
 *           onChange?: (value: number) => void }} options
 */
export function createRing({ x, y, width, height, radius, value = 0.5, control, ariaLabel, onChange }) {
  const ring = el('div', 'av-ring');
  place(ring, x, y, width, height);
  ring.style.borderRadius = `${radius}px`;
  ring.dataset.control = control;
  ring.tabIndex = 0;
  ring.setAttribute('role', 'slider');
  ring.setAttribute('aria-label', ariaLabel);
  ring.setAttribute('aria-valuemin', '0');
  ring.setAttribute('aria-valuemax', '100');
  let current = value;
  function set(next, notify = true) {
    current = clamp(next, 0, 1);
    ring.style.setProperty('--av-ring-shift', `${current * RING_BEHAVIOR.ridgeTravelPx}px`);
    ring.setAttribute('aria-valuenow', String(Math.round(current * 100)));
    if (notify) onChange?.(current);
  }
  let startValue = current;
  onDrag(ring, {
    onStart: () => { startValue = current; },
    onMove: (event, start) => {
      const scale = ring.getBoundingClientRect().width / ring.offsetWidth || 1;
      set(startValue + ((event.clientX - start.clientX) / scale) * RING_BEHAVIOR.valuePerPixel);
    }
  });
  ring.addEventListener('keydown', (event) => {
    const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (!delta) return;
    event.preventDefault();
    set(current + delta * RING_BEHAVIOR.keyboardStep);
  });
  set(current, false);
  return { element: ring, set, get: () => current };
}

/**
 * Horizontaler Schieber mit Wert −1..1 (Mitte = 0).
 * @param {{ x: number, y: number, width: number, height: number, knobWidth: number,
 *           value?: number, control: string, ariaLabel: string,
 *           onChange?: (value: number) => void }} options
 */
export function createSlider({ x, y, width, height, knobWidth, value = 0, control, ariaLabel, onChange }) {
  const slider = el('div', 'av-slider');
  place(slider, x, y, width, height);
  slider.dataset.control = control;
  slider.tabIndex = 0;
  slider.setAttribute('role', 'slider');
  slider.setAttribute('aria-label', ariaLabel);
  slider.setAttribute('aria-valuemin', '-100');
  slider.setAttribute('aria-valuemax', '100');
  const knob = el('span', 'av-slider__knob');
  knob.style.width = `${knobWidth}px`;
  slider.append(knob);
  const travel = width - knobWidth;
  let current = value;
  function set(next, notify = true) {
    current = clamp(next, -1, 1);
    knob.style.left = `${((current + 1) / 2) * travel}px`;
    slider.setAttribute('aria-valuenow', String(Math.round(current * 100)));
    if (notify) onChange?.(current);
  }
  let startValue = current;
  onDrag(slider, {
    onStart: () => { startValue = current; },
    onMove: (event, start) => {
      const scale = slider.getBoundingClientRect().width / slider.offsetWidth || 1;
      set(startValue + (((event.clientX - start.clientX) / scale) / travel) * 2);
    }
  });
  slider.addEventListener('keydown', (event) => {
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!delta) return;
    event.preventDefault();
    set(current + delta * SLIDER_BEHAVIOR.keyboardStep);
  });
  set(current, false);
  return { element: slider, set, get: () => current };
}
