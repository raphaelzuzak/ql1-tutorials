/**
 * mq250m/screen.js – Grundansicht des 15″-Touchscreens (MagicQ-Oberfläche)
 * und des 5″-Attribut-Displays.
 *
 * MagicQ-Fenster haben oben eine Zeile Soft-Buttons (z. B. VIEW HEADS,
 * CHOOSE HEAD), links die Fensterwahl und unten die Statuszeile mit der
 * Befehlszeile (Eingaben über das Keypad, MagicQ-Handbuch "Quick Start").
 * Grundansicht hier: Group-Fenster links, Execute-Fenster rechts (Foto).
 */
// UNSICHER: Schematische Nachbildung nach Produktfoto und Handbuch, keine
// Bildschirmkopie. Inhalte (Gruppennamen, Execute-Zellen) sind Demo-Werte.
import { SCREEN, HOUSING_PARTS } from './config.js';
import { el, place } from '../../../dom.js';

const SOFT_BUTTONS = ['VIEW GROUPS', 'VIEW HEADS', 'VIEW ELEMENTS', 'ALL', 'ODD', 'EVEN', 'RECORD GROUP', 'SET'];
const TOOLBAR = ['GRP', 'POS', 'COL', 'BEAM', 'PROG', 'OUT', 'EXEC'];
export const DEMO_GROUPS = ['All Spots', 'All Washes', 'Front', 'Back', 'Side L', 'Side R'];
const ATTRIBUTES = ['Pan', 'Tilt', 'Zoom', 'Focus', 'Dimmer', 'Shutter', 'Colour', 'Gobo'];

/**
 * @returns {{ element: HTMLElement, windowLayer: HTMLElement, commandLine: { type: (text: string) => void, enter: () => void } }}
 */
export function createMagicQScreen() {
  const S = SCREEN;
  const screen = el('div', 'cs-screen mq-screen');
  place(screen, S.x, S.y, S.width, S.height);
  screen.style.fontSize = `${S.fontSize}px`;
  screen.style.setProperty('--mq-pad', `${S.padding}px`);
  screen.style.setProperty('--mq-gap', `${S.gap}px`);
  screen.style.setProperty('--mq-small', `${S.smallFontSize}px`);

  const toolbar = el('div', 'mq-screen__toolbar');
  place(toolbar, 0, 0, S.toolbarWidth, S.height - S.statusHeight);
  TOOLBAR.slice(0, S.toolbarItems).forEach((item) => toolbar.append(el('span', 'mq-tool', item)));

  const mainWidth = S.width - S.toolbarWidth;
  const soft = el('div', 'mq-screen__soft');
  place(soft, S.toolbarWidth, 0, mainWidth, S.softRowHeight);
  SOFT_BUTTONS.slice(0, S.softButtons).forEach((label, index) => {
    const button = el('button', `mq-soft${index === 0 ? ' is-active' : ''}`, label);
    button.type = 'button';
    button.dataset.control = `mq-screen-soft-${index + 1}`;
    soft.append(button);
  });

  const bodyHeight = S.height - S.softRowHeight - S.statusHeight;
  const half = mainWidth / 2;
  const group = el('div', 'mq-pane');
  place(group, S.toolbarWidth, S.softRowHeight, half, bodyHeight);
  group.append(el('div', 'mq-pane__title', 'GROUP'));
  const groupGrid = el('div', 'mq-pane__grid');
  groupGrid.style.gridTemplateColumns = `repeat(${S.groupColumns}, 1fr)`;
  for (let index = 0; index < S.groupColumns * S.groupRows; index++) {
    groupGrid.append(el('span', `mq-cell${DEMO_GROUPS[index] ? ' is-filled' : ''}`, DEMO_GROUPS[index] ?? ''));
  }
  group.append(groupGrid);

  const execute = el('div', 'mq-pane');
  place(execute, S.toolbarWidth + half, S.softRowHeight, half, bodyHeight);
  execute.append(el('div', 'mq-pane__title', 'EXECUTE (Page 1)'));
  const executeGrid = el('div', 'mq-pane__grid');
  executeGrid.style.gridTemplateColumns = `repeat(${S.executeColumns}, 1fr)`;
  for (let index = 0; index < S.executeColumns * S.executeRows; index++) {
    executeGrid.append(el('span', 'mq-cell is-exec', ''));
  }
  execute.append(executeGrid);

  // Statuszeile mit Befehlszeile.
  const status = el('div', 'mq-screen__status');
  place(status, 0, S.height - S.statusHeight, S.width, S.statusHeight);
  const command = el('div', 'mq-cmd');
  command.dataset.control = 'mq-screen-cmdline';
  const commandText = el('span', 'mq-cmd__text', '');
  command.append(el('span', 'mq-cmd__prompt', '>'), commandText);
  status.append(command, el('span', 'mq-status-cell', 'No selected heads'), el('span', 'mq-status-cell', 'Selection Normal'));

  const windowLayer = el('div', 'cs-window-layer mq-window-layer');
  place(windowLayer, 0, 0, S.width, S.height - S.statusHeight);
  windowLayer.hidden = true;

  screen.append(toolbar, soft, group, execute, status, windowLayer);

  let committed = false;
  const commandLine = {
    type(text) {
      if (committed) { commandText.textContent = ''; committed = false; }
      commandText.textContent += text;
    },
    enter() {
      commandText.textContent = commandText.textContent ? `${commandText.textContent} ✓` : '';
      committed = true;
    },
    backspace() {
      commandText.textContent = commandText.textContent.slice(0, -1);
    }
  };
  return { element: screen, windowLayer, commandLine };
}

/** 5″-Attribut-Display mit Encoder-Beschriftungen. */
export function createAttributeDisplay() {
  const D = HOUSING_PARTS.attributeDisplay;
  const display = el('div', 'mq-attr');
  place(display, D.x, D.y, D.width, D.height);
  display.style.borderRadius = `${D.radius}px`;
  display.style.fontSize = `${D.fontSize}px`;
  display.style.gridTemplateColumns = `repeat(${D.columns}, 1fr)`;
  display.dataset.control = 'mq-attribute-display';
  ATTRIBUTES.slice(0, D.columns * D.rows).forEach((name) => {
    const cell = el('span', 'mq-attr__cell');
    cell.append(el('b', '', name), el('span', '', '—'));
    display.append(cell);
  });
  return display;
}
