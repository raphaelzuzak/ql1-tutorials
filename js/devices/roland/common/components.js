/**
 * roland/common/components.js – Bausteine der Roland-Videomischer, die es in
 * js/devices/av/components.js nicht gibt: Drehregler (Poti/Endlos-Encoder) und
 * vertikaler Fader (Audiofader, Video-/A/B-Fader). Tasten, LEDs, Flächen und
 * Beschriftungen kommen aus den AV-Bausteinen.
 *
 * Geometrie (Designpixel) kommt immer vom Aufrufer, der sie aus der config.js
 * des Geräts liest. Jedes bedienbare Element trägt eine data-control-ID für das
 * Tutorial-System (Highlight + Klick-Weiterschaltung) und die Erklärfenster.
 */
import { el, place, placeCentered, onDrag, clamp } from '../../../dom.js';
import { ensureAvStylesheet } from '../../av/components.js';
import { ROLAND_STYLESHEET, KNOB, FADER } from './config.js';

/** Lädt css/av-devices.css und css/roland-devices.css einmalig. */
export function ensureRolandStylesheet() {
  ensureAvStylesheet();
  if (document.querySelector(`link[href="${ROLAND_STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = ROLAND_STYLESHEET;
  document.head.append(link);
}

/** Verhältnis Bildschirm- zu Designpixeln eines Elements (Skalierung + Zoom). */
const screenScale = (node) => node.getBoundingClientRect().width / node.offsetWidth || 1;

/**
 * Drehregler. Ziehen (hoch/rechts = mehr) dreht, Antippen = Drücken (onPress).
 * endless: Endlos-Encoder (VALUE), meldet Rastschritte über onStep(±1).
 * @param {{ cx: number, cy: number, size: number, control: string, ariaLabel: string,
 *           value?: number, endless?: boolean, className?: string,
 *           onChange?: (value: number) => void, onStep?: (delta: number) => void,
 *           onPress?: (event: Event) => void }} options
 */
export function createKnob({ cx, cy, size, control, ariaLabel, value = 0.5, endless = false, className = '', onChange, onStep, onPress }) {
  const knob = el('div', `rl-knob ${className}`.trim());
  placeCentered(knob, cx, cy, size, size);
  knob.dataset.control = control;
  knob.tabIndex = 0;
  knob.setAttribute('role', endless ? 'button' : 'slider');
  knob.setAttribute('aria-label', ariaLabel);
  if (!endless) {
    knob.setAttribute('aria-valuemin', '0');
    knob.setAttribute('aria-valuemax', '100');
  }
  knob.append(el('span', 'rl-knob__pointer'));

  let current = value;
  let steps = 0;
  const angleRange = KNOB.maxAngleDeg - KNOB.minAngleDeg;
  function draw() {
    const angle = endless ? steps * KNOB.degPerStep : KNOB.minAngleDeg + current * angleRange;
    knob.style.setProperty('--rl-knob-angle', `${angle}deg`);
    if (!endless) knob.setAttribute('aria-valuenow', String(Math.round(current * 100)));
  }
  function set(next, notify = true) {
    current = clamp(next, 0, 1);
    draw();
    if (notify) onChange?.(current);
  }
  function step(delta) {
    steps += delta;
    draw();
    onStep?.(delta);
  }

  let startValue = current;
  let emittedSteps = 0;
  let moved = false;
  onDrag(knob, {
    onStart: () => { startValue = current; emittedSteps = 0; moved = false; },
    onMove: (event, start) => {
      const scale = screenScale(knob);
      const dx = (event.clientX - start.clientX) / scale;
      const dy = (start.clientY - event.clientY) / scale;
      const distance = Math.abs(dy) > Math.abs(dx) ? dy : dx;
      if (Math.abs(distance) >= KNOB.dragThresholdPx) moved = true;
      if (!moved) return;
      if (endless) {
        const total = Math.trunc(distance / KNOB.stepPx);
        while (emittedSteps !== total) {
          const delta = Math.sign(total - emittedSteps);
          emittedSteps += delta;
          step(delta);
        }
      } else {
        set(startValue + distance * KNOB.valuePerPixel);
      }
    }
  });
  knob.addEventListener('click', (event) => {
    if (moved) { moved = false; return; }
    onPress?.(event);
  });
  knob.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onPress?.(event); return; }
    const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (!delta) return;
    event.preventDefault();
    if (endless) step(delta); else set(current + delta * KNOB.keyboardStep);
  });
  draw();
  return { element: knob, set, get: () => current };
}

/**
 * Vertikaler Fader, Wert 0 (unten) … 1 (oben). Ziehen verschiebt die Kappe,
 * Antippen ohne Ziehen ruft onPress (z. B. Video-Fader: automatischer Übergang).
 * @param {{ x: number, y: number, width: number, height: number, capWidth: number,
 *           capHeight: number, value?: number, control: string, ariaLabel: string,
 *           className?: string, onChange?: (value: number) => void,
 *           onRelease?: (value: number) => void, onPress?: (event: Event) => void }} options
 */
export function createFader({ x, y, width, height, capWidth, capHeight, value = 0, control, ariaLabel, className = '', onChange, onRelease, onPress }) {
  const fader = el('div', `rl-fader ${className}`.trim());
  place(fader, x, y, width, height);
  fader.dataset.control = control;
  fader.tabIndex = 0;
  fader.setAttribute('role', 'slider');
  fader.setAttribute('aria-label', ariaLabel);
  fader.setAttribute('aria-orientation', 'vertical');
  fader.setAttribute('aria-valuemin', '0');
  fader.setAttribute('aria-valuemax', '100');
  fader.append(el('span', 'rl-fader__slot'));
  const cap = el('span', 'rl-fader__cap');
  cap.style.width = `${capWidth}px`;
  cap.style.height = `${capHeight}px`;
  cap.style.left = `${(width - capWidth) / 2}px`;
  fader.append(cap);
  const travel = height - capHeight;

  let current = value;
  function draw() {
    cap.style.top = `${(1 - current) * travel}px`;
    fader.setAttribute('aria-valuenow', String(Math.round(current * 100)));
  }
  function set(next, notify = true) {
    current = clamp(next, 0, 1);
    draw();
    if (notify) onChange?.(current);
  }

  let startValue = current;
  let moved = false;
  onDrag(fader, {
    onStart: () => { startValue = current; moved = false; },
    onMove: (event, start) => {
      const distance = (start.clientY - event.clientY) / screenScale(fader);
      if (Math.abs(distance) >= FADER.dragThresholdPx) moved = true;
      if (moved) set(startValue + distance / travel);
    },
    onEnd: () => { if (moved) onRelease?.(current); }
  });
  fader.addEventListener('click', (event) => {
    if (moved) { moved = false; return; }
    onPress?.(event);
  });
  fader.addEventListener('keydown', (event) => {
    const delta = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[event.key];
    if (!delta) return;
    event.preventDefault();
    set(current + delta * FADER.keyboardStep);
    onRelease?.(current);
  });
  draw();
  return { element: fader, set, get: () => current };
}
