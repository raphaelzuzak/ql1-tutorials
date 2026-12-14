/**
 * tutorials/crossDevice/ql1Setup.js – Zusätzliche QL1-Touchscreen-Fenster und
 * Highlight-Ziele für die Setup-Tutorials (Dante, Clock). Werden beim Import
 * ins zentrale Register eingetragen (vorhandene Einträge bleiben unberührt).
 * Quelle: QL Owner's Manual, SETUP → WORD CLOCK/SLOT SETUP, MASTER CLOCK SELECT.
 */
// ANNAHME: Fenster schematisch (Tastenauswahl und -anordnung vereinfacht, keine Bildschirmfotos).
// ANNAHME: Die Taste heißt „WORD CLOCK/SLOT SETUP“ und liegt im SETUP-Fenster; die Quelle wird dort als MASTER CLOCK SELECT gewählt.
import { SCREENS } from '../screens.js';
import { TARGETS } from '../targets.js';

const button = (control, label, extra = '') => '<button type="button" class="tut-sw__btn ' + extra + '" data-control="' + control + '">' + label + '</button>';

/** MASTER CLOCK SELECT: Schlüssel → Anzeigename (Parameter clockSource wählt aus). */
export const CLOCK_SOURCES = { int48: 'INT 48k', int44: 'INT 44.1k', dante48: 'DANTE 48k', dante44: 'DANTE 44.1k' };

const SETUP_ITEMS = [['user-setup', 'USER SETUP'], ['save-load', 'SAVE/LOAD'], ['word-clock', 'WORD CLOCK/SLOT SETUP'], ['date-time', 'DATE/TIME'], ['network', 'NETWORK'], ['bus-setup', 'BUS SETUP']];

const setupWindow = () => '<div class="tut-sw__grid is-large" style="grid-template-columns: repeat(3, 1fr)">'
  + SETUP_ITEMS.map(([id, label]) => button('screen-setup-' + id, label)).join('') + '</div>';

function wordClockWindow(params = {}) {
  const selected = params.selected;
  const sources = Object.entries(CLOCK_SOURCES).map(([key, label]) => button('screen-wc-' + key, label, key === selected ? 'is-active' : '')).join('');
  const status = selected ? 'LOCKED · ' + CLOCK_SOURCES[selected] : 'MASTER CLOCK SELECT';
  return '<div class="tut-sw__row"><span class="tut-sw__hint">MASTER CLOCK SELECT</span></div>'
    + '<div class="tut-sw__grid" style="grid-template-columns: repeat(2, 1fr)">' + sources + '</div>'
    + '<div class="tut-sw__param tut-sw__field" data-control="screen-wc-status"><span>STATUS</span><b>' + status + '</b></div>';
}

export const CROSS_SCREENS = {
  'xd-setup': { title: 'SETUP', render: setupWindow },
  'xd-word-clock': { title: 'WORD CLOCK/SLOT SETUP', render: wordClockWindow }
};

/** Highlight-Ziele (Schema js/tutorials/targets.js); Feinjustierung dort per highlight. */
export const CROSS_TARGETS = {
  'xd-setup-word-clock': { control: 'screen-setup-word-clock', view: 'front', label: 'WORD CLOCK/SLOT SETUP (SETUP)' },
  'xd-wc-source': { control: 'screen-wc-{clockSource}', view: 'front', label: 'MASTER CLOCK SELECT: {clockLabel}' },
  'xd-wc-status': { control: 'screen-wc-status', view: 'front', label: 'Clock-Status (WORD CLOCK/SLOT SETUP)' }
};

Object.entries(CROSS_SCREENS).forEach(([id, screen]) => { if (!(id in SCREENS)) SCREENS[id] = screen; });
Object.entries(CROSS_TARGETS).forEach(([id, target]) => { if (!(id in TARGETS)) TARGETS[id] = target; });
