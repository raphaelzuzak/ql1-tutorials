/**
 * meter.js – Kanal-Meter aus 6 LEDs mit Beschriftung rechts
 * (Handbuch: Meter LEDs, Nr. 3). Unbeleuchtete LEDs bleiben schwach farbig.
 */
import { METER_LEDS, STRIP_LAYOUT } from '../config.js';
import { el, place } from '../dom.js';

/** Abstand LED → Beschriftung. */
const LABEL_GAP = 2;

/**
 * @param {Object} options
 * @param {number} options.x   linke Kante der LEDs (relativ zum Strip)
 * @param {number} options.width  verfügbare Breite (für die Beschriftung)
 * @param {string} options.control
 */
export function createMeter({ x, width, control }) {
  const root = el('div', 'ql1-meter');
  root.dataset.control = control;
  place(root, x, STRIP_LAYOUT.meterTopY, width, METER_LEDS.length * STRIP_LAYOUT.ledPitch);

  const leds = METER_LEDS.map((led, index) => {
    const y = index * STRIP_LAYOUT.ledPitch;
    const light = el('span', 'ql1-meter__led');
    place(light, 0, y, STRIP_LAYOUT.ledWidth, STRIP_LAYOUT.ledHeight);
    light.style.setProperty('--led-color', led.color);
    const label = el('span', 'ql1-meter__label', led.label);
    place(label, STRIP_LAYOUT.ledWidth + LABEL_GAP, y, width - STRIP_LAYOUT.ledWidth - LABEL_GAP, STRIP_LAYOUT.ledHeight);
    label.style.fontSize = `${STRIP_LAYOUT.ledLabelFontSize}px`;
    label.style.lineHeight = `${STRIP_LAYOUT.ledHeight}px`;
    root.append(light, label);
    return { light, threshold: led.thresholdDb };
  });

  /** Zeigt einen Pegel in dBFS an (alle LEDs mit Schwelle ≤ Pegel leuchten). */
  const setLevel = (levelDb) => {
    leds.forEach(({ light, threshold }) => light.classList.toggle('is-lit', levelDb >= threshold));
  };
  return { element: root, setLevel };
}
