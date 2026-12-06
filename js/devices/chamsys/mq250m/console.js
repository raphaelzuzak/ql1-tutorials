/**
 * mq250m/console.js – Baut die Draufsicht des Chamsys MagicQ MQ250M aus den
 * Chamsys-Bausteinen (components.js). Alle Maße aus ./config.js.
 */
import {
  CONSOLE, HOUSING, SCREEN_ENCODERS, HOUSING_PARTS, DECK, KEY, LEFT_COLUMN,
  PLAYBACKS, CROSSFADE, DECK_ENCODERS, PROGRAMMER, KEYPAD_TEXT, MASTER
} from './config.js';
import { el, place } from '../../../dom.js';
import { createKey, createLed, createFader, createEncoder, createLabel } from '../components.js';
import { createMagicQScreen, createAttributeDisplay } from './screen.js';

function key(options) {
  return createKey({ radius: KEY.radius, fontSize: KEY.fontSize, ...options });
}

function caption({ x, y, width, text }) {
  return createLabel({ x, y, width, height: KEY.captionHeight, text, fontSize: KEY.captionFontSize, className: 'mq-caption' });
}

function createHousing() {
  const housing = el('div', 'mq-housing');
  place(housing, HOUSING.x, HOUSING.y, HOUSING.width, HOUSING.height);
  housing.style.borderRadius = `${HOUSING.radius}px`;
  const hinge = el('div', 'mq-hinge');
  place(hinge, HOUSING.hinge.x, HOUSING.hinge.y, HOUSING.hinge.width, HOUSING.hinge.height);
  const slot = el('div', 'mq-slot');
  const S = HOUSING_PARTS.slot;
  place(slot, S.x, S.y, S.width, S.height);
  slot.style.borderRadius = `${S.radius}px`;
  const nodes = [hinge, housing, createLabel({ ...HOUSING_PARTS.logo, className: 'cs-logo mq-logo' }), slot, createAttributeDisplay()];
  SCREEN_ENCODERS.centerYs.forEach((cy, index) => {
    const { led } = SCREEN_ENCODERS;
    nodes.push(
      createLed({ cx: SCREEN_ENCODERS.centerX + led.offsetX, cy, width: led.width, height: led.height, radius: led.radius, color: led.color }),
      createEncoder({ cx: SCREEN_ENCODERS.centerX, cy, size: SCREEN_ENCODERS.size, control: `mq-screen-encoder-${index + 1}`, ariaLabel: `Attribut-Encoder ${index + 5} (am Display)` })
    );
  });
  return nodes;
}

function createDeck() {
  const deck = el('div', 'cs-body mq-deck');
  place(deck, DECK.x, DECK.y, DECK.width, DECK.height);
  deck.style.borderRadius = `${DECK.radius}px`;
  const lip = el('div', 'cs-front-lip');
  place(lip, 0, DECK.height - DECK.frontLipHeight, DECK.width, DECK.frontLipHeight);
  deck.append(lip);
  return [
    deck,
    createLabel({ ...DECK.logo, className: 'cs-logo' }),
    createLabel({ ...DECK.model, className: 'cs-model', align: 'right' })
  ];
}

function createLeftColumn() {
  const nodes = LEFT_COLUMN.captions.map(({ text, y }) => caption({ x: LEFT_COLUMN.x - LEFT_COLUMN.width / 2, y, width: LEFT_COLUMN.width * 2, text }));
  LEFT_COLUMN.keys.forEach(({ id, label, y }) => {
    nodes.push(key({ x: LEFT_COLUMN.x, y, width: LEFT_COLUMN.width, height: LEFT_COLUMN.height, label, fontSize: KEY.smallFontSize, control: `mq-${id}` }));
  });
  return nodes;
}

const playbackX = (index) => PLAYBACKS.firstCenterX + index * PLAYBACKS.pitch + (index >= PLAYBACKS.groupSize ? PLAYBACKS.groupGap : 0);

function createPlaybacks() {
  const nodes = [];
  const P = PLAYBACKS;
  for (let index = 0; index < P.count; index++) {
    const number = index + 1;
    const cx = playbackX(index);
    const color = P.colors[index % P.colors.length];
    nodes.push(
      createEncoder({ cx, cy: P.encoder.centerY, size: P.encoder.size, control: `mq-pb-${number}-encoder`, ariaLabel: `Encoder-Playback ${number}`, variant: 'playback', ringColor: color }),
      key({ x: cx - P.encoderFlash.width / 2, y: P.encoderFlash.y, width: P.encoderFlash.width, height: P.encoderFlash.height, control: `mq-pb-${number}-eflash`, ariaLabel: `FLASH Encoder-Playback ${number}` })
    );
    P.rows.forEach(({ id, label, y }) => {
      nodes.push(key({ x: cx - P.keyWidth / 2, y, width: P.keyWidth, height: P.keyHeight, label, control: `mq-pb-${number}-${id}`, ariaLabel: `${id.toUpperCase()} Playback ${number}`, variant: id === 'go' ? 'go' : 'default' }));
    });
    nodes.push(
      createFader({ x: cx - P.fader.width / 2, y: P.fader.y, width: P.fader.width, height: P.fader.height, slotWidth: P.fader.slotWidth, capWidth: P.fader.capWidth, capHeight: P.fader.capHeight, value: P.fader.value, control: `mq-pb-${number}-fader`, ariaLabel: `Motorfader Playback ${number}`, trackColor: color, variant: 'motor' }).element,
      key({ x: cx - P.keyWidth / 2, y: P.flash.y, width: P.keyWidth, height: P.keyHeight, label: String(number), control: `mq-pb-${number}-flash`, ariaLabel: `FLASH Playback ${number}` })
    );
  }
  // Skala zwischen den Fünfergruppen.
  const gapCenter = (playbackX(P.groupSize - 1) + playbackX(P.groupSize)) / 2;
  const travel = P.fader.height - P.fader.capHeight;
  P.scale.steps.forEach((step, index) => {
    const y = P.fader.y + P.fader.capHeight / 2 + (travel * index) / (P.scale.steps.length - 1) - P.scale.fontSize / 2;
    nodes.push(createLabel({ x: gapCenter - P.scale.width / 2, y, width: P.scale.width, height: P.scale.fontSize, text: String(step), fontSize: P.scale.fontSize, className: 'mq-scale' }));
  });
  return nodes;
}

function createCrossfade() {
  const C = CROSSFADE;
  const nodes = C.keys.map(({ id, label, x, y }) => key({ x, y, width: C.keyWidth, height: C.keyHeight, label, control: `mq-xfade-${id}`, ariaLabel: id === 'fwd' ? 'Crossfade vorwärts' : 'Crossfade rückwärts' }));
  nodes.push(caption(C.caption));
  C.faders.forEach(({ id, centerX }) => {
    nodes.push(createFader({ x: centerX - C.fader.width / 2, y: C.fader.y, width: C.fader.width, height: C.fader.height, slotWidth: C.fader.slotWidth, capWidth: C.fader.capWidth, capHeight: C.fader.capHeight, value: C.fader.value, control: `mq-xfade-${id}`, ariaLabel: `Crossfader ${id.toUpperCase()}` }).element);
  });
  nodes.push(
    key({ ...C.pause, control: 'mq-main-pause', ariaLabel: 'PAUSE (aktuelles Playback)' }),
    key({ ...C.go, control: 'mq-main-go', ariaLabel: 'GO (aktuelles Playback)', variant: 'go' })
  );
  return nodes;
}

function createDeckEncoders() {
  const E = DECK_ENCODERS;
  const nodes = E.centerXs.map((cx, index) => createEncoder({ cx, cy: E.centerY, size: E.size, control: `mq-encoder-${index + 1}`, ariaLabel: `Attribut-Encoder ${index + 1}`, variant: 'large', ringColor: E.ringColor }));
  E.headKeys.forEach(({ id, label, x }) => {
    nodes.push(key({ x, y: E.headKeyY, width: E.headKeyWidth, height: E.headKeyHeight, label, fontSize: KEY.smallFontSize, control: `mq-${id}` }));
  });
  return nodes;
}

function createProgrammer() {
  const P = PROGRAMMER;
  const nodes = [];
  P.blocks.forEach((block) => {
    block.rows.forEach((row, rowIndex) => {
      let column = 0;
      row.forEach(([id, label, span = 1]) => {
        nodes.push(key({
          x: block.x + column * P.pitchX,
          y: block.y + rowIndex * P.pitchY,
          width: P.keyWidth + (span - 1) * P.pitchX,
          height: P.keyHeight,
          label,
          control: `mq-key-${id}`,
          ariaLabel: label,
          variant: block.keypad ? 'keypad' : 'default'
        }));
        column += span;
      });
    });
  });
  nodes.push(caption(P.caption));
  return nodes;
}

function createMaster() {
  const M = MASTER;
  return [
    key({ ...M.dbo, control: 'mq-dbo', ariaLabel: 'DBO (Dead Black Out)', latch: true }),
    createFader({ x: M.fader.centerX - M.fader.width / 2, y: M.fader.y, width: M.fader.width, height: M.fader.height, slotWidth: M.fader.slotWidth, capWidth: M.fader.capWidth, capHeight: M.fader.capHeight, value: M.fader.value, control: 'mq-grand-master', ariaLabel: 'Grand Master', trackColor: M.fader.trackColor, variant: 'master' }).element,
    caption(M.caption),
    (() => {
      const wheel = createEncoder({ cx: M.wheel.x + M.wheel.width / 2, cy: M.wheel.y + M.wheel.height / 2, size: M.wheel.width, control: 'mq-intensity-wheel', ariaLabel: 'Intensity-Rad', variant: 'wheel' });
      wheel.style.height = `${M.wheel.height}px`;
      wheel.style.top = `${M.wheel.y}px`;
      return wheel;
    })()
  ];
}

/** Keypad-Tasten schreiben in die Befehlszeile des Touchscreens. */
function wireKeypad(content, commandLine) {
  content.addEventListener('click', (event) => {
    const control = event.target.closest('[data-control^="mq-key-"]')?.dataset.control;
    if (!control) return;
    const id = control.replace('mq-key-', '');
    if (id in KEYPAD_TEXT) commandLine.type(KEYPAD_TEXT[id]);
    else if (id === 'enter') commandLine.enter();
    else if (id === 'backspace') commandLine.backspace();
  });
}

/**
 * @param {HTMLElement} content  Element in Designgröße (wird skaliert)
 * @returns {{ windowLayer: HTMLElement }}
 */
export function buildMQ250M(content) {
  content.classList.add('mq-console');
  content.style.width = `${CONSOLE.width}px`;
  const screen = createMagicQScreen();
  content.append(
    ...createHousing(),
    screen.element,
    ...createDeck(),
    ...createLeftColumn(),
    ...createPlaybacks(),
    ...createCrossfade(),
    ...createDeckEncoders(),
    ...createProgrammer(),
    ...createMaster()
  );
  wireKeypad(content, screen.commandLine);
  return { windowLayer: screen.windowLayer };
}
