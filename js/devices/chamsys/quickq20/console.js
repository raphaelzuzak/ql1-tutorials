/**
 * quickq20/console.js – Baut die Draufsicht des Chamsys QuickQ 20 aus den
 * Chamsys-Bausteinen (components.js). Alle Maße aus ./config.js.
 */
import {
  CONSOLE, BRANDING, FRAME, KEY, FADER, FIXTURES, SCREEN, SCREEN_ENCODERS,
  MODE, COLOUR, PLAYBACK, MASTER
} from './config.js';
import { el, place } from '../../../dom.js';
import { createFrame, createKey, createLed, createFader, createEncoder, createLabel } from '../components.js';
import { createQuickQScreen } from './screen.js';

function frame({ x, y, width, height, label }, control) {
  return createFrame({ x, y, width, height, label, control, labelFontSize: FRAME.labelFontSize, labelHeight: FRAME.labelHeight, lineWidth: FRAME.lineWidth, radius: FRAME.radius, className: 'cq-frame' });
}

function key({ x, y, label, control, ariaLabel, variant, latch }) {
  return createKey({ x, y, width: KEY.width, height: KEY.height, label, fontSize: KEY.fontSize, control, ariaLabel, variant, radius: KEY.radius, latch });
}

/** Taste mit Beschriftung darunter (MODE, COL MIX). */
function captionedKey({ centerX, y, label, control }) {
  const button = key({ x: centerX - KEY.width / 2, y, control, ariaLabel: label });
  const caption = createLabel({ x: centerX - KEY.width, y: y + KEY.height + KEY.captionGap, width: KEY.width * 2, height: KEY.captionHeight, text: label, fontSize: KEY.captionFontSize, className: 'cq-caption' });
  return [button, caption];
}

function createBody() {
  const body = el('div', 'cs-body cq-body');
  place(body, 0, 0, CONSOLE.width, CONSOLE.height);
  body.style.borderRadius = `${CONSOLE.cornerRadius}px`;
  body.style.setProperty('--cs-cheek', `${CONSOLE.cheekWidth}px`);
  const lip = el('div', 'cs-front-lip');
  place(lip, 0, CONSOLE.height - CONSOLE.frontLipHeight, CONSOLE.width, CONSOLE.frontLipHeight);
  body.append(lip);
  return body;
}

function createBranding() {
  return [
    createLabel({ ...BRANDING.logo, className: 'cs-logo', align: 'left' }),
    createLabel({ ...BRANDING.model, className: 'cs-model', align: 'right' })
  ];
}

function createFixtures() {
  const nodes = [frame(FIXTURES.frame, 'qq20-section-fixtures')];
  for (let index = 0; index < FIXTURES.count; index++) {
    const number = index + 1;
    const row = FIXTURES.rows[Math.floor(index / FIXTURES.perRow)];
    const cx = FIXTURES.firstCenterX + (index % FIXTURES.perRow) * FIXTURES.pitch;
    nodes.push(
      createLed({ cx, cy: row.ledCenterY, ...FIXTURES.led }),
      createLabel({ x: cx - FADER.width / 2, y: row.numberY, width: FADER.width, height: FIXTURES.numberHeight, text: String(number), fontSize: FIXTURES.numberFontSize, className: 'cq-number' }),
      createFader({ x: cx - FADER.width / 2, y: row.faderY, width: FADER.width, height: row.faderHeight, slotWidth: FADER.slotWidth, capWidth: FADER.capWidth, capHeight: FADER.capHeight, value: FIXTURES.defaultValue, control: `qq20-fixture-${number}-fader`, ariaLabel: `Fixture-Fader ${number}` }).element,
      key({ x: cx - KEY.width / 2, y: row.bumpY, control: `qq20-fixture-${number}-bump`, ariaLabel: `Bump-Taste Fixture ${number}`, variant: 'bump', latch: true })
    );
  }
  return nodes;
}

function createScreenBlock() {
  const { bezel } = SCREEN;
  const frameEl = el('div', 'cs-bezel');
  place(frameEl, bezel.x, bezel.y, bezel.width, bezel.height);
  frameEl.style.borderRadius = `${bezel.radius}px`;
  const screen = createQuickQScreen();
  const nodes = [frameEl, screen.element];
  SCREEN_ENCODERS.items.forEach(({ id, label, cx, cy, labelSide }) => {
    nodes.push(createEncoder({ cx, cy, size: SCREEN_ENCODERS.size, control: `qq20-encoder-${id}`, ariaLabel: `Encoder ${label}` }));
    const offset = labelSide === 'left' ? -SCREEN_ENCODERS.labelOffset : SCREEN_ENCODERS.labelOffset;
    nodes.push(createLabel({ x: cx + offset - SCREEN_ENCODERS.labelWidth / 2, y: cy - SCREEN_ENCODERS.labelFontSize / 2, width: SCREEN_ENCODERS.labelWidth, height: SCREEN_ENCODERS.labelFontSize, text: label, fontSize: SCREEN_ENCODERS.labelFontSize, className: 'cq-caption' }));
  });
  return { nodes, windowLayer: screen.windowLayer };
}

function createMode() {
  const nodes = [frame(MODE.frame, 'qq20-section-mode')];
  const keys = [];
  MODE.keys.forEach(({ id, label, centerX }) => {
    const [button, caption] = captionedKey({ centerX, y: MODE.keyY, label, control: `qq20-mode-${id}` });
    keys.push(button);
    nodes.push(button, caption);
  });
  // FIX/GRP/CUE schließen sich gegenseitig aus; FIX ist beim Start aktiv.
  const select = (active) => keys.forEach((button) => {
    button.classList.toggle('is-lit', button === active);
    button.setAttribute('aria-pressed', String(button === active));
  });
  keys.forEach((button) => button.addEventListener('click', () => select(button)));
  select(keys[0]);
  return nodes;
}

function createColour() {
  const nodes = [frame(COLOUR.frame, 'qq20-section-colour')];
  COLOUR.keys.forEach(({ id, label, centerX }) => {
    nodes.push(...captionedKey({ centerX, y: COLOUR.keyY, label, control: `qq20-col-${id}` }));
  });
  COLOUR.encoders.forEach(({ id, label, centerX }) => {
    nodes.push(
      createEncoder({ cx: centerX, cy: COLOUR.encoderY, size: COLOUR.encoderSize, control: `qq20-col-${id}`, ariaLabel: `${label}-Encoder` }),
      createLabel({ x: centerX - KEY.width, y: COLOUR.encoderY + COLOUR.captionOffset, width: KEY.width * 2, height: KEY.captionHeight, text: label, fontSize: KEY.captionFontSize, className: 'cq-caption' })
    );
  });
  return nodes;
}

function createPlayback() {
  const nodes = [frame(PLAYBACK.frame, 'qq20-section-playback')];
  for (let number = 1; number <= PLAYBACK.count; number++) {
    const cx = PLAYBACK.firstCenterX + (number - 1) * PLAYBACK.pitch;
    nodes.push(
      createLabel({ x: cx - FADER.width / 2, y: PLAYBACK.numberY, width: FADER.width, height: FIXTURES.numberHeight, text: String(number), fontSize: FIXTURES.numberFontSize, className: 'cq-number' }),
      createFader({ x: cx - FADER.width / 2, y: PLAYBACK.faderY, width: FADER.width, height: PLAYBACK.faderHeight, slotWidth: FADER.slotWidth, capWidth: FADER.capWidth, capHeight: FADER.capHeight, value: PLAYBACK.defaultValue, control: `qq20-playback-${number}-fader`, ariaLabel: `Playback-Fader ${number}` }).element,
      key({ x: cx - KEY.width / 2, y: PLAYBACK.bumpY, control: `qq20-playback-${number}-bump`, ariaLabel: `Bump-Taste Playback ${number}`, variant: 'bump' })
    );
  }
  return nodes;
}

function createMaster() {
  const nodes = [frame(MASTER.frame, 'qq20-section-master'), createLabel({ ...MASTER.title, className: 'cq-caption' })];
  const { fader, scale } = MASTER;
  nodes.push(createFader({ x: fader.centerX - FADER.width / 2, y: fader.y, width: FADER.width, height: fader.height, slotWidth: FADER.slotWidth, capWidth: FADER.capWidth, capHeight: FADER.capHeight, value: fader.value, control: 'qq20-grand-master', ariaLabel: 'Grand Master', variant: 'master' }).element);
  // Skala: gleichmäßig über den Fader-Weg (oben 100, unten 0).
  const travel = fader.height - FADER.capHeight;
  scale.steps.forEach((step, index) => {
    const y = fader.y + FADER.capHeight / 2 + (travel * index) / (scale.steps.length - 1) - scale.fontSize / 2;
    nodes.push(createLabel({ x: scale.x, y, width: scale.width, height: scale.fontSize, text: String(step), fontSize: scale.fontSize, className: 'cq-scale', align: 'right' }));
  });
  nodes.push(
    key({ x: MASTER.pause.x, y: MASTER.pause.y, label: MASTER.pause.label, control: 'qq20-pause', ariaLabel: 'Pause / Stop' }),
    key({ x: MASTER.go.x, y: MASTER.go.y, label: MASTER.go.label, control: 'qq20-go', ariaLabel: 'GO', variant: 'go' }),
    key({ x: MASTER.blackout.x, y: MASTER.blackout.y, control: 'qq20-blackout', ariaLabel: 'Black Out', variant: 'blackout', latch: true }),
    createLabel({ x: MASTER.blackout.x - KEY.width / 2, y: MASTER.blackout.y + KEY.height + KEY.captionGap, width: KEY.width * 2, height: MASTER.captionHeight, text: MASTER.blackout.caption, fontSize: MASTER.captionFontSize, className: 'cq-caption' })
  );
  return nodes;
}

/**
 * @param {HTMLElement} content  Element in Designgröße (wird skaliert)
 * @returns {{ windowLayer: HTMLElement }}
 */
export function buildQuickQ20(content) {
  content.classList.add('cq-console');
  const screenBlock = createScreenBlock();
  content.append(
    createBody(),
    ...createBranding(),
    ...createFixtures(),
    ...screenBlock.nodes,
    ...createMode(),
    ...createColour(),
    ...createPlayback(),
    ...createMaster()
  );
  return { windowLayer: screenBlock.windowLayer };
}
