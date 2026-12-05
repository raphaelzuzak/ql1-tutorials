/**
 * touchscreen.js – 10"-Touchscreen mit Rahmen (Handbuch: Display section).
 *
 * Der Inhalt ist eine schematische Nachbildung der SELECTED CHANNEL VIEW,
 * wie sie auf dem Yamaha-Produktfoto zu sehen ist: links die Sends (MIX),
 * Mitte GAIN/PAN/DYNAMICS/HPF/EQ/DCA, rechts Kanalname, Meter und Szene,
 * unten die Funktionsleiste.
 */
// UNSICHER: Inhalt und Proportionen des Bildschirms sind nur schematisch
// nachgebildet (Fotoauflösung zu gering für Details).
import { TOUCHSCREEN } from '../config.js';
import { el, place } from '../dom.js';
import { formatDb } from './fader.js';

/** Datum/Szene wie auf dem Foto (rein dekorativ). */
const SCENE_LABEL = 'SCENE 000';
const SCENE_NAME = 'Initial Data';

/** Erzeugt einen Bildschirm-Regler (Kreis mit Ring) als HTML. */
function screenKnob(color, extraClass = '') {
  return `<span class="ql1-screen__knob ${extraClass}" style="--knob-color:${color}"></span>`;
}

function sendsColumn() {
  const rows = [];
  for (let row = 0; row < TOUCHSCREEN.sendRows; row++) {
    const color = TOUCHSCREEN.sendKnobColors[Math.floor(row / TOUCHSCREEN.sendRowsPerColor)];
    const cell = `<span class="ql1-screen__send"><span class="ql1-screen__on">ON</span>${screenKnob(color)}</span>`;
    rows.push(`<div class="ql1-screen__send-row">${cell}${cell}</div>`);
  }
  return `
    <div class="ql1-screen__tabs"><span class="is-active">MIX</span><span>MATRIX</span><span>LIBRARY</span></div>
    <div class="ql1-screen__sends">${rows.join('')}</div>`;
}

function block(title, body, extraClass = '') {
  return `<div class="ql1-screen__block ${extraClass}"><div class="ql1-screen__block-title">${title}</div>${body}</div>`;
}

function knobs(count, color) {
  return `<div class="ql1-screen__knob-row">${Array.from({ length: count }, () => screenKnob(color)).join('')}</div>`;
}

function centerArea() {
  const eqRows = TOUCHSCREEN.eqBands
    .map((band) => `<div class="ql1-screen__eq-band"><span>${band}</span>${knobs(TOUCHSCREEN.eqKnobsPerBand, 'var(--screen-knob-teal)')}</div>`)
    .join('');
  const dca = Array.from({ length: TOUCHSCREEN.dcaCount }, (_, i) => `<span>${i + 1}</span>`).join('');
  return `
    <div class="ql1-screen__center">
      ${block('A.GAIN', `${screenKnob('var(--screen-knob-violet)', 'is-large')}<span class="ql1-screen__value" data-role="gain">+20</span>`, 'area-gain')}
      ${block('DYNAMICS 1', knobs(TOUCHSCREEN.dynamicsKnobs, 'var(--screen-knob-grey)'), 'area-dyn1')}
      ${block('PAN', `${screenKnob('var(--screen-knob-red)', 'is-large')}<span class="ql1-screen__st">ST</span>`, 'area-pan')}
      ${block('DYNAMICS 2', knobs(TOUCHSCREEN.dynamicsKnobs, 'var(--screen-knob-grey)'), 'area-dyn2')}
      ${block('HPF', `${screenKnob('var(--screen-knob-mint)', 'is-large')}<span class="ql1-screen__off">OFF</span>`, 'area-hpf')}
      ${block('EQ', `<svg class="ql1-screen__graph" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 34 C 12 34, 14 20, 24 20 L 100 20"/></svg>`, 'area-graph')}
      ${block('EQ', eqRows, 'area-eq')}
      ${block('FADER', `<span class="ql1-screen__value" data-role="fader">0.0</span><span class="ql1-screen__on is-lit" data-role="on">ON</span>`, 'area-fader')}
      ${block('DCA', `<div class="ql1-screen__dca">${dca}</div>`, 'area-dca')}
    </div>`;
}

function infoColumn() {
  return `
    <div class="ql1-screen__info">
      <div class="ql1-screen__channel" data-control="touchscreen-channel-name">
        <span data-role="channel-number">CH1</span>
        <span data-role="channel-name">ch 1</span>
      </div>
      <div class="ql1-screen__meter-title">METER</div>
      <div class="ql1-screen__meters"><span></span><span></span><span></span><span class="gap"></span><span></span><span></span></div>
      <div class="ql1-screen__scene"><span>${SCENE_LABEL}</span><span>${SCENE_NAME}</span></div>
    </div>`;
}

function functionBar() {
  return `<div class="ql1-screen__function-bar">${TOUCHSCREEN.functionBarItems
    .map((item) => `<span>${item}${screenKnob('var(--screen-knob-grey)', 'is-tiny')}</span>`)
    .join('')}</div>`;
}

/**
 * @param {ReturnType<import('../state.js').createState>} state
 */
export function createTouchscreen(state) {
  const bezel = el('div', 'ql1-touchscreen');
  bezel.dataset.control = 'touchscreen';
  place(bezel, TOUCHSCREEN.x, TOUCHSCREEN.y, TOUCHSCREEN.width, TOUCHSCREEN.height);
  bezel.style.padding = `${TOUCHSCREEN.bezel}px`;
  bezel.style.borderRadius = `${TOUCHSCREEN.cornerRadius}px`;

  const screen = el('div', 'ql1-screen');
  screen.style.gridTemplateColumns = `${TOUCHSCREEN.sendColumnWidth}px 1fr ${TOUCHSCREEN.infoColumnWidth}px`;
  screen.style.gridTemplateRows = `1fr ${TOUCHSCREEN.functionBarHeight}px`;
  screen.innerHTML = `
    <div class="ql1-screen__left">${sendsColumn()}</div>
    ${centerArea()}
    ${infoColumn()}
    ${functionBar()}`;
  bezel.append(screen);

  const find = (role) => screen.querySelector(`[data-role="${role}"]`);
  const update = () => {
    const channel = state.selected();
    find('channel-number').textContent = channel.isMaster ? channel.id : `CH${channel.id}`;
    find('channel-name').textContent = channel.name;
    find('fader').textContent = formatDb(channel.faderDb);
    find('on').classList.toggle('is-lit', channel.on);
  };
  update();
  return { element: bezel, update };
}
