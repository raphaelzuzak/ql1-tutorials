/**
 * grandma3light/screen.js – Bildschirme des grandMA3 light:
 *  - Screen 1 (links): Control Bar, Fixture Sheet, View Bar, Encoder Bar und
 *    Befehlszeile; darüber die Fensterebene für Tutorial-Fenster (Menüs, Patch)
 *  - Screen 2 (rechts): Pools (Groups, Presets, Sequences)
 *  - Letterbox 9 (Executor-Beschriftung) und Letterbox 8 (Encoder-Bar)
 *  - Command Screen 7 (links, Befehlsverlauf) und 6 (rechts, Sequence Sheet)
 *
 * Aufteilung laut grandMA3 User Manual 2.5 ("Screen Allocation", "User
 * Interface": Command Line, Encoder Bar, View Bar, Pools, Playback Bar).
 */
// UNSICHER: Schematische Nachbildung, keine Bildschirmkopie. Inhalte
// (Fixtures, Pool-Namen, Cues) sind Demo-Werte; die Belegung der Command
// Screens 6/7 ist frei konfigurierbar und hier angenommen.
import { SCREENS, LETTERBOX, COMMAND_SCREENS, EXECUTORS } from './config.js';
import { COMMAND_LINE } from '../config.js';
import { el, place } from '../../../dom.js';

const VIEW_BAR = ['Fixt', 'Pools', 'Seq', 'Layout', 'Pos', 'Color', 'Beam', 'Off'];
const ENCODER_LABELS = ['Dimmer', 'Pan', 'Tilt', 'Zoom', 'Focus'];
const ATTRIBUTE_TABS = ['Dimmer', 'Position', 'Gobo', 'Color', 'Beam', 'Focus', 'Control'];
const POOLS = [
  { title: 'Groups', items: ['All', 'Spots', 'Washes', 'Front', 'Back', 'Odd', 'Even'] },
  { title: 'Presets', items: ['Open', 'Red', 'Blue', 'Center', 'Stage', 'Gobo 1'] },
  { title: 'Sequences', items: ['Seq 1', 'Seq 2'] }
];
const DEMO_CUES = [
  { id: '1', name: 'Opener', fade: '2' },
  { id: '2', name: 'Szene 2', fade: '3' },
  { id: '3', name: 'Szene 3', fade: '3' },
  { id: '4', name: 'Blackout', fade: '5' }
];

/** Gerahmter Bildschirm (Bezel + Sichtfläche). */
function screenBox(x, y, width, height, className, fontSize) {
  const screen = el('div', `cs-screen ma3-screen ${className}`);
  place(screen, x, y, width, height);
  screen.style.fontSize = `${fontSize}px`;
  screen.style.setProperty('--ma3-pad', `${SCREENS.padding}px`);
  screen.style.setProperty('--ma3-gap', `${SCREENS.gap}px`);
  screen.style.setProperty('--ma3-small', `${SCREENS.smallFontSize}px`);
  return screen;
}

/**
 * Screen 1 mit Befehlszeile und Fensterebene.
 * @returns {{ element: HTMLElement, windowLayer: HTMLElement, commandText: HTMLElement }}
 */
function createScreen1() {
  const S = SCREENS;
  const screen = screenBox(S.xs[0], S.y, S.width, S.height, 'ma3-screen--main', S.fontSize);
  screen.dataset.control = 'ma3-screen-1';
  const bar = el('div', 'ma3-bar');
  place(bar, 0, 0, S.width, S.barHeight);
  bar.append(el('span', 'ma3-bar__title', 'Screen 1 · Fixture Sheet'), el('span', 'ma3-bar__info', 'Page 1 · Sequence 1'));

  const mainHeight = S.height - S.barHeight - S.encoderBarHeight - S.commandHeight;
  const mainWidth = S.width - S.viewBarWidth;
  const sheet = el('div', 'ma3-sheet');
  place(sheet, 0, S.barHeight, mainWidth, mainHeight);
  sheet.style.gridTemplateColumns = `repeat(${S.sheetColumns}, 1fr)`;
  for (let index = 0; index < S.sheetColumns * S.sheetRows; index++) {
    const cell = el('span', 'ma3-sheet__cell');
    cell.append(el('b', '', String(index + 1)), el('span', '', '0%'));
    sheet.append(cell);
  }

  const viewBar = el('div', 'ma3-viewbar');
  place(viewBar, mainWidth, S.barHeight, S.viewBarWidth, mainHeight);
  VIEW_BAR.slice(0, S.viewBarItems).forEach((label, index) => viewBar.append(el('span', `ma3-view${index === 0 ? ' is-active' : ''}`, label)));

  const encoderBar = el('div', 'ma3-encbar');
  place(encoderBar, 0, S.barHeight + mainHeight, S.width, S.encoderBarHeight);
  ENCODER_LABELS.forEach((label) => {
    const cell = el('span', 'ma3-encbar__cell');
    cell.append(el('b', '', label), el('span', '', '—'));
    encoderBar.append(cell);
  });
  encoderBar.append(el('span', 'ma3-encbar__cell is-gm', 'GM 100%'));

  const command = el('div', 'ma3-cmd');
  place(command, 0, S.height - S.commandHeight, S.width, S.commandHeight);
  command.dataset.control = 'ma3-cmdline';
  const commandText = el('span', 'ma3-cmd__text', '');
  command.append(el('span', 'ma3-cmd__prompt', COMMAND_LINE.prompt), commandText);

  const windowLayer = el('div', 'cs-window-layer ma3-window-layer');
  place(windowLayer, 0, S.barHeight, S.width, S.height - S.barHeight - S.commandHeight);
  windowLayer.hidden = true;

  screen.append(bar, sheet, viewBar, encoderBar, command, windowLayer);
  return { element: screen, windowLayer, commandText };
}

/** Screen 2 mit Pools. */
function createScreen2() {
  const S = SCREENS;
  const screen = screenBox(S.xs[1], S.y, S.width, S.height, 'ma3-screen--pools', S.fontSize);
  screen.dataset.control = 'ma3-screen-2';
  const bar = el('div', 'ma3-bar');
  place(bar, 0, 0, S.width, S.barHeight);
  bar.append(el('span', 'ma3-bar__title', 'Screen 2 · Pools'));
  const body = el('div', 'ma3-pools');
  place(body, 0, S.barHeight, S.width, S.height - S.barHeight);
  POOLS.forEach((pool) => {
    const row = el('div', 'ma3-pool');
    row.style.gridTemplateColumns = `repeat(${S.poolColumns}, 1fr)`;
    row.append(el('span', 'ma3-pool__title', pool.title));
    for (let index = 0; index < S.poolColumns - 1; index++) {
      const name = pool.items[index];
      row.append(el('span', `ma3-pool__item${name ? ' is-filled' : ''}`, name ?? String(index + 1)));
    }
    body.append(row);
  });
  screen.append(bar, body);
  return screen;
}

/** Letterbox 9: Beschriftung der 15 Executor-Spalten (Playback Bar). */
function createExecutorLetterbox() {
  const L = LETTERBOX;
  const box = screenBox(L.executor.x, L.y, L.width, L.height, 'ma3-letterbox', L.fontSize);
  box.dataset.control = 'ma3-letterbox-exec';
  const columns = EXECUTORS.columnsPerSection * EXECUTORS.sections;
  box.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
  const cells = new Map();
  for (let column = 1; column <= columns; column++) {
    const cell = el('span', 'ma3-lb__cell');
    const name = el('b', '', column === 1 ? 'Seq 1' : '');
    cell.append(el('span', 'ma3-lb__num', String(200 + column)), name, el('span', 'ma3-lb__cue', column === 1 ? 'Cue —' : ''));
    if (column === 1) cell.classList.add('is-assigned');
    box.append(cell);
    cells.set(200 + column, { cell, name, cue: cell.lastChild });
  }
  return { element: box, cells };
}

/** Letterbox 8: Encoder-Bar mit Attribut-Reitern. */
function createEncoderLetterbox() {
  const L = LETTERBOX;
  const box = screenBox(L.encoder.x, L.y, L.width, L.height, 'ma3-letterbox ma3-letterbox--enc', L.fontSize);
  box.dataset.control = 'ma3-letterbox-enc';
  const tabs = el('div', 'ma3-lb__tabs');
  ATTRIBUTE_TABS.forEach((tab, index) => tabs.append(el('span', `ma3-lb__tab${index === 0 ? ' is-active' : ''}`, tab)));
  const encoders = el('div', 'ma3-lb__encoders');
  ENCODER_LABELS.forEach((label) => {
    const cell = el('span', 'ma3-lb__enc');
    cell.append(el('b', '', label), el('span', '', '—'));
    encoders.append(cell);
  });
  box.append(tabs, encoders);
  return box;
}

/** Command Screen 7 (links): Befehlsverlauf. */
function createHistoryScreen() {
  const C = COMMAND_SCREENS;
  const box = screenBox(C.left.x, C.y, C.width, C.height, 'ma3-cmdscreen', C.fontSize);
  box.dataset.control = 'ma3-cmdscreen-left';
  box.append(el('div', 'ma3-cmdscreen__title', 'Command Line History'));
  const list = el('div', 'ma3-history');
  box.append(list);
  return { element: box, list };
}

/** Command Screen 6 (rechts): Sequence Sheet der gewählten Sequenz. */
function createSequenceScreen() {
  const C = COMMAND_SCREENS;
  const box = screenBox(C.right.x, C.y, C.width, C.height, 'ma3-cmdscreen', C.fontSize);
  box.dataset.control = 'ma3-cmdscreen-right';
  const title = el('div', 'ma3-cmdscreen__title', '');
  const table = el('div', 'ma3-seq');
  box.append(title, table);
  /**
   * @param {string} name  Name der gewählten Sequenz
   * @param {Array<{ id: string, name: string, fade: string }>} cues
   * @param {number} current  Index des aktiven Cues (−1 = keiner)
   */
  function render(name, cues, current) {
    title.textContent = `Sequence Sheet · ${name}`;
    table.innerHTML = '';
    const head = el('div', 'ma3-seq__row is-head');
    ['Cue', 'Name', 'Fade'].forEach((text) => head.append(el('span', '', text)));
    table.append(head);
    cues.forEach((cue, index) => {
      const row = el('div', `ma3-seq__row${index === current ? ' is-running' : ''}`);
      if (index === current) row.dataset.control = 'ma3-seq-current';
      [cue.id, cue.name, cue.fade].forEach((text) => row.append(el('span', '', text)));
      table.append(row);
    });
    if (!cues.length) table.append(el('div', 'ma3-seq__empty', 'Keine Cues'));
  }
  return { element: box, render };
}

/**
 * Baut alle Bildschirme.
 * @returns {{ nodes: HTMLElement[], windowLayer: HTMLElement, commandText: HTMLElement,
 *             historyList: HTMLElement, executorCells: Map<number, Object>,
 *             renderSequence: (name: string, cues: Array<Object>, current: number) => void }}
 */
export function createScreens() {
  const screen1 = createScreen1();
  const executor = createExecutorLetterbox();
  const history = createHistoryScreen();
  const sequence = createSequenceScreen();
  return {
    nodes: [screen1.element, createScreen2(), executor.element, createEncoderLetterbox(), history.element, sequence.element],
    windowLayer: screen1.windowLayer,
    commandText: screen1.commandText,
    historyList: history.list,
    executorCells: executor.cells,
    renderSequence: sequence.render
  };
}

export { DEMO_CUES };
