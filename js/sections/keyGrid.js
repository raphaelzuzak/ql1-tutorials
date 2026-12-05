/**
 * keyGrid.js – Gemeinsamer Aufbau für Tastenfelder mit 2 Spalten,
 * Nummern über den Tasten und Trennlinien zwischen 4er-Gruppen
 * (SENDS ON FADER und USER DEFINED KEYS sehen auf dem Foto gleich aus).
 */
import { SECTION_LABEL } from '../config.js';
import { el, place } from '../dom.js';
import { createKey } from '../components/button.js';
import { createSectionLabel } from '../components/sectionLabel.js';

/** Seitlicher Einzug der Trennlinien innerhalb der Sektion. */
const SEPARATOR_INSET_X = 6;
/** Höhe einer Trennlinie. */
const SEPARATOR_HEIGHT = 1;

/**
 * @param {Object} section   Konfiguration (SENDS_ON_FADER oder USER_DEFINED_KEYS)
 * @param {Object} options
 * @param {string} options.controlPrefix
 * @param {'sel'|'user'} options.variant
 */
export function createKeyGrid(section, { controlPrefix, variant }) {
  const root = el('div', 'ql1-key-grid');
  root.dataset.control = controlPrefix;
  place(root, section.x, section.y, section.width, section.height);

  root.append(createSectionLabel({
    x: 0, y: 0, width: section.width, text: section.label,
    bracketHeight: section.height - SECTION_LABEL.height
  }));

  const columns = section.columnCenters.length;
  for (let index = 0; index < section.keyCount; index++) {
    const number = index + 1;
    const key = createKey({
      cx: section.columnCenters[index % columns],
      cy: section.rowCenters[Math.floor(index / columns)],
      variant,
      number: String(number),
      lit: number === section.litKey,
      control: `${controlPrefix}-${number}`,
      ariaLabel: `${section.label} ${number}`,
      onPress: (lit) => key.setLit(lit)
    });
    root.append(...key.nodes);
  }

  section.separators.forEach((y) => {
    const line = el('span', 'ql1-separator');
    place(line, SEPARATOR_INSET_X, y, section.width - SEPARATOR_INSET_X * 2, SEPARATOR_HEIGHT);
    root.append(line);
  });
  return root;
}
