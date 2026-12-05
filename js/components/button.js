/**
 * button.js – Rechteckige QL1-Taste mit LED-Beleuchtung.
 *
 * Varianten (Farbe beim Leuchten, laut Produktfoto):
 *  - 'sel'   grün   (SEL-Tasten, Sends on Fader, EQ-Band, Fader Bank)
 *  - 'cue'   orange (CUE-Tasten)
 *  - 'on'    orange (ON-Tasten)
 *  - 'user'  orange (User Defined Keys, im Foto Taste 4)
 * Tasten ohne Text zeigen eine kleine LED-Fläche in der Mitte.
 */
import { KEY } from '../config.js';
import { el, placeCentered } from '../dom.js';

/**
 * @param {Object} options
 * @param {number} options.cx            Mittelpunkt x (Koordinaten des Elternelements)
 * @param {number} options.cy            Mittelpunkt y
 * @param {'sel'|'cue'|'on'|'user'} [options.variant]
 * @param {string} [options.label]       Tastentext (z. B. "SEL")
 * @param {string} [options.number]      Nummer über der Taste
 * @param {boolean} [options.small]      kleine Ausführung (CUE)
 * @param {boolean} [options.lit]
 * @param {string} options.control       ID für Tutorials (data-control)
 * @param {string} [options.ariaLabel]
 * @param {(lit: boolean) => void} [options.onPress]
 */
export function createKey({
  cx, cy, variant = 'sel', label, number, small = false, lit = false, control, ariaLabel, onPress
}) {
  const width = small ? KEY.smallWidth : KEY.width;
  const height = small ? KEY.smallHeight : KEY.height;

  const key = el('button', `ql1-key ql1-key--${variant}`);
  key.type = 'button';
  key.dataset.control = control;
  key.setAttribute('aria-label', ariaLabel ?? label ?? control);
  placeCentered(key, cx, cy, width, height);
  key.style.borderRadius = `${KEY.cornerRadius}px`;
  key.style.borderWidth = `${KEY.borderWidth}px`;

  if (label) {
    const text = el('span', 'ql1-key__label', label);
    text.style.fontSize = `${small ? KEY.smallFontSize : KEY.fontSize}px`;
    key.append(text);
  } else {
    const led = el('span', 'ql1-key__led');
    led.style.width = `${KEY.ledWidth}px`;
    led.style.height = `${KEY.ledHeight}px`;
    key.append(led);
  }

  const nodes = [key];
  if (number !== undefined) {
    const numberLabel = el('span', 'ql1-key-number', number);
    numberLabel.style.fontSize = `${KEY.numberFontSize}px`;
    placeCentered(numberLabel, cx, cy - KEY.numberOffsetY, width, KEY.numberFontSize);
    nodes.push(numberLabel);
  }

  const setLit = (value) => {
    key.classList.toggle('is-lit', value);
    key.setAttribute('aria-pressed', String(value));
  };
  setLit(lit);

  key.addEventListener('click', () => onPress?.(!key.classList.contains('is-lit')));

  return { nodes, element: key, setLit };
}
