/**
 * quickq20/screens.js – Fenster des QuickQ-Touchscreens für die Tutorials.
 *
 * Quellen (QuickQ-Handbuch v13, docs.chamsys.co.uk/quickq/13.0/):
 *  - "Setting Up Your Show → Patching Step by Step" (Main Menu → Patch, "+",
 *    Find/Quick, Manufacturer/Fixture/Mode, Universe, Start Address,
 *    Anzahl, Patch-Taste unten rechts)
 *  - "Recording Items with QuickQ → Playing Back a Cue Stack" (Cue-Liste,
 *    laufender Cue grün umrandet, Go To Cue, "change to cue stack")
 *  - "Recording Items with QuickQ → Recording a Palette" (Colour-Fenster mit
 *    Paletten, grünes +) und "Recording a Cue → Recording a cue on a Playback"
 *  - "Control Fixtures with Recorded Cues": Action-Menü → Release All
 *  - "File Management → Saving Your Show" (Main Menu → Files → Save Show)
 * Jedes antippbare Feld hat eine data-control-ID (Register: targets.js).
 */
// UNSICHER: Schematische Fenster nach Handbuchtext, keine Bildschirmkopie.
// Menüeinträge außer "Patch" und "Files" sind angenommen.

const MENU_ITEMS = ['Patch', 'Files', 'Settings', 'Groups', 'Effects', 'Cue Stacks', 'Network', 'Help'];

/** Demo-Inhalt der Fixture-Bibliothek (Auszug). */
const LIBRARY = {
  manufacturers: ['Ayrton', 'Chauvet Professional', 'Clay Paky', 'Generic', 'Martin'],
  fixtures: ['Maverick Force 1 Spot', 'Maverick Force X Spot', 'Maverick MK3 Wash', 'Rogue R2 Wash'],
  modes: ['22 Channel', '29 Channel', '31 Channel']
};

/** Farbpaletten im Colour-Fenster (Auszug; Farbwert nur für die Kachel). */
const COLOUR_PALETTES = [
  { name: 'Open White', color: '#f4f4f0' },
  { name: 'Red', color: '#e0252b' },
  { name: 'Amber', color: '#f5a623' },
  { name: 'Green', color: '#2fbf5a' },
  { name: 'Cyan', color: '#29d3ff' },
  { name: 'Blue', color: '#2f5bff' },
  { name: 'Magenta', color: '#d52fb0' }
];
/** Die neu aufgenommene Palette (Farbe passt zum HUE-Beispiel im Tutorial). */
const NEW_PALETTE = { name: 'Colour 8', color: '#8a3cff' };

/** Einträge von Main Menu → Files (QuickQ-Handbuch, "File Management"). */
const FILES_ITEMS = [
  { id: 'save', label: 'Save Show' },
  { id: 'save-as', label: 'Save Show As' },
  { id: 'load', label: 'Load Show' },
  { id: 'backup', label: 'Backup Show to USB' },
  { id: 'manager', label: 'File Manager' }
];

const DEMO_CUES = [
  { number: 1, name: 'Opener', fade: '3s' },
  { number: 2, name: 'Szene 2', fade: '3s' },
  { number: 3, name: 'Blackout', fade: '5s' }
];

const btn = (control, label, extra = '') => `<button type="button" class="cs-win__btn ${extra}" data-control="${control}">${label}</button>`;

/** Bibliotheksliste; ein gewählter Eintrag, der nicht in der Liste steht (z. B. aus einem geräteübergreifenden Tutorial), wird angehängt. */
const withSelected = (items, selected) => (selected && !items.includes(selected) ? [...items, selected] : items);

function list(title, items, selected, controlFor) {
  return `<div class="cs-win__list"><div class="cs-win__list-title">${title}</div>${withSelected(items, selected).map((item) => (
    item === selected
      ? btn(controlFor, item, 'is-selected')
      : `<span class="cs-win__item">${item}</span>`
  )).join('')}</div>`;
}

export const SCREENS = {
  menu: {
    title: 'Main Menu',
    render: () => `<div class="cs-win__grid cq-menu">${MENU_ITEMS.map((item) => btn(`qq20-menu-${item.toLowerCase().replace(/\s+/g, '-')}`, item, 'is-tile')).join('')}</div>`
  },

  patch: {
    title: 'Patch',
    render: ({ patched = false, quantity = 0, fixture = '', mode = '', universe = 1, address = 1, channels = 0 }) => {
      const rows = patched
        ? Array.from({ length: quantity }, (_, index) => `<div class="cs-win__row"><span>${index + 1}</span><span>${fixture}</span><span>${mode}</span><span>${universe}-${address + index * channels}</span></div>`).join('')
        : '<div class="cs-win__hint">Noch keine Fixtures gepatcht.</div>';
      return `<div class="cs-win__toolbar">${btn('qq20-patch-rdm', 'RDM Auto Patch')}${btn('qq20-patch-unpatch', 'Unpatch')}</div>
        <div class="cs-win__table"><div class="cs-win__row is-head"><span>Nr.</span><span>Fixture</span><span>Mode</span><span>Adresse</span></div>${rows}</div>
        <div class="cs-win__footer">${btn('qq20-patch-add', '+', 'is-primary is-round')}</div>`;
    }
  },

  'patch-add': {
    title: 'Patch – Fixtures hinzufügen',
    render: ({ search, manufacturer, fixture, mode, universe, address, quantity }) => `
      <div class="cs-win__toolbar">${btn('qq20-patch-view-quick', 'Quick')}${btn('qq20-patch-view-find', 'Find Fixtures', 'is-active')}
        <button type="button" class="cs-win__input" data-control="qq20-patch-search">🔍 ${search}</button></div>
      <div class="cs-win__columns">
        ${list('Manufacturer', LIBRARY.manufacturers, manufacturer, 'qq20-patch-manufacturer')}
        ${list('Fixture', LIBRARY.fixtures, fixture, 'qq20-patch-fixture')}
        ${list('Mode', LIBRARY.modes, mode, 'qq20-patch-mode')}
      </div>
      <div class="cs-win__fields">
        <label>Universe ${btn('qq20-patch-universe', universe, 'is-field')}</label>
        <label>Start Address ${btn('qq20-patch-address', address, 'is-field')}</label>
        <label>Anzahl ${btn('qq20-patch-quantity', quantity, 'is-field')}</label>
        ${btn('qq20-patch-confirm', 'Patch', 'is-primary')}
      </div>`
  },

  cuestack: {
    title: 'Cue Stack',
    render: ({ playback }) => `
      <div class="cs-win__toolbar"><span class="cs-win__hint">Playback ${playback}</span>${btn('qq20-cuestack-goto', 'Go To Cue')}${btn('qq20-cuestack-release', 'Release')}</div>
      <div class="cs-win__table">
        <div class="cs-win__row is-head"><span>Cue</span><span>Name</span><span>Fade</span><span>Comment</span></div>
        ${DEMO_CUES.map((cue, index) => `<div class="cs-win__row${index === 0 ? ' is-running' : ''}"${index === 0 ? ' data-control="qq20-cuestack-running"' : ''}><span>${cue.number}</span><span>${cue.name}</span><span class="cs-win__fade">${cue.fade}</span><span></span></div>`).join('')}
      </div>
      <div class="cs-win__footer">${btn('qq20-cuestack-change', 'Change to Cue Stack')}${btn('qq20-cuestack-go', 'GO', 'is-go')}</div>`
  },

  colour: {
    title: 'Colour',
    render: ({ saved = false }) => `
      <div class="cs-win__toolbar"><span class="cs-win__hint">Colour-Paletten (nach „Record“ auf das grüne + tippen)</span></div>
      <div class="cs-win__grid cq-palettes">
        ${COLOUR_PALETTES.map((palette) => `<span class="cs-win__item is-tile cs-swatch" style="--swatch:${palette.color}">${palette.name}</span>`).join('')}
        ${saved ? `<button type="button" class="cs-win__btn is-tile is-selected cs-swatch" style="--swatch:${NEW_PALETTE.color}" data-control="qq20-palette-saved">${NEW_PALETTE.name}</button>` : ''}
        ${btn('qq20-palette-add', '+', 'is-primary is-tile')}
      </div>`
  },

  action: {
    title: 'Action',
    render: () => `<div class="cs-win__grid cq-menu">${btn('qq20-action-release-all', 'Release All', 'is-tile')}</div>
      <div class="cs-win__hint">Gibt alle Cues frei. Direkt gewählte (captured) Fixtures bleiben, bis Clear gedrückt wird.</div>`
  },

  files: {
    title: 'Files',
    render: ({ saved = false }) => `<div class="cs-win__grid cq-menu">${FILES_ITEMS.map((item) => btn(`qq20-files-${item.id}`, item.label, 'is-tile')).join('')}</div>
      ${saved ? '<div class="cs-win__prompt">✓ Show gespeichert.</div>' : '<div class="cs-win__hint">Speichere regelmäßig und immer vor großen Änderungen.</div>'}`
  }
};
