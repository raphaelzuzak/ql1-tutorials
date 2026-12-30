/**
 * capture/build.js – Baut die Capture-Oberfläche in das Gerätefeld.
 *
 * Füll-Layout: Der gemeinsame Skalierer (js/scaling.js) setzt Größe und
 * transform des Gerätefelds. Dieses Modul rechnet danach um: Das Feld bekommt
 * die Größe der sichtbaren Fläche geteilt durch den Anpassungsfaktor, der
 * Maßstab bleibt gleich. So füllt Capture den Bereich, und Zoom (Faktor =
 * Anpassung × Zoomwert) funktioniert wie bei allen Geräten.
 * Neu gezeichnet werden nur Bereiche, deren Eingaben sich geändert haben.
 */
import { el } from '../../dom.js';
import { LAYOUT } from '../../config.js';
import {
  DESIGN, FILL, METRICS, COLORS, MENUS, TOOLS, VIEW_MODES, CAMERAS, PANEL_TABS, MOBILE_STAGE_TAB,
  COLOR_PRESETS, LIBRARY, LAYERS, STAGE, RANGES, TEXT, SNAPSHOTS, MENU_ENTRIES, MENU_TEXT, VIEW
} from './config.js';
import { createCaptureState, itemById, colorById } from './state.js';
import { renderViewport, metersFromPointer, fitViewport } from './viewport.js';
import { createSceneWindows } from './scenes.js';

const STYLESHEET = 'css/capture.css';

function ensureStylesheet() {
  if (document.querySelector('link[href="' + STYLESHEET + '"]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = STYLESHEET;
  document.head.append(link);
}

/** Anteilswerte ohne Einheit (Flex-Anteile). */
const UNITLESS = new Set(['stageFraction', 'sideFraction']);

const kebab = (key) => key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

function applyVariables(node) {
  Object.entries(METRICS).forEach(([key, value]) => {
    if (value && typeof value === 'object') {
      Object.entries(value).forEach(([sub, v]) => node.style.setProperty(FILL.cssPrefix + kebab(key) + '-' + kebab(sub), typeof v === 'number' && !UNITLESS.has(sub) ? v + 'px' : String(v)));
      return;
    }
    node.style.setProperty(FILL.cssPrefix + kebab(key), value + 'px');
  });
  Object.entries(COLORS).forEach(([key, value]) => node.style.setProperty(FILL.cssPrefix + 'c-' + kebab(key), value));
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function button(control, label, attrs = '', cls = '') {
  return '<button type="button" class="cap-btn ' + cls + '" data-control="' + control + '" ' + attrs + '>' + label + '</button>';
}

function slider(control, label, value, range, unit = '') {
  return '<label class="cap-slider" data-control="' + control + '"><span class="cap-slider__label">' + label + '</span>' +
    '<input type="range" min="' + range.min + '" max="' + range.max + '" step="' + range.step + '" value="' + value + '" data-range="' + control + '" aria-label="' + label + '">' +
    '<output>' + (Math.round(value * 10) / 10) + unit + '</output></label>';
}

// ---------- Bereiche ----------

function menuBar(s) {
  let out = '<div class="cap-menu" data-control="cap-menubar"><span class="cap-logo">' + TEXT.appName + '</span>';
  MENUS.forEach((m) => {
    out += '<span class="cap-menu__wrap">' + button('cap-menu-' + m.id, m.label, 'data-menu="' + m.id + '"', 'cap-menu__item' + (s.openMenu === m.id ? ' is-active' : ''));
    if (s.openMenu === m.id) {
      const entries = MENU_ENTRIES[m.id] ?? [];
      out += '<span class="cap-menu__drop" data-control="cap-menu-dropdown">' + entries.map((e) => '<button type="button" class="cap-menu__entry" data-menu-action="' + e.action + '">' + e.label + '</button>').join('') + '</span>';
    }
    out += '</span>';
  });
  out += '<span class="cap-menu__project">' + TEXT.projectName + '</span></div>';
  return out;
}

function toolbar(s) {
  let out = '<div class="cap-toolbar" data-control="cap-toolbar"><div class="cap-group" data-control="cap-tools">';
  TOOLS.forEach((t) => { out += button('cap-tool-' + t.id, '<span class="cap-ico">' + t.icon + '</span><span class="cap-btn__text">' + t.label + '</span>', 'data-tool="' + t.id + '" title="' + t.label + '"', s.tool === t.id ? 'is-active' : ''); });
  out += '</div><div class="cap-group">' + button('cap-snap', '<span class="cap-ico">#</span><span class="cap-btn__text">' + TEXT.snap + '</span>', 'data-snap', s.snap ? 'is-active' : '') + '</div>';
  out += '<div class="cap-group" data-control="cap-viewmodes">';
  VIEW_MODES.forEach((v) => { out += button('cap-view-' + v.id, v.label, 'data-viewmode="' + v.id + '"', s.viewMode === v.id ? 'is-active' : ''); });
  out += '</div><div class="cap-group">' + button('cap-wireframe', s.wireframe ? TEXT.wireframe : TEXT.shaded, 'data-wire', s.wireframe ? 'is-active' : '') + '</div>';
  out += '<div class="cap-group" data-control="cap-cameras"><span class="cap-group__label">' + TEXT.camera + '</span>';
  CAMERAS.forEach((c) => { out += button('cap-cam-' + c.id, c.label, 'data-campreset="' + c.id + '"', s.camera === c.id && s.viewMode !== 'plan' ? 'is-active' : ''); });
  out += '</div><span class="cap-dmx" data-control="cap-dmx-status"><i></i>' + TEXT.dmxOk + '</span></div>';
  return out;
}

function viewportArea(s) {
  return '<div class="cap-viewport' + (s.armedType ? ' is-armed' : '') + '">' + renderViewport(s) + '</div>';
}

function sideTabs(s, mobile) {
  const tabs = mobile ? [MOBILE_STAGE_TAB, ...PANEL_TABS] : PANEL_TABS;
  const active = mobile ? s.mobileTab : s.panelTab;
  return '<div class="cap-tabs' + (mobile ? ' cap-tabs--mobile' : '') + '" data-control="' + (mobile ? 'cap-mobile-tabs' : 'cap-panel-tabs') + '" role="tablist">' +
    tabs.map((t) => button((mobile ? 'cap-mtab-' : 'cap-tab-') + t.id, t.label, 'data-' + (mobile ? 'mtab' : 'tab') + '="' + t.id + '" role="tab"', 'cap-tab' + (active === t.id ? ' is-active' : ''))).join('') + '</div>';
}

function libraryPanel(s) {
  let out = '<div class="cap-panel__body" data-control="cap-library"><div class="cap-cats">';
  LIBRARY.forEach((c) => { out += button('cap-lib-cat-' + c.id, c.label, 'data-cat="' + c.id + '"', 'cap-chip' + (s.libraryCategory === c.id ? ' is-active' : '')); });
  out += '</div><p class="cap-hint">' + (s.armedType ? (itemById(s.armedType)?.kind === 'fixture' ? TEXT.libraryArmed : TEXT.libraryArmedProp) : TEXT.libraryHint) + '</p><div class="cap-lib-list">';
  const cat = LIBRARY.find((c) => c.id === s.libraryCategory) ?? LIBRARY[0];
  cat.items.forEach((item) => {
    out += '<button type="button" class="cap-lib-item' + (s.armedType === item.id ? ' is-armed' : '') + '" data-control="cap-lib-' + item.id + '" data-lib="' + item.id + '">' +
      '<span class="cap-lib-icon cap-lib-icon--' + (item.shape ?? item.kind) + '"></span><span><b>' + item.label + '</b><small>' +
      (item.kind === 'fixture' ? item.channels + ' DMX-Kanäle' + (item.moving ? ' · Pan/Tilt' : '') : TEXT.propsNote) + '</small></span></button>';
  });
  return out + '</div></div>';
}

function designPanel(s) {
  let out = '<div class="cap-panel__body" data-control="cap-design"><h3 class="cap-h">' + TEXT.layers + '</h3><div class="cap-list" data-control="cap-layers">';
  LAYERS.forEach((l) => {
    out += '<label class="cap-row" data-control="cap-layer-' + l.id + '"><input type="checkbox" data-layer="' + l.id + '" ' + (s.layersVisible[l.id] ? 'checked' : '') + '> ' + l.label + '</label>';
  });
  out += '</div><h3 class="cap-h">' + TEXT.patch + ' · ' + TEXT.universe + ' ' + STAGE.universe + '</h3><div class="cap-patch" data-control="cap-patch"><table><thead><tr><th>' + TEXT.unit + '</th><th>Typ</th><th>DMX</th></tr></thead><tbody>';
  s.fixtures.forEach((f, i) => {
    out += '<tr class="' + (f.id === s.selectedId ? 'is-selected' : '') + '" data-control="cap-patch-row" data-fixture="' + f.id + '"><td>' + (i + 1) + '</td><td>' + esc(itemById(f.type)?.label ?? f.type) + '</td><td>' + STAGE.universe + '.' + String(f.address).padStart(3, '0') + '</td></tr>';
  });
  out += '</tbody></table></div><h3 class="cap-h">' + TEXT.snapshots + '</h3><div class="cap-list" data-control="cap-snapshots">';
  SNAPSHOTS.forEach((n, i) => { out += '<button type="button" class="cap-row cap-snapshot' + (s.activeSnapshot === n.id ? ' is-active' : '') + '" data-control="cap-snapshot-' + i + '" data-snapshot="' + n.id + '">▸ ' + n.label + '</button>'; });
  return out + '</div></div>';
}

function livePanel(s) {
  const f = s.fixtures.find((x) => x.id === s.selectedId);
  let out = '<div class="cap-panel__body" data-control="cap-live">';
  if (!f) {
    out += '<p class="cap-hint" data-control="cap-no-selection">' + TEXT.noSelection + '</p>';
  } else {
    const item = itemById(f.type) ?? {};
    const unit = s.fixtures.indexOf(f) + 1;
    out += '<div class="cap-selected" data-control="cap-selected"><b>' + TEXT.selected + ':</b> ' + TEXT.unit + ' ' + unit + ' · ' + esc(item.label ?? f.type) + '</div>';
    out += slider('cap-intensity', TEXT.intensity, f.intensity, RANGES.intensity, ' %');
    out += '<div class="cap-field" data-control="cap-color"><span class="cap-slider__label">' + TEXT.color + '</span><div class="cap-swatches">';
    COLOR_PRESETS.forEach((c) => {
      out += '<button type="button" class="cap-swatch' + (f.color === c.id ? ' is-active' : '') + '" style="--swatch: rgb(' + c.rgb.join(',') + ')" data-control="cap-color-' + c.id + '" data-color="' + c.id + '" title="' + c.label + '" aria-label="' + c.label + '"></button>';
    });
    out += '</div></div>';
    if (item.moving) {
      out += slider('cap-pan', TEXT.pan, f.pan, RANGES.pan, '');
      out += slider('cap-tilt', TEXT.tilt, f.tilt, RANGES.tilt, '');
    }
    out += slider('cap-beam', TEXT.beam, f.beam, RANGES.beam, '°');
    out += slider('cap-pos-x', TEXT.position, f.x, RANGES.position, ' m');
    out += '<label class="cap-slider" data-control="cap-address"><span class="cap-slider__label">' + TEXT.address + '</span><input type="number" min="' + RANGES.address.min + '" max="' + RANGES.address.max + '" value="' + f.address + '" data-address aria-label="' + TEXT.address + '"><output>' + STAGE.universe + '.' + String(f.address).padStart(3, '0') + '</output></label>';
    out += '<div class="cap-actions">' + button('cap-delete', TEXT.delete, 'data-delete', 'cap-danger') + '</div>';
  }
  out += '<h3 class="cap-h">' + TEXT.visualization + '</h3>';
  out += slider('cap-haze', TEXT.haze, s.haze, RANGES.haze, ' %');
  out += slider('cap-ambient', TEXT.ambient, s.ambient, RANGES.ambient, ' %');
  out += slider('cap-exposure', TEXT.exposure, s.exposure, RANGES.exposure, ' %');
  out += '<div class="cap-field" data-control="cap-quality"><span class="cap-slider__label">' + TEXT.quality + '</span><div class="cap-seg">';
  Object.entries(VIEW.quality).forEach(([id, q]) => { out += button('cap-quality-' + id, q.label, 'data-quality="' + id + '"', s.quality === id ? 'is-active' : ''); });
  out += '</div></div>';
  return out + '</div>';
}

function statusBar(s) {
  const f = s.fixtures.find((x) => x.id === s.selectedId);
  let info = f ? TEXT.unit + ' ' + (s.fixtures.indexOf(f) + 1) + ' · ' + esc(itemById(f.type)?.label ?? '') + ' · DMX ' + STAGE.universe + '.' + String(f.address).padStart(3, '0') + ' · X ' + f.x.toFixed(1) + ' m' : TEXT.noSelection;
  if (s.notice) info = s.notice;
  return '<div class="cap-status" data-control="cap-status"><span>' + s.fixtures.length + ' Scheinwerfer</span><span>' + info + '</span><span>' + (s.snap ? TEXT.snap + ' ' + s.snapStepM + ' m' : TEXT.snap + ' aus') + '</span></div>';
}

// ---------- Aufbau ----------

export function buildCapture(content) {
  ensureStylesheet();
  const store = createCaptureState();
  const container = content.closest('.device-view');
  container?.classList.add(FILL.containerClass);

  const root = el('div', 'cap-root');
  applyVariables(root);
  // Die Zoom-Leiste liegt ausserhalb des Moduls (in #stage); ihre Position kommt trotzdem aus config.js.
  const stageEl = container?.closest('#stage');
  if (stageEl) applyVariables(stageEl);
  root.innerHTML = '<div class="cap-slot" data-slot="menu"></div><div class="cap-slot" data-slot="toolbar"></div>' +
    '<div class="cap-main"><div class="cap-slot cap-slot--view" data-slot="viewport"></div>' +
    '<aside class="cap-side"><div class="cap-slot" data-slot="tabs"></div><div class="cap-slot cap-slot--panel" data-slot="panel"></div></aside></div>' +
    '<div class="cap-slot cap-slot--mobiletabs" data-slot="mobiletabs"></div><div class="cap-slot" data-slot="status"></div>';
  content.append(root);

  const slot = (name) => root.querySelector('[data-slot="' + name + '"]');
  const regions = {
    menu: { sig: (s) => s.openMenu, html: menuBar },
    toolbar: { sig: (s) => [s.tool, s.snap, s.viewMode, s.wireframe, s.camera].join(), html: toolbar },
    viewport: { sig: (s) => JSON.stringify([s.fixtures, s.props, s.selectedId, s.viewMode, s.camera, s.wireframe, s.haze, s.ambient, s.exposure, s.quality, s.layersVisible, s.armedType]), html: viewportArea },
    tabs: { sig: (s) => s.panelTab, html: (s) => sideTabs(s, false) },
    mobiletabs: { sig: (s) => s.mobileTab, html: (s) => sideTabs(s, true) },
    panel: { sig: (s) => JSON.stringify([s.panelTab, s.libraryCategory, s.armedType, s.fixtures, s.selectedId, s.layersVisible, s.haze, s.ambient, s.exposure, s.quality, s.activeSnapshot]), html: (s) => ({ library: libraryPanel, design: designPanel, live: livePanel }[s.panelTab] ?? libraryPanel)(s) },
    status: { sig: (s) => JSON.stringify([s.fixtures, s.selectedId, s.snap, s.notice]), html: statusBar }
  };
  const sigs = {};
  function render(s = store.get()) {
    root.dataset.mobileTab = s.mobileTab;
    root.dataset.armed = s.armedType ? 'yes' : 'no';
    Object.entries(regions).forEach(([name, region]) => {
      const sig = region.sig(s);
      if (sigs[name] === sig) return;
      // Während ein Regler im Panel gezogen wird, das Panel nicht neu aufbauen.
      if (name === 'panel' && slot(name).contains(document.activeElement) && document.activeElement.matches('input[type=range], input[type=number]')) return;
      if (name === 'status' && false) return;
      sigs[name] = sig;
      slot(name).innerHTML = region.html(s);
      if (name === 'viewport') { const svg = slot(name).querySelector('.cap-svg'); if (svg) fitViewport(svg); }
    });
  }
  store.subscribe(render);

  // ----- Menüeinträge -----
  const tab = (id) => { store.setPanelTab(id); store.setMobileTab(id); };
  const menuActions = {
    newProject: () => store.newProject(),
    saveProject: () => { store.saveProject(); store.setNotice(MENU_TEXT.saved); },
    openProject: () => { if (store.openProject()) store.setNotice(MENU_TEXT.opened); else store.setNotice(MENU_TEXT.nothingSaved); },
    exportProject: () => {
      const data = JSON.stringify(store.get(), null, 2);
      const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url; a.download = MENU_TEXT.exportFile;
      document.body.append(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      store.setNotice(MENU_TEXT.exported + MENU_TEXT.exportFile);
    },
    undo: () => store.setNotice(store.undo() ? MENU_TEXT.undone : MENU_TEXT.nothingUndo),
    redo: () => store.setNotice(store.redo() ? MENU_TEXT.redone : MENU_TEXT.nothingRedo),
    duplicate: () => { if (!store.selected()) return store.setNotice(MENU_TEXT.noSelection); store.duplicateSelected(); store.setNotice(MENU_TEXT.duplicated); },
    delete: () => { if (!store.selected()) return store.setNotice(MENU_TEXT.noSelection); store.deleteSelected(); store.setNotice(MENU_TEXT.deleted); },
    viewLive: () => store.setViewMode('live'),
    viewPlan: () => store.setViewMode('plan'),
    viewSplit: () => store.setViewMode('split'),
    wireframe: () => store.toggleWireframe(),
    toolSelect: () => store.setTool('select'),
    toolMove: () => store.setTool('move'),
    toolRotate: () => store.setTool('rotate'),
    toolFocus: () => store.setTool('focus'),
    tabLibrary: () => tab('library'),
    tabDesign: () => tab('design'),
    tabLive: () => tab('live'),
    // Gemeinsames Erklärsystem: derselbe Schalter wie „Erklärungen“ in der Kopfzeile.
    help: () => { const toggle = document.querySelector('.explain-toggle'); if (toggle && !toggle.classList.contains('is-on')) toggle.click(); },
    about: () => store.setNotice(MENU_TEXT.about)
  };

  // ----- Bedienung (ein Listener für alles) -----
  root.addEventListener('click', (event) => {
    const t = event.target;
    const s = store.get();
    const hit = (sel) => t.closest?.(sel);
    let node;
    if ((node = hit('[data-menu-action]'))) { store.closeMenu(); return menuActions[node.dataset.menuAction]?.(); }
    if ((node = hit('[data-menu]'))) return store.toggleMenu(node.dataset.menu);
    if ((node = hit('[data-tool]'))) return store.setTool(node.dataset.tool);
    if (hit('[data-snap]')) return store.toggleSnap();
    if ((node = hit('[data-viewmode]'))) return store.setViewMode(node.dataset.viewmode);
    if (hit('[data-wire]')) return store.toggleWireframe();
    if ((node = hit('[data-campreset]'))) { if (s.viewMode === 'plan') store.setViewMode('live'); return store.setCamera(node.dataset.campreset); }
    if ((node = hit('[data-tab]'))) return store.setPanelTab(node.dataset.tab);
    if ((node = hit('[data-mtab]'))) return store.setMobileTab(node.dataset.mtab);
    if ((node = hit('[data-cat]'))) return store.setLibraryCategory(node.dataset.cat);
    if ((node = hit('[data-lib]'))) return store.armLibraryItem(node.dataset.lib);
    if ((node = hit('[data-color]'))) return store.setColor(node.dataset.color);
    if ((node = hit('[data-snapshot]'))) return store.applySnapshot(node.dataset.snapshot);
    if ((node = hit('[data-quality]'))) return store.setQuality(node.dataset.quality);
    if (hit('[data-delete]')) return store.deleteSelected();
    if ((node = hit('[data-fixture]')) && !hit('input')) return store.select(node.dataset.fixture);
    if (s.armedType && (node = hit('[data-control="cap-truss"], [data-control="cap-stage-drop"], [data-control="cap-stage-floor"]'))) {
      const svg = node.closest('svg');
      const where = node.dataset.control === 'cap-truss' ? 'truss' : 'stage';
      const xM = metersFromPointer(svg, s, event.clientX);
      if (itemById(s.armedType)?.kind !== 'fixture') return void store.placeProp(xM);
      return void store.place(where, xM);
    }
    if (s.openMenu && !hit('.cap-menu')) store.closeMenu();
  });
  root.addEventListener('input', (event) => {
    const t = event.target;
    const key = t.dataset.range;
    if (t.dataset.layer) return store.toggleLayer(t.dataset.layer);
    if (t.dataset.address !== undefined) return store.setAddress(t.value);
    if (!key) return;
    const map = {
      'cap-intensity': 'setIntensity', 'cap-pan': 'setPan', 'cap-tilt': 'setTilt', 'cap-beam': 'setBeam',
      'cap-pos-x': 'setPositionX', 'cap-haze': 'setHaze', 'cap-ambient': 'setAmbient', 'cap-exposure': 'setExposure'
    };
    const output = t.parentElement.querySelector('output');
    if (output) {
      const unit = key === 'cap-pos-x' ? ' m' : key === 'cap-beam' ? '°' : ['cap-pan', 'cap-tilt'].includes(key) ? '' : ' %';
      output.textContent = (Math.round(Number(t.value) * 10) / 10) + unit;
    }
    // Beim Ziehen nur den Wert im Zustand ändern, ohne das Panel neu zu zeichnen (der Regler bliebe sonst nicht unter dem Finger).
    const fn = map[key];
    if (!fn) return;
    store[fn](t.value);
  });

  render();
  installFill(content, container);
  // Das gemeinsame Tutorial scrollt beim Nachführen eines Ziels auch den Modulrahmen
  // (#capture-container). Dadurch rutschte auf dem Handy die Menüleiste oben aus dem Bild.
  // Der Rahmen selbst darf nie scrollen; nur das Seitenpanel scrollt.
  if (container) {
    const keepFrameStill = () => { if (container.scrollTop) container.scrollTop = 0; if (container.scrollLeft) container.scrollLeft = 0; };
    container.addEventListener('scroll', keepFrameStill, { passive: true });
  }
  installTutorialReveal(root, slot('panel'));
  return { store, screenWindows: createSceneWindows(store) };
}

/** Füll-Layout: nach jeder Skalierung des gemeinsamen Skalierers umrechnen. */
function installFill(content, container) {
  if (!container) return;
  const viewport = content.parentElement;
  let busy = false;
  const num = (v) => parseFloat(v) || 0;
  function apply() {
    if (busy) return;
    const style = getComputedStyle(container);
    const availW = container.clientWidth - num(style.paddingLeft) - num(style.paddingRight);
    const availH = container.clientHeight - num(style.paddingTop) - num(style.paddingBottom);
    if (availW <= 0 || availH <= 0) return;
    const fit = Math.max(LAYOUT.scale.min, Math.min(availW / DESIGN.width, availH / DESIGN.height, LAYOUT.scale.fitMax));
    const match = /scale\(([\d.]+)\)/.exec(content.style.transform || '');
    const factor = match ? Number(match[1]) : fit;
    const w = availW / fit;
    const h = availH / fit;
    busy = true;
    content.style.width = w + 'px';
    content.style.height = h + 'px';
    viewport.style.width = w * factor + 'px';
    viewport.style.height = h * factor + 'px';
    busy = false;
  }
  const observer = new MutationObserver(apply);
  observer.observe(content, { attributes: true, attributeFilter: ['style'] });
  observer.observe(viewport, { attributes: true, attributeFilter: ['style'] });
  const fit = () => { const svg = content.querySelector('.cap-svg'); if (svg) fitViewport(svg); placeZoomBar(content); };
  new ResizeObserver(() => { apply(); fit(); }).observe(container);
  new ResizeObserver(fit).observe(content);
  window.addEventListener('resize', () => { apply(); fit(); });
  // Gerätewechsel blendet #capture-container per hidden aus bzw. ein: Zoom-Leiste nachführen.
  if (container.id === 'capture-container') new MutationObserver(fit).observe(container, { attributes: true, attributeFilter: ['hidden'] });
  requestAnimationFrame(() => { apply(); fit(); });
}

/**
 * Handy hochkant: Die Zoom-Leiste der App sitzt unten rechts in der Bühnenfläche.
 * Die Höhe der Ansicht ändert sich (Tutorial-Karte unten), deshalb wird die Lage
 * am unteren Rand der Bühnenfläche (.cap-viewport) ausgerichtet statt am
 * unteren Rand von #stage. Werte: METRICS.mobilePortrait.
 */
function placeZoomBar(content) {
  const stage = content.closest('#stage');
  const bar = stage && stage.querySelector(':scope > .zoom-bar');
  const vp = content.querySelector('.cap-viewport');
  if (!bar || !vp) return;
  const cfg = METRICS.mobilePortrait;
  const portrait = window.innerWidth <= cfg.maxWidth && window.innerHeight > window.innerWidth;
  // Alle Gerätemodule bleiben im #stage und werden nur per hidden ausgeblendet. Ist Capture
  // nicht aktiv, darf die Zoom-Leiste der anderen Geräte keinen Capture-Inline-Stil behalten.
  const container = content.closest('#capture-container');
  const active = !!container && !container.hidden;
  if (!active || !portrait || !bar.offsetHeight || !vp.getBoundingClientRect().height) {
    if (bar.dataset.capZoomPlaced) { bar.style.top = ''; bar.style.bottom = ''; delete bar.dataset.capZoomPlaced; }
    return;
  }
  const stageRect = stage.getBoundingClientRect();
  const vpRect = vp.getBoundingClientRect();
  const top = vpRect.bottom - stageRect.top - bar.offsetHeight - cfg.zoomBarGap;
  bar.style.bottom = 'auto';
  bar.style.top = Math.round(top) + 'px';
  bar.dataset.capZoomPlaced = 'yes';
}

/**
 * Tutorial-Ziel nachführen: Das Füll-Layout und scrollbare Panels können die
 * Lage des Ziels NACH dem Markieren noch verändern (z. B. Handy, wenn die
 * Schritt-Karte die Höhe ändert). Deshalb werden pulsierender Rahmen
 * (.tut-overlay) und Zoom-Zone (.zoom-zone) bei Größen- und Scrolländerungen
 * auf die aktuelle Lage des Ziels nachgeführt. Liegt das Ziel in einem
 * scrollbaren Panel, wird es vorher mittig hineingescrollt.
 */
function installTutorialReveal(root, panelSlot) {
  const frame = root.parentElement;
  let last = null;
  const px = (v) => parseFloat(v) || 0;

  function revealTarget(target) {
    if (!panelSlot.contains(target) || panelSlot.scrollHeight <= panelSlot.clientHeight) return;
    const box = panelSlot.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    if (!box.height || !rect.height) return;
    const k = box.height / panelSlot.clientHeight || 1;
    panelSlot.scrollTop += (rect.top + rect.height / 2 - (box.top + box.height / 2)) / k;
  }

  function follow() {
    const target = root.querySelector('[data-tut-target]');
    if (!target || !frame) return;
    if (target !== last) { last = target; revealTarget(target); }
    const frameRect = frame.getBoundingClientRect();
    if (!frameRect.width || !frame.offsetWidth) return;
    const scale = frameRect.width / frame.offsetWidth;
    const rect = target.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    const overlay = frame.querySelector(':scope > .tut-overlay');
    if (overlay && overlay.dataset.tutFor === target.dataset.control) {
      const pad = (px(overlay.style.width) - rect.width / scale) / 2;
      const left = (rect.left - frameRect.left) / scale - pad;
      const top = (rect.top - frameRect.top) / scale - pad;
      if (Math.abs(px(overlay.style.top) - top) > 0.5 || Math.abs(px(overlay.style.left) - left) > 0.5) {
        overlay.style.left = left + 'px';
        overlay.style.top = top + 'px';
      }
    }
    const zone = frame.querySelector(':scope > .zoom-zone');
    if (zone) {
      const zw = px(zone.style.width); const zh = px(zone.style.height);
      const cx = (rect.left + rect.width / 2 - frameRect.left) / scale;
      const cy = (rect.top + rect.height / 2 - frameRect.top) / scale;
      const left = Math.min(Math.max(cx - zw / 2, 0), Math.max(0, frame.offsetWidth - zw));
      const top = Math.min(Math.max(cy - zh / 2, 0), Math.max(0, frame.offsetHeight - zh));
      if (Math.abs(px(zone.style.top) - top) > 0.5 || Math.abs(px(zone.style.left) - left) > 0.5) {
        zone.style.left = left + 'px';
        zone.style.top = top + 'px';
      }
    }
  }
  const schedule = () => requestAnimationFrame(() => requestAnimationFrame(follow));
  new MutationObserver(schedule).observe(root, { subtree: true, attributes: true, attributeFilter: ['data-tut-target'], childList: true });
  new MutationObserver(schedule).observe(frame, { attributes: true, attributeFilter: ['style'], childList: true });
  new ResizeObserver(schedule).observe(frame);
  panelSlot.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
}
