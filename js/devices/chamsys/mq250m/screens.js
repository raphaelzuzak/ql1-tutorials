/**
 * mq250m/screens.js – MagicQ-Fenster für die Tutorials (Patch, Choose Head,
 * Cue Stack). Jedes Fenster hat oben die Soft-Button-Zeile.
 *
 * Quellen: MagicQ-Handbuch (docs.chamsys.co.uk/magicq/1.9.9.x/manual/),
 *  - quick_start.html "Patching": Patch-Fenster mit VIEW HEADS/VIEW CHANS/
 *    VIEW DMX/VIEW VIS, Soft-Buttons CHOOSE HEAD, CHOOSE DIM/MEDIA, PATCH IT,
 *    TEST MODE; Eingabe "Anzahl @ Universe - Adresse"
 *  - quick_start.html "Recording a Cue Stack" und playback.html (Cue-Stack-
 *    Fenster, Cue Timing / Chase Timing)
 *  - palletes.html / quick_start.html "Recording a Palette": Colour-Fenster mit
 *    Soft-Buttons Col Norm/CMY/RGB/HSI/Mix und Paletteneinträgen
 *  - quick_start.html "Recording a Group": Group-Fenster, VIEW GROUPS
 *  - quick_start.html "Setting Levels for Dimmers": Intensity-Fenster (INT) mit
 *    View Palettes/Prog/Preset/Masters
 *  - quick_start.html / system_management.html "Saving the Show": Setup-Fenster,
 *    SAVE SHOW
 */
import { SCREEN } from './config.js';
import { DEMO_GROUPS } from './screen.js';

// UNSICHER: Schematische Fenster; Spalten und Reihenfolge der Soft-Buttons
// sind nur so weit nachgebildet, wie es das Handbuch beschreibt.

const LIBRARY = {
  manufacturers: ['Ayrton', 'Chauvet Professional', 'Clay Paky', 'Generic', 'Martin', 'Robe'],
  fixtures: ['Maverick Force 1 Spot', 'Maverick Force X Spot', 'Maverick MK3 Wash', 'Rogue R2 Wash'],
  modes: ['22 Channel', '29 Channel', '31 Channel']
};

const DEMO_CUES = [
  { id: '1', name: 'Opener', fade: '3s' },
  { id: '2', name: 'Szene 2', fade: '3s' },
  { id: '3', name: 'Blackout', fade: '5s' }
];

/** Colour-Paletten (Auszug; Farbwert nur für die Kachel). */
const COLOUR_PALETTES = [
  { name: 'Open White', color: '#f4f4f0' },
  { name: 'Red', color: '#e0252b' },
  { name: 'Amber', color: '#f5a623' },
  { name: 'Green', color: '#2fbf5a' },
  { name: 'Cyan', color: '#29d3ff' },
  { name: 'Blue', color: '#2f5bff' },
  { name: 'Magenta', color: '#d52fb0' },
  { name: 'Lavender', color: '#b9a2ff' }
];
/** Name und Farbe des neu aufgenommenen Paletteneintrags. */
const NEW_PALETTE = { name: 'Violet', color: '#8a3cff' };
/** Anzahl der Zellen im Palettenraster. */
const PALETTE_CELLS = 12;

/** Name der neu aufgenommenen Gruppe. */
const NEW_GROUP_NAME = 'Heads 1-4';

/** Köpfe im Intensity-Fenster (View Prog). */
const INTENSITY_HEADS = 8;

const btn = (control, label, extra = '') => `<button type="button" class="cs-win__btn ${extra}" data-control="${control}">${label}</button>`;
const soft = (buttons) => `<div class="cs-win__soft">${buttons.map(([control, label, extra]) => (control ? btn(control, label, `is-soft ${extra ?? ''}`) : `<span class="cs-win__btn is-soft is-disabled">${label}</span>`)).join('')}</div>`;

/** Bibliotheksliste; ein gewählter Eintrag, der nicht in der Liste steht (z. B. aus einem geräteübergreifenden Tutorial), wird angehängt. */
const withSelected = (items, selected) => (selected && !items.includes(selected) ? [...items, selected] : items);

function list(items, selected, control) {
  return `<div class="cs-win__grid mq-choose">${withSelected(items, selected).map((item) => (
    item === selected ? btn(control, item, 'is-selected is-tile') : `<span class="cs-win__item is-tile">${item}</span>`
  )).join('')}</div>`;
}

export const SCREENS = {
  patch: {
    title: 'PATCH – VIEW HEADS',
    render: ({ chosen = false, patched = false, fixture, mode, quantity, universe, address, channels }) => {
      const rows = patched
        ? Array.from({ length: quantity }, (_, index) => `<div class="cs-win__row"><span>${index + 1}</span><span>${fixture}</span><span>${mode}</span><span>${universe}-${address + index * channels}</span></div>`).join('')
        : '<div class="cs-win__hint">Keine Köpfe gepatcht.</div>';
      return `${soft([
        [null, 'VIEW HEADS', 'is-active'], [null, 'VIEW CHANS'], [null, 'VIEW DMX'], [null, 'VIEW VIS'],
        ['mq-patch-choose-head', 'CHOOSE HEAD'], ['mq-patch-choose-dim', 'CHOOSE DIM/MEDIA'],
        [chosen ? 'mq-patch-patch-it' : null, 'PATCH IT'], ['mq-patch-test', 'TEST MODE']
      ])}
      ${chosen ? `<div class="cs-win__hint">Gewählt: ${fixture} (${mode})</div>` : ''}
      <div class="cs-win__table"><div class="cs-win__row is-head"><span>Head</span><span>Name</span><span>Mode</span><span>DMX</span></div>${rows}</div>`;
    }
  },

  'choose-head': {
    title: 'CHOOSE HEAD',
    render: ({ manufacturer, fixture, step = 'manufacturer' }) => `${soft([[null, 'ALL'], [null, 'RECENT'], [null, 'NEW'], [null, 'CANCEL']])}
      <div class="cs-win__hint">${step === 'manufacturer' ? 'Hersteller wählen' : `${manufacturer} – Gerät wählen`}</div>
      ${step === 'manufacturer' ? list(LIBRARY.manufacturers, manufacturer, 'mq-choose-manufacturer') : list(LIBRARY.fixtures, fixture, 'mq-choose-fixture')}`
  },

  'choose-mode': {
    title: 'CHOOSE MODE',
    render: ({ fixture, mode }) => `${soft([[null, 'CANCEL']])}
      <div class="cs-win__hint">${fixture} – Modus wählen</div>
      ${list(LIBRARY.modes, mode, 'mq-choose-mode')}`
  },

  'patch-it': {
    title: 'PATCH IT',
    render: ({ fixture, mode, quantity, universe, address }) => `${soft([[null, 'VIEW HEADS', 'is-active'], [null, 'PATCH IT', 'is-active']])}
      <div class="cs-win__prompt">Anzahl Köpfe @ Universe - Adresse eingeben<br><b>${fixture} (${mode})</b></div>
      <div class="cs-win__hint">Beispiel: <b>${quantity} @ ${universe} - ${address}</b> und ENTER (Befehlszeile unten)</div>`
  },

  cuestack: {
    title: 'CUE STACK',
    render: ({ playback }) => `${soft([[null, 'VIEW CUES', 'is-active'], [null, 'VIEW OPTIONS'], [null, 'VIEW TIMES'], [null, 'CUE TIMING'], [null, 'CHASE TIMING'], [null, 'INSERT'], [null, 'GOTO CUE'], [null, 'RELEASE']])}
      <div class="cs-win__hint">Playback ${playback}</div>
      <div class="cs-win__table">
        <div class="cs-win__row is-head"><span>Cue</span><span>Name</span><span>Fade</span><span>Status</span></div>
        ${DEMO_CUES.map((cue, index) => `<div class="cs-win__row${index === 0 ? ' is-running' : ''}"${index === 0 ? ' data-control="mq-cuestack-current"' : ''}><span>${cue.id}</span><span>${cue.name}</span><span class="cs-win__fade">${cue.fade}</span><span>${index === 0 ? '▶' : ''}</span></div>`).join('')}
      </div>`
  },

  colour: {
    title: 'COLOUR',
    render: ({ palette, saved = false }) => {
      const cells = Array.from({ length: PALETTE_CELLS }, (_, index) => {
        const entry = COLOUR_PALETTES[index];
        const isTarget = index + 1 === palette;
        if (isTarget) {
          const label = saved ? NEW_PALETTE.name : '';
          const color = saved ? NEW_PALETTE.color : 'transparent';
          return `<button type="button" class="cs-win__btn is-tile cs-swatch${saved ? ' is-selected' : ''}" style="--swatch:${color}" data-control="mq-palette-entry-${palette}">${label}</button>`;
        }
        return entry
          ? `<span class="cs-win__item is-tile cs-swatch" style="--swatch:${entry.color}">${entry.name}</span>`
          : '<span class="cs-win__item is-tile is-empty"></span>';
      });
      return `${soft([[null, 'COL NORM'], [null, 'COL CMY'], [null, 'COL RGB'], [null, 'COL HSI'], [null, 'COL MIX'], [null, 'COLOUR PICKER']])}
        <div class="cs-win__hint">Paletteneinträge – nach RECORD den freien Eintrag antippen</div>
        <div class="cs-win__grid mq-palettes">${cells.join('')}</div>`;
    }
  },

  group: {
    title: 'GROUP',
    render: ({ groupSlot, saved = false, first, last }) => {
      const cells = Array.from({ length: SCREEN.groupColumns * SCREEN.groupRows }, (_, index) => {
        if (index + 1 === groupSlot) {
          return `<button type="button" class="cs-win__btn is-tile${saved ? ' is-selected' : ''}" data-control="mq-group-cell-${groupSlot}">${saved ? NEW_GROUP_NAME : ''}</button>`;
        }
        return DEMO_GROUPS[index]
          ? `<span class="cs-win__item is-tile">${DEMO_GROUPS[index]}</span>`
          : '<span class="cs-win__item is-tile is-empty"></span>';
      });
      return `${soft([['mq-group-view-groups', 'VIEW GROUPS', 'is-active'], [null, 'VIEW HEADS'], [null, 'VIEW ELEMENTS']])}
        <div class="cs-win__hint">${saved ? `Gruppe aufgenommen (Köpfe ${first}–${last}). Antippen wählt alle Köpfe der Gruppe.` : 'Gewählte Köpfe: Freien Gruppeneintrag nach RECORD antippen'}</div>
        <div class="cs-win__grid mq-groups" style="grid-template-columns:repeat(${SCREEN.groupColumns},1fr)">${cells.join('')}</div>`;
    }
  },

  intensity: {
    title: 'INTENSITY – VIEW PROG',
    render: ({ head, level, applied = false }) => `${soft([[null, 'VIEW PALETTES'], [null, 'VIEW PROG', 'is-active'], [null, 'VIEW PRESET'], [null, 'VIEW MASTERS'], [null, 'SQUARE OFF'], [null, 'ALL TO FULL'], [null, 'CLEAR']])}
      <div class="cs-win__hint">${applied ? `Kopf ${head} steht im Programmer auf ${level} %.` : 'Ein Fader je Kopf; ein Tipp in die Fader-Spur setzt den Pegel.'}</div>
      <div class="mq-ifaders">${Array.from({ length: INTENSITY_HEADS }, (_, index) => {
        const number = index + 1;
        const value = applied && number === head ? level : 0;
        return `<button type="button" class="mq-ifader${value ? ' is-active' : ''}" style="--level:${value}%" data-control="mq-int-fader-${number}" aria-label="Intensität Kopf ${number}"><span class="mq-ifader__bar"></span><span class="mq-ifader__label">${number}</span></button>`;
      }).join('')}</div>`
  },

  setup: {
    title: 'SETUP',
    render: () => `${soft([[null, 'NEW SHOW'], ['mq-setup-load-show', 'LOAD SHOW'], ['mq-setup-save-show', 'SAVE SHOW'], [null, 'CAL TOUCH'], [null, 'QUIT']])}
      <div class="cs-win__hint">Das Setup-Fenster zeigt an, wenn die Show länger als 10 Minuten nicht gespeichert (oder automatisch gesichert) wurde.</div>`
  },

  'save-show': {
    title: 'SAVE SHOW',
    render: ({ fileName, saved = false }) => `${soft([[null, 'NEW SHOW'], [null, 'LOAD SHOW'], [null, 'SAVE SHOW', 'is-active'], [null, 'CAL TOUCH'], [null, 'QUIT']])}
      <div class="cs-win__prompt">Dateiname eingeben<br><span class="cs-win__input mq-filename" data-control="mq-save-name">${fileName}.shw</span></div>
      ${saved ? `<div class="cs-win__prompt">✓ Show gespeichert als <b>${fileName}.shw</b></div>` : '<div class="cs-win__hint">Die Endung .shw setzt MagicQ automatisch. Bestätigen mit ENTER.</div>'}`
  },

  // Handbuch system_management.html "Loading Shows": LOAD SHOW im Setup-Fenster,
  // Rückfrage vor dem Laden (bestehende Programmierung wird ersetzt), .shw = gespeichert, .sbk = Auto-Backup.
  // UNSICHER: Soft-Button USB DRIVE in diesem Fenster (im Handbuch für den File Manager beschrieben).
  'load-show': {
    title: 'LOAD SHOW',
    render: ({ fileName = 'meine-show', usb = false, confirm = false, loaded = false }) => {
      const files = usb ? [fileName + '.shw', fileName + '.xhw'] : ['demo.shw', 'demo.sbk', 'probe.shw'];
      const rows = files.map((name) => (usb && name === fileName + '.shw'
        ? btn('mq-load-file', name, 'is-selected is-tile')
        : '<span class="cs-win__item is-tile">' + name + '</span>')).join('');
      let prompt = '<div class="cs-win__hint">' + (usb ? 'USB-Stick: Showdatei wählen.' : 'Interne Festplatte (show/). Für den Stick oben USB DRIVE wählen.') + '</div>';
      if (confirm && !loaded) prompt = '<div class="cs-win__prompt">Show laden? Die aktuelle Programmierung wird ersetzt. ENTER = Ja</div>';
      if (loaded) prompt = '<div class="cs-win__prompt">✓ ' + fileName + '.shw geladen</div>';
      return soft([[null, 'NEW SHOW'], [null, 'LOAD SHOW', 'is-active'], ['mq-load-usb', 'USB DRIVE', usb ? 'is-active' : ''], [null, 'SAVE SHOW']])
        + prompt + '<div class="cs-win__grid mq-choose">' + rows + '</div>';
    }
  }
};
