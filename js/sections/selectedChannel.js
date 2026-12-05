/**
 * selectedChannel.js – Selected Channel section (Handbuch S. 13):
 * GAIN, PAN, DYNAMICS 1/2, HPF, EQ Q/FREQUENCY/GAIN, EQ-Bandtasten,
 * TOUCH AND TURN mit LED.
 */
import { SELECTED_CHANNEL, SECTION_LABEL, KNOB } from '../config.js';
import { el, place, placeCentered } from '../dom.js';
import { createKnob } from '../components/knob.js';
import { createKey } from '../components/button.js';
import { createSectionLabel } from '../components/sectionLabel.js';

/** Abstand der Regler-Unterschrift unter dem Reglermittelpunkt. */
const CAPTION_OFFSET_Y = 18;
/** Breite/Höhe des Unterschriftfeldes. */
const CAPTION_WIDTH = 44;
const CAPTION_HEIGHT = 7;
/** Höhe der Bracket-Linien der Gruppen. */
const GROUP_BRACKET_HEIGHT = 34;
/** Seitlicher Einzug der Trennlinie über den EQ-Tasten. */
const SEPARATOR_INSET_X = 4;

/**
 * @param {ReturnType<import('../state.js').createState>} state
 */
export function createSelectedChannel(state) {
  const nodes = [];
  const { groups } = SELECTED_CHANNEL;

  Object.entries(groups).forEach(([id, group]) => {
    const label = createSectionLabel({
      x: group.x, y: group.y, width: group.width, text: group.label,
      bracketHeight: id === 'touchAndTurn' ? 0 : GROUP_BRACKET_HEIGHT - SECTION_LABEL.height
    });
    label.dataset.control = `selected-channel-${id}-label`;
    nodes.push(label);
  });

  SELECTED_CHANNEL.knobs.forEach((knob) => {
    const control = createKnob({
      cx: knob.cx,
      cy: knob.cy,
      diameter: SELECTED_CHANNEL.knobDiameter,
      cap: knob.cap,
      label: knob.label,
      control: `selected-channel-${knob.id}`,
      value: state.get().knobs[knob.id] ?? KNOB.defaultValue,
      onChange: (value) => state.setKnob(knob.id, value)
    });
    nodes.push(control.element);
    if (knob.caption) {
      const caption = el('span', 'ql1-caption', knob.caption);
      placeCentered(caption, knob.cx, knob.cy + CAPTION_OFFSET_Y, CAPTION_WIDTH, CAPTION_HEIGHT);
      nodes.push(caption);
    }
  });

  const separator = el('span', 'ql1-separator');
  place(
    separator,
    groups.equalizer.x + SEPARATOR_INSET_X,
    SELECTED_CHANNEL.eqSeparatorY,
    groups.equalizer.width - SEPARATOR_INSET_X * 2,
    1
  );
  nodes.push(separator);

  // EQ-Bandtasten: genau eine ist aktiv (Auswahl des Bandes).
  const { eqKeys } = SELECTED_CHANNEL;
  const bandKeys = eqKeys.labels.map((label, index) => {
    const key = createKey({
      cx: eqKeys.centers[index],
      cy: eqKeys.centerY,
      variant: 'sel',
      number: label,
      lit: index === eqKeys.litIndex,
      control: `selected-channel-eq-${label.toLowerCase()}`,
      ariaLabel: `EQ ${label}`,
      onPress: () => bandKeys.forEach((other, otherIndex) => other.setLit(otherIndex === index))
    });
    nodes.push(...key.nodes);
    return key;
  });

  const { touchAndTurn } = SELECTED_CHANNEL;
  const touchKnob = createKnob({
    cx: touchAndTurn.cx,
    cy: touchAndTurn.cy,
    diameter: touchAndTurn.diameter,
    cap: 'var(--knob-cap-silver)',
    body: 'silver',
    label: 'TOUCH AND TURN',
    control: 'touch-and-turn',
    onChange: (value) => state.setKnob('touch-and-turn', value)
  });
  const led = el('span', 'ql1-touch-turn-led');
  led.dataset.control = 'touch-and-turn-led';
  placeCentered(led, touchAndTurn.cx, touchAndTurn.cy + touchAndTurn.ledOffsetY, touchAndTurn.ledWidth, touchAndTurn.ledHeight);
  nodes.push(touchKnob.element, led);

  return nodes;
}
