/**
 * faderBank.js – FADER BANK section (Handbuch S. 14): Bank-Select-Tasten,
 * A/B-LEDs und Custom-Bank-Beschriftung B1–B4.
 */
import { FADER_BANK, KEY } from '../config.js';
import { el, place, placeCentered } from '../dom.js';
import { createKey } from '../components/button.js';
import { createSectionLabel } from '../components/sectionLabel.js';

/** Breite der Zweitbeschriftung unter den Tasten. */
const CUSTOM_LABEL_WIDTH = 30;
const CUSTOM_LABEL_HEIGHT = 6;
/** Abstand Buchstabe A/B rechts neben der LED. */
const BANK_LETTER_OFFSET_X = 7;
const BANK_LETTER_SIZE = 6;

export function createFaderBank() {
  const root = el('div', 'ql1-fader-bank');
  root.dataset.control = 'fader-bank';
  place(root, FADER_BANK.x, FADER_BANK.y, FADER_BANK.width, FADER_BANK.height);
  root.append(createSectionLabel({ x: 0, y: 0, width: FADER_BANK.width, text: FADER_BANK.label, align: 'center' }));

  const keys = FADER_BANK.keyLabels.map((label, index) => {
    const cx = FADER_BANK.keyCentersX[index];
    const key = createKey({
      cx,
      cy: FADER_BANK.keyCenterY,
      variant: 'sel',
      number: label,
      lit: index === FADER_BANK.litKey,
      control: `fader-bank-${index + 1}`,
      ariaLabel: `Fader Bank ${label}`,
      onPress: () => keys.forEach((other, otherIndex) => other.setLit(otherIndex === index))
    });
    const custom = el('span', 'ql1-fader-bank__custom', FADER_BANK.customLabels[index]);
    placeCentered(custom, cx, FADER_BANK.keyCenterY + FADER_BANK.customLabelOffsetY, CUSTOM_LABEL_WIDTH, CUSTOM_LABEL_HEIGHT);
    root.append(...key.nodes, custom);
    return key;
  });

  const { bankLeds } = FADER_BANK;
  [['A', bankLeds.yA, true], ['B', bankLeds.yB, false]].forEach(([letter, y, lit]) => {
    const led = el('span', `ql1-bank-led${lit ? ' is-lit' : ''}`);
    led.dataset.control = `fader-bank-led-${letter.toLowerCase()}`;
    placeCentered(led, bankLeds.x, y, bankLeds.diameter, bankLeds.diameter);
    const text = el('span', 'ql1-bank-letter', letter);
    placeCentered(text, bankLeds.x + BANK_LETTER_OFFSET_X, y, BANK_LETTER_SIZE, BANK_LETTER_SIZE);
    text.style.fontSize = `${KEY.numberFontSize}px`;
    root.append(led, text);
  });
  return root;
}
