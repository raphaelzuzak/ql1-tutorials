/**
 * sectionLabel.js – Hellgrauer Beschriftungs-Reiter einer Sektion mit
 * Linie nach rechts und rechter Kante nach unten (Foto: GAIN, HPF,
 * USER DEFINED KEYS usw.).
 */
import { SECTION_LABEL } from '../config.js';
import { el, place } from '../dom.js';

/**
 * @param {Object} options
 * @param {number} options.x      linke Kante (absolut)
 * @param {number} options.y      Oberkante (absolut)
 * @param {number} options.width  Breite inkl. Linie
 * @param {string} options.text
 * @param {number} [options.bracketHeight] Länge der rechten Kante nach unten (0 = keine)
 * @param {'left'|'center'} [options.align]
 */
export function createSectionLabel({ x, y, width, text, bracketHeight = 0, align = 'left' }) {
  const frame = el('div', `ql1-section-label ql1-section-label--${align}`);
  place(frame, x, y, width, SECTION_LABEL.height + bracketHeight);
  frame.style.borderTopWidth = `${SECTION_LABEL.lineWidth}px`;
  frame.style.borderRightWidth = bracketHeight ? `${SECTION_LABEL.lineWidth}px` : '0';

  const tab = el('span', 'ql1-section-label__tab', text);
  tab.style.height = `${SECTION_LABEL.height}px`;
  tab.style.lineHeight = `${SECTION_LABEL.height}px`;
  tab.style.fontSize = `${SECTION_LABEL.fontSize}px`;
  tab.style.padding = `0 ${SECTION_LABEL.paddingX}px`;
  frame.append(tab);
  return frame;
}
