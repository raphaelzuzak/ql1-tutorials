/**
 * grandma3light/console.js – Baut die Draufsicht des grandMA3 light aus den
 * herstellerneutralen Bausteinen (js/devices/chamsys/components.js). Alle
 * Maße aus ./config.js.
 *
 * Kleine Demo-Logik (grandMA3 User Manual 2.5, "Command Line", "Store Cues",
 * "Store Cues and Use Executors"):
 *  - Tasten schreiben Schlüsselwörter in die Befehlszeile, Please führt aus,
 *    Clear/Esc leeren, Oops nimmt die letzte Eingabe zurück
 *  - Store + Executor-Taste speichert Cue 1 in eine neue Sequenz auf diesem
 *    Executor; Select + Executor-Taste wählt dessen Sequenz
 *  - Executor-Taste = Go+ der Sequenz; Go+/Go−/Pause [large] wirken auf die
 *    gewählte Sequenz (Standard: Sequenz 1 auf Executor 201)
 */
import {
  CONSOLE, KEY, WING, SCREENS, DECK, EXECUTORS, MASTER, CMD_KEY, DUAL_ENCODERS,
  TOP_RIGHT, KEY_BLOCKS, XKEYS, LEVEL_WHEEL, KEY_TEXT
} from './config.js';
import { COMMAND_LINE } from '../config.js';
import { el, place, placeCentered } from '../../../dom.js';
import { createKey, createFader, createEncoder, createLabel } from '../../chamsys/components.js';
import { createScreens, DEMO_CUES } from './screen.js';

function key(options) {
  return createKey({ radius: KEY.radius, fontSize: KEY.fontSize, ...options });
}

function caption({ x, y, width, text }) {
  return createLabel({ x, y, width, height: KEY.captionHeight, text, fontSize: KEY.captionFontSize, className: 'ma3-caption' });
}

/** Executor-Nummer aus Reihe (bank) und Spalte (0-basiert). */
const executorNumber = (bank, column) => bank * 100 + column + 1;
const columnX = (column) => EXECUTORS.firstX + column * EXECUTORS.pitch + Math.floor(column / EXECUTORS.columnsPerSection) * EXECUTORS.sectionGap;

function createWing() {
  const wing = el('div', 'ma3-wing');
  place(wing, WING.x, WING.y, WING.width, WING.height);
  wing.style.borderRadius = `${WING.radius}px`;
  const { ears } = WING;
  const nodes = [wing];
  [WING.x - ears.width, WING.x + WING.width].forEach((x) => {
    const ear = el('div', 'ma3-ear');
    place(ear, x, ears.y, ears.width, ears.height);
    ear.style.borderRadius = `${ears.radius}px`;
    nodes.push(ear);
  });
  SCREENS.xs.forEach((x) => {
    const bezel = el('div', 'cs-bezel');
    place(bezel, x - SCREENS.padding, SCREENS.y - SCREENS.padding, SCREENS.width + 2 * SCREENS.padding, SCREENS.height + 2 * SCREENS.padding);
    nodes.push(bezel);
  });
  return nodes;
}

function createDeck() {
  const deck = el('div', 'cs-body ma3-deck');
  place(deck, DECK.x, DECK.y, DECK.width, DECK.height);
  deck.style.borderRadius = `${DECK.radius}px`;
  const lip = el('div', 'cs-front-lip');
  place(lip, 0, DECK.height - DECK.frontLipHeight, DECK.width, DECK.frontLipHeight);
  const panelLine = el('div', 'ma3-panel-line');
  place(panelLine, 0, DECK.panelY - DECK.y, DECK.width, 1);
  deck.append(lip, panelLine);
  return [
    deck,
    createLabel({ ...DECK.logo, className: 'ma3-logo' }),
    createLabel({ ...DECK.model, className: 'cs-model', align: 'right' })
  ];
}

function createExecutors(faders) {
  const E = EXECUTORS;
  const nodes = [];
  const columns = E.columnsPerSection * E.sections;
  for (let column = 0; column < columns; column++) {
    const x = columnX(column);
    const cx = x + E.keyWidth / 2;
    E.rows.forEach((row) => {
      const number = executorNumber(row.bank, column);
      if (row.knobY !== undefined) {
        nodes.push(createEncoder({ cx, cy: row.knobY, size: E.knobSize, control: `ma3-exec-${number}-knob`, ariaLabel: `Executor-Knob ${number}`, variant: 'playback', ringColor: E.faderColor }));
      }
      if (row.fader) {
        const F = row.fader;
        const fader = createFader({ x: cx - F.width / 2, y: F.y, width: F.width, height: F.height, slotWidth: F.slotWidth, capWidth: F.capWidth, capHeight: F.capHeight, value: 0, control: `ma3-exec-${number}-fader`, ariaLabel: `Executor-Fader ${number}`, trackColor: E.faderColor, variant: 'motor' });
        faders.set(number, fader);
        nodes.push(fader.element);
      }
      const button = key({ x, y: row.keyY, width: E.keyWidth, height: E.keyHeight, label: E.bankSymbols[row.bank], control: `ma3-exec-${number}-key`, ariaLabel: `Executor-Taste ${number}` });
      button.dataset.executor = String(number);
      nodes.push(button);
    });
  }
  return nodes;
}

function createMaster() {
  const M = MASTER;
  const nodes = [];
  M.centerXs.forEach((cx, index) => {
    const number = index + 1;
    nodes.push(
      createEncoder({ cx, cy: M.knob.y, size: M.knob.size, control: `ma3-master-knob-${number}`, ariaLabel: `Master-Knob ${number}`, variant: 'playback' }),
      key({ x: cx - M.keys.width / 2, y: M.keys.y, width: M.keys.width, height: M.keys.height, label: M.keys.labels[index], control: `ma3-master-key-${number}`, ariaLabel: `Master-Taste ${number}` }),
      createFader({ x: cx - M.fader.width / 2, y: M.fader.y, width: M.fader.width, height: M.fader.height, slotWidth: M.fader.slotWidth, capWidth: M.fader.capWidth, capHeight: M.fader.capHeight, value: M.fader.values[index], control: `ma3-master-fader-${number}`, ariaLabel: `Master-Fader ${number}`, variant: 'master' }).element
    );
  });
  M.captions.forEach((c) => nodes.push(caption(c)));
  M.large.keys.forEach(({ id, label, y }) => {
    const button = key({ x: M.large.x, y, width: M.large.width, height: M.large.height, label, control: `ma3-master-${id}`, ariaLabel: `${label} [large]`, variant: id === 'go-plus' ? 'go' : 'default' });
    button.dataset.master = id;
    nodes.push(button);
  });
  return nodes;
}

function createDualEncoders() {
  const D = DUAL_ENCODERS;
  const nodes = [];
  D.centerXs.forEach((cx, index) => {
    const number = index + 1;
    const outer = createEncoder({ cx, cy: D.centerY, size: D.size, control: `ma3-dual-${number}-outer`, ariaLabel: `Dual-Encoder ${number}, äußerer Ring (Fine)`, variant: 'ma3-outer' });
    const inner = createEncoder({ cx, cy: D.centerY, size: D.innerSize, control: `ma3-dual-${number}-inner`, ariaLabel: `Dual-Encoder ${number}, innerer Ring (Coarse)` });
    const encoderKey = el('button', 'cs-key ma3-round-key');
    encoderKey.type = 'button';
    encoderKey.dataset.control = `ma3-dual-${number}-key`;
    encoderKey.setAttribute('aria-label', `Dual-Encoder-Taste ${number}`);
    placeCentered(encoderKey, cx + D.key.offsetX, D.centerY + D.key.offsetY, D.key.size, D.key.size);
    nodes.push(outer, inner, encoderKey);
  });
  return nodes;
}

function createTopRight() {
  const T = TOP_RIGHT;
  const power = el('button', 'cs-key ma3-round-key ma3-power');
  power.type = 'button';
  power.dataset.control = 'ma3-power';
  power.setAttribute('aria-label', 'Power-Taste');
  placeCentered(power, T.power.cx, T.power.cy, T.power.size, T.power.size);
  return [
    power,
    createEncoder({ cx: T.grandMaster.cx, cy: T.grandMaster.cy, size: T.grandMaster.size, control: 'ma3-grand-master', ariaLabel: 'Grand Master (Knob)', variant: 'playback', ringColor: '#ff9d2a' }),
    key({ x: T.menu.x, y: T.menu.y, width: CMD_KEY.width, height: CMD_KEY.height, label: T.menu.label, control: 'ma3-key-menu' })
  ];
}

function createKeyBlocks() {
  const nodes = [];
  KEY_BLOCKS.forEach((block) => {
    const pitchX = block.pitchX ?? CMD_KEY.pitchX;
    const pitchY = block.pitchY ?? CMD_KEY.pitchY;
    const width = block.width ?? CMD_KEY.width;
    block.rows.forEach((row, rowIndex) => {
      let column = 0;
      row.forEach(([id, label, span = 1, spacer = false]) => {
        if (!spacer) {
          nodes.push(key({
            x: block.x + column * pitchX,
            y: block.y + rowIndex * pitchY,
            width: width + (span - 1) * pitchX,
            height: CMD_KEY.height,
            label,
            control: `ma3-key-${id}`,
            ariaLabel: label,
            variant: block.keypad ? 'keypad' : 'default'
          }));
        }
        column += span;
      });
    });
  });
  return nodes;
}

function createXkeys() {
  const X = XKEYS;
  const frame = el('div', 'ma3-xframe');
  place(frame, X.frame.x, X.frame.y, X.frame.width, X.frame.height);
  frame.style.borderRadius = `${X.frame.radius}px`;
  const nodes = [frame];
  const perRow = X.perGroup * 2;
  const xFor = (index) => X.x + index * X.pitch + (index >= X.perGroup ? X.groupGap : 0);
  for (let index = 0; index < perRow; index++) {
    nodes.push(createEncoder({ cx: xFor(index) + X.keyWidth / 2, cy: X.knobY, size: X.knobSize, control: `ma3-xknob-${index + 1}`, ariaLabel: `Xkey-Knob ${index + 1}`, variant: 'playback' }));
  }
  X.rowYs.forEach((y, rowIndex) => {
    for (let index = 0; index < perRow; index++) {
      const number = rowIndex * perRow + index + 1;
      const sub = X.subLabels[number - 1];
      nodes.push(key({ x: xFor(index), y, width: X.keyWidth, height: X.keyHeight, label: sub ? `X${number} ${sub}` : `X${number}`, fontSize: KEY.smallFontSize, control: `ma3-xkey-${number}`, ariaLabel: `X${number}${sub ? ` | ${sub}` : ''}` }));
    }
  });
  return nodes;
}

function createLevelWheel() {
  const L = LEVEL_WHEEL;
  const wheel = createEncoder({ cx: L.x + L.width / 2, cy: L.y + L.height / 2, size: L.width, control: 'ma3-level-wheel', ariaLabel: 'Level Wheel', variant: 'wheel' });
  wheel.style.height = `${L.height}px`;
  wheel.style.top = `${L.y}px`;
  return wheel;
}

/**
 * Befehlszeile + Sequenzen/Executoren (Demo-Zustand).
 * @param {ReturnType<typeof createScreens>} screens
 * @param {Map<number, Object>} faders
 */
function createPlayback(screens) {
  const { commandText, historyList, executorCells, renderSequence } = screens;
  const firstExecutor = executorNumber(2, 0);
  /** Executor → Sequenz { name, cues, current }. */
  const sequences = new Map([[firstExecutor, { name: 'Seq 1', cues: DEMO_CUES, current: -1 }]]);
  let selected = firstExecutor;
  let executed = false;
  const history = [];

  const text = () => (executed ? '' : commandText.textContent);
  function setText(value) {
    commandText.textContent = value;
    executed = false;
  }
  function addHistory(entry) {
    history.unshift(entry);
    history.length = Math.min(history.length, COMMAND_LINE.historyLength);
    historyList.innerHTML = '';
    history.forEach((line) => historyList.append(el('div', 'ma3-history__line', line)));
  }
  function execute(command) {
    const line = command.trim();
    if (!line) return;
    commandText.textContent = `${line}${COMMAND_LINE.executedMark}`;
    executed = true;
    addHistory(line);
  }
  function refresh(number) {
    const sequence = sequences.get(number);
    const cell = executorCells.get(number);
    if (cell && sequence) {
      cell.cell.classList.add('is-assigned');
      cell.name.textContent = sequence.name;
      cell.cue.textContent = sequence.current >= 0 ? `Cue ${sequence.cues[sequence.current].id}` : 'Cue —';
    }
    const active = sequences.get(selected);
    if (active) renderSequence(active.name, active.cues, active.current);
  }
  function go(number, direction) {
    const sequence = sequences.get(number);
    if (!sequence || !sequence.cues.length) return;
    const last = sequence.cues.length - 1;
    sequence.current = direction > 0
      ? (sequence.current >= last ? 0 : sequence.current + 1)
      : Math.max(sequence.current - 1, 0);
    refresh(number);
  }

  return {
    typeKey(id) {
      if (id in KEY_TEXT) { setText(text() + KEY_TEXT[id]); return; }
      if (id === 'please') { execute(text()); return; }
      if (id === 'clear' || id === 'esc') { setText(''); if (id === 'clear') addHistory('Clear'); return; }
      if (id === 'oops') setText(text().trimEnd().split(' ').slice(0, -1).join(' '));
    },
    executorKey(number) {
      const pending = text().trim();
      if (pending.startsWith('Store')) {
        if (!sequences.has(number)) sequences.set(number, { name: `Seq ${sequences.size + 1}`, cues: [{ id: '1', name: 'Cue 1', fade: '0' }], current: -1 });
        execute(`Store Executor ${number}`);
        refresh(number);
        return;
      }
      if (pending.startsWith('Select')) {
        execute(`Select Executor ${number}`);
        if (sequences.has(number)) selected = number;
        refresh(number);
        return;
      }
      go(number, 1);
    },
    masterKey(id) {
      if (id === 'go-plus') go(selected, 1);
      if (id === 'go-minus') go(selected, -1);
    },
    init: () => refresh(selected)
  };
}

/**
 * @param {HTMLElement} content  Element in Designgröße (wird skaliert)
 * @returns {{ windowLayer: HTMLElement }}
 */
export function buildGrandMA3Light(content) {
  content.classList.add('ma3-console');
  content.style.width = `${CONSOLE.width}px`;
  const screens = createScreens();
  const faders = new Map();
  content.append(
    ...createWing(),
    ...createDeck(),
    ...screens.nodes,
    ...createExecutors(faders),
    ...createMaster(),
    ...createDualEncoders(),
    ...createTopRight(),
    ...createKeyBlocks(),
    ...createXkeys(),
    createLevelWheel()
  );
  const playback = createPlayback(screens);
  playback.init();
  content.addEventListener('click', (event) => {
    const node = event.target.closest('[data-control]');
    if (!node) return;
    if (node.dataset.executor) playback.executorKey(Number(node.dataset.executor));
    else if (node.dataset.master) playback.masterKey(node.dataset.master);
    // Ist ein Fenster (Pop-up) offen, gehen Zahlenfeld-Eingaben in dessen Feld, nicht in die Befehlszeile.
    else if (node.dataset.control.startsWith('ma3-key-') && screens.windowLayer.hidden) playback.typeKey(node.dataset.control.replace('ma3-key-', ''));
  });
  return { windowLayer: screens.windowLayer };
}
