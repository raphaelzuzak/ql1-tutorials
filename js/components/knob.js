/**
 * knob.js – Drehregler als SVG: gerippter schwarzer Körper, farbige Kappe
 * und Zeigerstrich (Foto: Selected Channel section). Bedienung durch
 * vertikales Ziehen (Maus/Touch) oder Pfeiltasten.
 */
import { KNOB } from '../config.js';
import { el, svg, placeCentered, clamp, onDrag } from '../dom.js';

/** Anteil des Radius, bis zu dem der Zeiger reicht. */
const POINTER_OUTER_RATIO = 0.92;
/** Breite des Zeigerstrichs relativ zum Durchmesser. */
const POINTER_WIDTH_RATIO = 0.07;
/** Rippentiefe relativ zum Radius. */
const RIB_DEPTH_RATIO = 0.06;
/** Schrittweite für Pfeiltasten (Anteil des Regelbereichs). */
const KEYBOARD_STEP = 0.02;
/** SVG-Koordinatensystem: Einheitsquadrat mit Mittelpunkt (0,0). */
const VIEWBOX_HALF = 50;

/**
 * @param {Object} options
 * @param {number} options.cx
 * @param {number} options.cy
 * @param {number} options.diameter
 * @param {string} options.cap         CSS-Farbe der Kappe
 * @param {string} options.control
 * @param {string} options.label
 * @param {number} [options.value]     0..1
 * @param {'black'|'silver'} [options.body]
 * @param {(value: number) => void} [options.onChange]
 */
export function createKnob({
  cx, cy, diameter, cap, control, label, value = KNOB.defaultValue, body = 'black', onChange
}) {
  const wrapper = el('div', `ql1-knob ql1-knob--${body}`);
  wrapper.dataset.control = control;
  wrapper.tabIndex = 0;
  wrapper.setAttribute('role', 'slider');
  wrapper.setAttribute('aria-label', label);
  wrapper.setAttribute('aria-valuemin', '0');
  wrapper.setAttribute('aria-valuemax', '100');
  placeCentered(wrapper, cx, cy, diameter, diameter);

  const radius = VIEWBOX_HALF;
  const root = svg('svg', {
    viewBox: `${-radius} ${-radius} ${radius * 2} ${radius * 2}`,
    width: diameter,
    height: diameter
  });

  // Gerippter Außenkörper: Polygon mit abwechselnd äußerem/innerem Radius.
  const points = [];
  const ribSteps = KNOB.ribs * 2;
  for (let step = 0; step < ribSteps; step++) {
    const angle = (step / ribSteps) * Math.PI * 2;
    const r = step % 2 === 0 ? radius : radius * (1 - RIB_DEPTH_RATIO);
    points.push(`${(Math.cos(angle) * r).toFixed(2)},${(Math.sin(angle) * r).toFixed(2)}`);
  }
  root.append(svg('polygon', { points: points.join(' '), class: 'ql1-knob__body' }));
  root.append(svg('circle', { r: radius * (1 - RIB_DEPTH_RATIO * 2), class: 'ql1-knob__face' }));

  const rotor = svg('g', { class: 'ql1-knob__rotor' });
  const capRadius = radius * KNOB.capRatio;
  rotor.append(svg('circle', { r: capRadius, class: 'ql1-knob__cap', style: `fill:${cap}` }));
  rotor.append(svg('circle', { r: capRadius, class: 'ql1-knob__cap-shine' }));
  rotor.append(svg('rect', {
    x: -radius * POINTER_WIDTH_RATIO,
    y: -radius * POINTER_OUTER_RATIO,
    width: radius * POINTER_WIDTH_RATIO * 2,
    height: radius * POINTER_OUTER_RATIO - capRadius,
    class: 'ql1-knob__pointer'
  }));
  root.append(rotor);
  wrapper.append(root);

  let current = value;
  const render = () => {
    const angle = (current - 0.5) * KNOB.sweepDegrees;
    rotor.setAttribute('transform', `rotate(${angle.toFixed(1)})`);
    wrapper.setAttribute('aria-valuenow', String(Math.round(current * 100)));
  };
  const setValue = (next, emit = true) => {
    current = clamp(next, 0, 1);
    render();
    if (emit) onChange?.(current);
  };

  let startValue = current;
  onDrag(wrapper, {
    onStart: () => { startValue = current; },
    onMove: (event, startEvent) => {
      const delta = (startEvent.clientY - event.clientY) / KNOB.dragPixelsFullRange;
      setValue(startValue + delta);
    }
  });
  wrapper.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') setValue(current + KEYBOARD_STEP);
    else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') setValue(current - KEYBOARD_STEP);
    else return;
    event.preventDefault();
  });

  render();
  return { element: wrapper, setValue: (v) => setValue(v, false) };
}
