/**
 * devices/setupView.js – Setup-Ansicht: mehrere Geräte gleichzeitig.
 *
 * Adresse #setup=<id> (Setup aus connections.js) oder #setup=quickq20+mq250m
 * (frei kombiniert). Die bereits aufgebauten Geräteflächen (js/devices/index.js)
 * werden nebeneinander gezeigt – nichts wird doppelt gebaut, Erklärfenster,
 * Zoom, Pinch und Highlights funktionieren wie in der Einzelansicht.
 *
 *  - Breit (Chat rechts): Raster mit bis zu SETUP_VIEW.maxColumns Flächen.
 *  - Gestapelt (Handy hochkant): eine Fläche, Geräte-Tabs in der Verbindungsleiste.
 *  - Genau EINE Fläche hat den Fokus (gelber Rahmen): Zoom-Leiste, Pinch und
 *    Tutorial-Zoom wirken dort. Antippen einer Fläche fokussiert sie; die
 *    geräteübergreifenden Tutorials wechseln den Fokus pro Schritt selbst.
 *  - Nicht fokussierte Flächen zeigen immer die Gesamtansicht (Zoom 1).
 */
import { layoutFor, requirementsFor, endpointLabel } from './connections.js';
import { SETUP_VIEW, SETUP_TEXT, SETUP_STYLESHEET, SETUP_BODY_DEVICE } from './setupConfig.js';
import { createConnectionBar } from './setupPanel.js';
import { initCrossDeviceRunner } from '../tutorials/crossDevice/runner.js';
import { tutorialsForSetup } from '../tutorials/crossDevice/index.js';
import { DEVICES } from './config.js';
import { el } from '../dom.js';

function ensureStylesheet() {
  if (document.querySelector('link[href="' + SETUP_STYLESHEET + '"]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = SETUP_STYLESHEET;
  document.head.append(link);
}

function applyVariables() {
  const root = document.documentElement.style;
  root.setProperty('--setup-gap', SETUP_VIEW.gapPx + 'px');
  root.setProperty('--setup-focus-outline', SETUP_VIEW.focusOutlinePx + 'px');
  root.setProperty('--setup-focus-color', SETUP_VIEW.focusColor);
  root.setProperty('--setup-accessory-color', SETUP_VIEW.accessoryColor);
  root.setProperty('--setup-accessory-pulse', SETUP_VIEW.accessoryPulseMs + 'ms');
  root.setProperty('--setup-bar-button-min-height', SETUP_VIEW.barButtonMinHeightPx + 'px');
}

/** Gesamtansicht einer nicht fokussierten Fläche (wie scaling.js, aber ohne Zoom). */
function fitPane(entry) {
  const { design } = entry;
  // QL1-Fläche (ql1Pane.js): Hülle mit wechselnder Ansicht; sonst ein Gerätecontainer.
  const container = entry.scrollContainer?.() ?? entry.container;
  const viewport = container.querySelector('.device-viewport, .ql1-viewport');
  const content = entry.frame?.() ?? entry.root;
  if (!viewport || !content) return;
  const style = getComputedStyle(container);
  const width = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const height = container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  if (width <= 0 || height <= 0) return;
  const factor = Math.max(SETUP_VIEW.paneMinScale, Math.min(width / design.width, height / design.height, SETUP_VIEW.paneMaxScale));
  content.style.transform = 'scale(' + factor + ')';
  viewport.style.width = design.width * factor + 'px';
  viewport.style.height = design.height * factor + 'px';
}

/**
 * @param {Object} options
 * @param {Map<string, Object>} options.mounted          Geräte-Einträge aus js/devices/index.js
 * @param {Map<string, Object>} [options.extras]         weitere Flächen ohne Gerätemodul (QL1, js/devices/ql1Pane.js)
 * @param {HTMLElement} options.stage
 * @param {() => HTMLElement} options.panelAnchor        letztes Chat-Panel (neue Panels kommen dahinter)
 * @param {(panel: HTMLElement) => void} options.activatePanel
 * @param {() => ({ focus: Function, overview: Function }|undefined)} options.zoom
 * @param {() => void} options.rescaleActive             aktive Fläche neu skalieren (Layout-Wechsel des Chats)
 */
export function createSetupView({ mounted, extras = new Map(), stage, panelAnchor, activatePanel, zoom }) {
  ensureStylesheet();
  applyVariables();
  const cache = new Map();
  const paneListeners = new WeakSet();
  let open = null; // { key, devices, focused, bar, record }
  let notice = null;

  const stacked = () => document.body.dataset.layout === 'stacked';
  const entryOf = (id) => mounted.get(id) ?? extras.get(id) ?? null;
  const focusedEntry = () => (open ? entryOf(open.focused) : null);

  /**
   * Spaltenzahl mit der größten Darstellung: Für jede erlaubte Spaltenzahl wird
   * die kleinste Anpassung aller Flächen berechnet; die beste gewinnt (zwei
   * breite Pulte stehen so z. B. bei 1280 × 800 übereinander statt nebeneinander).
   */
  function updateColumns() {
    if (!open) return;
    const count = open.devices.length;
    let columns = 1;
    if (!stacked()) {
      const limit = Math.min(count, stage.clientWidth < SETUP_VIEW.narrowMaxWidthPx ? SETUP_VIEW.narrowColumns : SETUP_VIEW.maxColumns);
      const style = getComputedStyle(stage);
      const gap = SETUP_VIEW.gapPx;
      const width = stage.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const height = stage.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - open.bar.root.offsetHeight - gap;
      const sample = entryOf(open.devices[0])?.container;
      const inset = sample ? 2 * parseFloat(getComputedStyle(sample).paddingLeft || '0') : 0;
      let best = -1;
      for (let candidate = 1; candidate <= limit; candidate++) {
        const rows = Math.ceil(count / candidate);
        const cellWidth = (width - gap * (candidate - 1)) / candidate - inset;
        const cellHeight = (height - gap * (rows - 1)) / rows - inset;
        const factor = Math.min(...open.devices.map((id) => {
          const design = entryOf(id)?.design ?? { width: 1, height: 1 };
          return Math.min(cellWidth / design.width, cellHeight / design.height);
        }));
        if (factor > best) { best = factor; columns = candidate; }
      }
    }
    stage.style.setProperty('--setup-columns', String(columns));
  }

  function rescaleAll() {
    if (!open) return;
    updateColumns();
    open.devices.forEach((id) => {
      const entry = entryOf(id);
      if (!entry || entry.container.offsetParent === null) return;
      if (id === open.focused) entry.scale();
      else fitPane(entry);
    });
  }

  const observer = new ResizeObserver(() => requestAnimationFrame(rescaleAll));

  function focus(id, { force = false, view = null } = {}) {
    if (!open || !open.devices.includes(id)) return;
    // Fläche mit mehreren Ansichten (QL1): gewünschte Ansicht zeigen.
    const target = entryOf(id);
    let viewChanged = false;
    if (view && target?.setView && target.views?.includes(view) && target.view() !== view) {
      target.setView(view);
      open.bar.setView?.(id, view);
      viewChanged = true;
    }
    if (!force && open.focused === id) {
      if (viewChanged) { zoom()?.overview(); target.scale(); }
      return;
    }
    const previous = focusedEntry();
    open.focused = id;
    open.devices.forEach((deviceId) => {
      const entry = entryOf(deviceId);
      entry?.container.classList.toggle('is-setup-focus', deviceId === id);
    });
    open.bar.setFocused(id);
    if (previous && previous.container.offsetParent !== null) fitPane(previous);
    // Zoom gilt immer nur für die fokussierte Fläche: zurück auf die Gesamtansicht.
    zoom()?.overview();
    entryOf(id)?.scale();
  }

  function panelFor(setup) {
    if (cache.has(setup.key)) return cache.get(setup.key);
    const panel = el('aside', 'device-panel setup-chat');
    panel.dataset.devicePanel = 'setup:' + setup.key;
    panel.hidden = true;
    panelAnchor().after(panel);
    const record = { panel, runner: null, markAccessory: () => {} };
    if (setup.status === 'live') {
      const tutorials = tutorialsForSetup(setup.connection, setup.devices);
      record.runner = initCrossDeviceRunner({
        panel,
        key: 'setup-' + setup.key.replace(/[^a-z0-9-]/gi, '-'),
        tutorials,
        pane: (id) => (open?.devices.includes(id) ? entryOf(id) : null),
        focusPane: (id, view) => focus(id, { view }),
        markAccessory: (id) => record.markAccessory(id),
        zoom: zoom(),
        rescale: () => focusedEntry()?.scale(),
        text: {
          greeting: tutorials.length ? SETUP_TEXT.greeting : SETUP_TEXT.greetingNoTutorials,
          examples: tutorials.length ? (setup.connection?.examples ?? SETUP_TEXT.examples) : [],
          placeholder: setup.connection?.placeholder ?? SETUP_TEXT.placeholder,
          fallback: SETUP_TEXT.fallback
        }
      });
    }
    cache.set(setup.key, record);
    return record;
  }

  /** Nicht verfügbares Setup (Geräte fehlen noch): Hinweis statt Flächen. */
  function showNotice(setup) {
    notice = el('div', 'setup-unavailable');
    notice.dataset.setupKey = setup.key;
    const card = el('div', 'setup-unavailable__card');
    card.append(el('h2', '', SETUP_TEXT.unavailableTitle), el('p', 'setup-unavailable__label', setup.label));
    if (setup.connection?.description) card.append(el('p', '', setup.connection.description));
    const reqs = requirementsFor(setup.connection);
    if (reqs.length) card.append(el('p', '', SETUP_TEXT.requiresLabel + ': ' + reqs.map((req) => req.label).join(', ')));
    const reasons = [...setup.problems, ...(setup.connection?.waitingFor ? ['Wartet auf: ' + setup.connection.waitingFor] : [])];
    if (reasons.length) {
      const list = el('ul', '');
      reasons.forEach((reason) => list.append(el('li', '', reason)));
      card.append(list);
    }
    const live = setup.devices.find((id) => DEVICES.some((device) => device.id === id && device.module && device.status !== 'soon'));
    if (live) {
      const back = el('a', 'setup-unavailable__back', SETUP_TEXT.unavailableBack + ': ' + endpointLabel(live));
      back.href = '#' + live;
      card.append(back);
    }
    notice.append(card);
    stage.prepend(notice);
  }

  function close() {
    notice?.remove();
    notice = null;
    if (!open) return;
    cache.get(open.key)?.runner?.stop();
    observer.disconnect();
    open.bar.root.remove();
    open.devices.forEach((id) => {
      const entry = entryOf(id);
      if (!entry) return;
      entry.container.classList.remove('is-setup-pane', 'is-setup-focus');
      entry.container.style.order = '';
      entry.container.hidden = true;
      entry.leave?.();
    });
    stage.classList.remove('is-setup');
    stage.style.removeProperty('--setup-columns');
    open = null;
  }

  /**
   * @param {ReturnType<import('./connections.js').parseSetupHash>} setup
   * @returns {{ title: string, subtitle: string }}
   */
  function show(setup) {
    if (open?.key === setup.key) return { title: SETUP_TEXT.titlePrefix + ': ' + setup.label, subtitle: SETUP_TEXT.subtitle };
    close();
    mounted.forEach((entry) => {
      entry.tutorials?.engine.stop();
      entry.container.hidden = true;
    });
    document.body.dataset.device = SETUP_BODY_DEVICE;
    setup.devices.forEach((id) => extras.get(id)?.enter?.());
    const record = panelFor(setup);
    activatePanel(record.panel);
    if (setup.status !== 'live') {
      const info = el('div', 'setup-chat__info');
      info.append(el('h2', '', setup.label), el('p', '', setup.connection?.description ?? ''));
      record.panel.replaceChildren(info);
      showNotice(setup);
      return { title: SETUP_TEXT.titlePrefix + ': ' + setup.label, subtitle: SETUP_TEXT.unavailableTitle };
    }

    const bar = createConnectionBar({
      setup,
      onFocus: (id) => focus(id),
      onClose: () => { location.hash = setup.devices[0]; }
    });
    record.markAccessory = bar.markAccessory;
    open = { key: setup.key, devices: setup.devices, focused: null, bar };
    stage.classList.add('is-setup');
    stage.prepend(bar.root);
    setup.devices.forEach((id, index) => {
      const entry = entryOf(id);
      if (!entry) return;
      entry.activate();
      entry.tutorials?.engine.stop();
      entry.container.hidden = false;
      entry.container.classList.add('is-setup-pane');
      entry.container.style.order = String(index + 1);
      if (!paneListeners.has(entry.container)) {
        paneListeners.add(entry.container);
        entry.container.addEventListener('pointerdown', () => {
          if (open?.devices.includes(id)) focus(id);
        }, true);
      }
    });
    updateColumns();
    const layout = layoutFor(setup.connection ?? { devices: setup.devices });
    setup.devices.forEach((id) => { if (layout.views?.[id]) entryOf(id)?.setView?.(layout.views[id]); });
    bar.attachViews(setup.devices.map((id) => entryOf(id)).filter((entry) => entry?.views), (id, view) => focus(id, { view, force: true }));
    focus(setup.devices.includes(layout.primary) ? layout.primary : setup.devices[0], { force: true });
    observer.observe(stage);
    requestAnimationFrame(rescaleAll);
    return { title: SETUP_TEXT.titlePrefix + ': ' + setup.label, subtitle: SETUP_TEXT.subtitle };
  }

  /** Tutorial der offenen Setup-Ansicht starten (z. B. aus einem Geräte-Chat). */
  function startTutorial(id) {
    if (!open) return false;
    const record = cache.get(open.key);
    if (!record?.runner) return false;
    requestAnimationFrame(() => record.runner.startTutorial(id));
    return true;
  }

  return {
    show,
    close,
    focus,
    startTutorial,
    isOpen: () => Boolean(open) || Boolean(notice),
    views: {
      rescale: () => { focusedEntry()?.scale(); },
      scaleInfo: () => focusedEntry()?.scale.info?.() ?? null,
      activeContainer: () => focusedEntry()?.scrollContainer?.() ?? focusedEntry()?.container ?? notice ?? stage
    }
  };
}
