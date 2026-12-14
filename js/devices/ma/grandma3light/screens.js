/**
 * grandma3light/screens.js – Fenster/Pop-ups auf Screen 1 für die Tutorials.
 *
 * Quellen: grandMA3 User Manual 2.5 (help.malighting.com/grandMA3/2.5/HTML/),
 *  - patch_add_fixtures.html "Add Fixtures to the Show": Menu-Taste → Menu-
 *    Pop-up → Patch; Insert New Fixture; Select DMX Mode (Reiter Show/Library,
 *    Spalten Hersteller → Fixture → Mode, Select); Insert-New-Fixtures-Wizard
 *    (Name, Quantity, FID, Patch, Create !); Patch schließen → Save and Exit
 *  - qsg_cue_executor.html "Store Cues and Use Executors" (Sequence Sheet)
 */
// UNSICHER: Schematische Fenster; Anordnung, weitere Schaltflächen im
// Menü-Pop-up und Spalten des Patch-Rasters sind vereinfacht. Der Text des
// Abschluss-Pop-ups ist angenommen (Handbuch: "tap Save and Exit").

const LIBRARY = {
  manufacturers: ['Ayrton', 'Clay Paky', 'Generic', 'Martin', 'Robe', 'Vari-Lite'],
  fixtures: ['MegaPointe', 'Robin 600 LEDWash', 'Robin T1 Profile', 'Spiider'],
  modes: ['Mode 1 (Standard)', 'Mode 2 (Extended)', 'Mode 3 (Basic)']
};
const MENU_ITEMS = ['Patch', 'Settings', 'Backup', 'Network', 'Desk Lock', 'Programmer', 'Users', 'Off'];

const btn = (control, label, extra = '') => `<button type="button" class="cs-win__btn ${extra}" data-control="${control}">${label}</button>`;
const passive = (label, extra = '') => `<span class="cs-win__btn is-disabled ${extra}">${label}</span>`;

/** Bibliotheksliste; ein gewählter Eintrag, der nicht in der Liste steht (z. B. aus einem geräteübergreifenden Tutorial), wird angehängt. */
const withSelected = (items, selected) => (selected && !items.includes(selected) ? [...items, selected] : items);

/** Spalte der Bibliothek: gewählter Eintrag antippbar, Rest passiv. */
function column(title, items, selected, control, active) {
  return `<div class="cs-win__list"><div class="cs-win__list-title">${title}</div>${withSelected(items, selected).map((item) => (
    item === selected && active ? btn(control, item, 'is-selected') : `<span class="cs-win__item${item === selected ? ' is-chosen' : ''}">${item}</span>`
  )).join('')}</div>`;
}

function patchRows({ patched, fixture, mode, quantity, fid, universe, address, channels }) {
  if (!patched) return '<div class="cs-win__hint">Noch keine Fixtures – „New Fixture“ antippen.</div>';
  return Array.from({ length: quantity }, (_, index) => `<div class="cs-win__row ma3-patch-row"><span>${fid + index}</span><span>${fixture}</span><span>${mode}</span><span>${universe}.${String(address + index * channels).padStart(3, '0')}</span></div>`).join('');
}

export const SCREENS = {
  menu: {
    title: 'Menu',
    render: () => `<div class="cs-win__grid ma3-menu">${MENU_ITEMS.map((item) => (
      item === 'Patch' ? btn('ma3-menu-patch', item, 'is-tile') : passive(item, 'is-tile')
    )).join('')}</div>`
  },

  patch: {
    title: 'Patch – Stage 1',
    render: (params) => `<div class="cs-win__toolbar">
        ${btn('ma3-patch-insert', 'Insert New Fixture', params.patched ? '' : 'is-primary')}
        ${passive('Columns: Condensed')}${passive('Delete')}
        <span class="ma3-spacer"></span>${btn('ma3-patch-close', '✕ Close')}
      </div>
      <div class="cs-win__table"><div class="cs-win__row is-head ma3-patch-row"><span>FID</span><span>FixtureType</span><span>Mode</span><span>Patch</span></div>${patchRows(params)}
        <div class="cs-win__row ma3-patch-row ma3-new-row"><span>+</span><span>New Fixture</span><span></span><span></span></div></div>`
  },

  library: {
    title: 'Insert New Fixture – Select DMX Mode to use',
    render: ({ manufacturer, fixture, mode, step = 'manufacturer' }) => {
      const order = ['manufacturer', 'fixture', 'mode', 'select'];
      const reached = (name) => order.indexOf(step) >= order.indexOf(name);
      return `<div class="cs-win__toolbar">${passive('Show')}${btn('ma3-lib-tab', 'Library', 'is-active')}<span class="cs-win__input">Search…</span>${passive('Internal')}</div>
        <div class="cs-win__columns">
          ${column('Manufacturer', LIBRARY.manufacturers, manufacturer, 'ma3-lib-manufacturer', step === 'manufacturer')}
          ${reached('fixture') ? column('Fixture', LIBRARY.fixtures, fixture, 'ma3-lib-fixture', step === 'fixture') : '<div class="cs-win__list"><div class="cs-win__list-title">Fixture</div></div>'}
          ${reached('mode') ? column('Mode', LIBRARY.modes, mode, 'ma3-lib-mode', step === 'mode') : '<div class="cs-win__list"><div class="cs-win__list-title">Mode</div></div>'}
        </div>
        <div class="cs-win__footer">${passive('Cancel')}${step === 'select' ? btn('ma3-lib-select', 'Select', 'is-primary') : passive('Select')}</div>`;
    }
  },

  wizard: {
    title: 'Insert New Fixtures',
    render: ({ fixture, mode, quantity, fid, universe, address, field = 'quantity', typed = '' }) => {
      const value = (name, current) => (field === name && typed !== '' ? `${typed}▌` : current);
      const row = (name, label, current, control) => `<div class="ma3-field${field === name ? ' is-active' : ''}">
          <span class="ma3-field__label">${label}</span>${control ? btn(control, value(name, current), 'is-field ma3-field__value') : `<span class="ma3-field__value">${current}</span>`}</div>`;
      return `<div class="cs-win__hint">${fixture} – ${mode}</div>
        <div class="ma3-fields">
          ${row('name', 'Name', fixture)}
          ${row('quantity', 'Quantity', field === 'quantity' ? '1' : quantity, 'ma3-wiz-quantity')}
          ${row('fid', 'FID', fid)}
          ${row('patch', 'Patch', field === 'patch' || field === 'quantity' ? '—' : `${universe}.${String(address).padStart(3, '0')}`, 'ma3-wiz-patch')}
        </div>
        <div class="cs-win__footer">${passive('Cancel')}${field === 'done' ? btn('ma3-wiz-create', 'Create !', 'is-primary') : passive('Create !')}</div>`;
    }
  },

  'patch-save': {
    title: 'Leaving Patch',
    render: () => `<div class="cs-win__prompt">Änderungen im Patch übernehmen?</div>
      <div class="cs-win__footer">${passive('Cancel')}${btn('ma3-save-exit', 'Save and Exit', 'is-primary')}</div>`
  }
};
