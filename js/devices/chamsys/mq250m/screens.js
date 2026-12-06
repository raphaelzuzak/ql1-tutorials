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
 */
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

const btn = (control, label, extra = '') => `<button type="button" class="cs-win__btn ${extra}" data-control="${control}">${label}</button>`;
const soft = (buttons) => `<div class="cs-win__soft">${buttons.map(([control, label, extra]) => (control ? btn(control, label, `is-soft ${extra ?? ''}`) : `<span class="cs-win__btn is-soft is-disabled">${label}</span>`)).join('')}</div>`;

function list(items, selected, control) {
  return `<div class="cs-win__grid mq-choose">${items.map((item) => (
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
  }
};
