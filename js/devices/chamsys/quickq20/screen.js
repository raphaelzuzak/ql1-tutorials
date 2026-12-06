/**
 * quickq20/screen.js – Grundansicht des QuickQ-Touchscreens (Home/Layout).
 *
 * Aufbau laut QuickQ-Handbuch v13, "QuickQ Screen User Interface":
 *  - oben die 3 Navigationssymbole: Back, Home, Main Menu
 *  - blaue Leiste: Navigation + Clear, Record, Action
 *  - Fensterreiter Intensity, Position, Colour, Beam; Fenstertitel
 *  - Ablage für gepatchte Fixtures (zwischen dünnen orangen Linien)
 *  - Layout-Bereich mit Fixture-Symbolen
 *  - Playback-Vorschauen, eine pro Playback-Fader (zwischen dicken orangen Linien)
 * Darüber liegt die Fensterebene für Menü, Patch und Cue-Liste.
 */
// UNSICHER: Schematische Nachbildung, keine Bildschirmkopie. Symbole als
// Unicode-Zeichen, Farben an Produktfotos angelehnt.
import { SCREEN } from './config.js';
import { el, place } from '../../../dom.js';

const NAV_ICONS = [
  { id: 'back', label: '↩', aria: 'Back' },
  { id: 'home', label: '⌂', aria: 'Home' },
  { id: 'menu', label: '☰', aria: 'Main Menu' }
];
const BAR_ACTIONS = [
  { id: 'clear', label: 'Clear' },
  { id: 'record', label: 'Record' },
  { id: 'action', label: 'Action' }
];
const TABS = ['Intensity', 'Position', 'Colour', 'Beam'];
/** Demo-Inhalt der Playback-Vorschauen (Playback 1 mit drei Cues). */
const DEMO_PREVIEWS = { 1: ['Cue 1', 'Cue 2', 'Cue 3'] };

function screenButton(className, label, control, aria) {
  const button = el('button', className, label);
  button.type = 'button';
  button.dataset.control = control;
  button.setAttribute('aria-label', aria ?? label);
  return button;
}

/** @returns {{ element: HTMLElement, windowLayer: HTMLElement }} */
export function createQuickQScreen() {
  const S = SCREEN;
  const screen = el('div', 'cs-screen cq-screen');
  place(screen, S.x, S.y, S.width, S.height);
  screen.style.fontSize = `${S.fontSize}px`;
  screen.style.setProperty('--cq-pad', `${S.padding}px`);
  screen.style.setProperty('--cq-gap', `${S.buttonGap}px`);
  screen.style.setProperty('--cq-small', `${S.smallFontSize}px`);

  // Navigationssymbole über der blauen Leiste.
  const nav = el('div', 'cq-screen__nav');
  place(nav, 0, 0, S.width, S.navHeight);
  NAV_ICONS.forEach(({ id, label, aria }) => {
    const icon = screenButton('cq-icon', label, `qq20-screen-nav-${id}`, aria);
    icon.style.width = `${S.iconWidth}px`;
    nav.append(icon);
  });

  // Blaue Leiste: Navigation links, Clear/Record/Action rechts.
  const bar = el('div', 'cq-screen__bar');
  place(bar, 0, S.barY, S.width, S.barHeight);
  const barNav = el('div', 'cq-screen__group');
  NAV_ICONS.forEach(({ id, label, aria }) => {
    const icon = screenButton('cq-btn cq-btn--icon', label, `qq20-screen-${id}`, aria);
    icon.style.width = `${S.iconWidth}px`;
    barNav.append(icon);
  });
  const barActions = el('div', 'cq-screen__group');
  BAR_ACTIONS.forEach(({ id, label }) => {
    const button = screenButton(`cq-btn cq-btn--${id}`, label, `qq20-screen-${id}`);
    button.style.width = `${S.buttonWidth}px`;
    barActions.append(button);
  });
  bar.append(barNav, barActions);

  // Reiter + Fenstertitel.
  const tabs = el('div', 'cq-screen__tabs');
  place(tabs, 0, S.tabsY, S.width, S.tabsHeight);
  TABS.forEach((tab) => tabs.append(screenButton('cq-tab', tab, `qq20-screen-tab-${tab.toLowerCase()}`)));
  tabs.append(el('span', 'cq-screen__title', 'Layout'));

  // Ablage gepatchter Fixtures (Fixtures | Groups).
  const holding = el('div', 'cq-screen__holding');
  place(holding, 0, S.holdingY, S.width, S.holdingHeight);
  const groupsChip = el('span', 'cq-chip', 'Groups');
  groupsChip.dataset.control = 'qq20-screen-groups';
  holding.append(el('span', 'cq-chip is-active', 'Fixtures'), groupsChip);

  // Layout-Bereich mit Demo-Fixtures im Raster.
  const layout = el('div', 'cq-screen__layout');
  place(layout, 0, S.layoutY, S.width, S.layoutHeight);
  const gridWidth = S.layoutColumns * S.layoutFixtureWidth + (S.layoutColumns - 1) * S.layoutGapX;
  const gridHeight = S.layoutRows * S.layoutFixtureHeight + (S.layoutRows - 1) * S.layoutGapY;
  const startX = (S.width - gridWidth) / 2;
  const startY = (S.layoutHeight - gridHeight) / 2;
  for (let row = 0; row < S.layoutRows; row++) {
    for (let column = 0; column < S.layoutColumns; column++) {
      const number = row * S.layoutColumns + column + 1;
      const fixture = el('span', 'cq-fixture', String(number));
      place(fixture,
        startX + column * (S.layoutFixtureWidth + S.layoutGapX),
        startY + row * (S.layoutFixtureHeight + S.layoutGapY),
        S.layoutFixtureWidth, S.layoutFixtureHeight);
      layout.append(fixture);
    }
  }

  // Playback-Vorschauen (eine pro Playback-Fader).
  const previews = el('div', 'cq-screen__previews');
  place(previews, 0, S.previewY, S.width, S.previewHeight);
  for (let number = 1; number <= S.previewCount; number++) {
    const preview = screenButton('cq-preview', '', `qq20-screen-preview-${number}`, `Playback-Vorschau ${number}`);
    preview.append(el('span', 'cq-preview__title', `PB ${number}`));
    const cues = DEMO_PREVIEWS[number] ?? [];
    for (let index = 0; index < S.previewCuesShown; index++) {
      preview.append(el('span', `cq-preview__cue${cues[index] ? '' : ' is-empty'}`, cues[index] ?? '–'));
    }
    previews.append(preview);
  }

  const windowLayer = el('div', 'cs-window-layer cq-window-layer');
  place(windowLayer, 0, S.windowY, S.width, S.height - S.windowY);
  windowLayer.hidden = true;

  screen.append(nav, bar, tabs, holding, layout, previews, windowLayer);

  // "Record" schattiert die Ziele rot (Handbuch: "QuickQ will indicate where you
  // can record a cue to with a red shading"); "Clear" hebt das auf.
  screen.querySelector('[data-control="qq20-screen-record"]').addEventListener('click', () => screen.classList.add('is-recording'));
  screen.querySelector('[data-control="qq20-screen-clear"]').addEventListener('click', () => screen.classList.remove('is-recording'));
  previews.addEventListener('click', (event) => {
    if (event.target.closest('.cq-preview')) screen.classList.remove('is-recording');
  });

  return { element: screen, windowLayer };
}
