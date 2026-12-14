/**
 * devices/setupPanel.js – Verbindungsleiste der Setup-Ansicht und Setup-Liste.
 *
 * Leiste (oben über den Geräteflächen): Geräte-Tabs (Fokus; am Handy zeigt die
 * Ansicht nur das gewählte Gerät), die Verbindungskette (Pult → Sender → Leuchten)
 * mit Verbindungsart und das nötige Zubehör als antippbare Infokarten.
 * Alle Daten kommen aus connections.js.
 */
import { CONNECTIONS, layoutFor, linkType, endpointLabel, requirementsFor, ACCESSORIES, connectionStatus, setupHash } from './connections.js';
import { SETUP_TEXT } from './setupConfig.js';
import { el } from '../dom.js';

/**
 * Einfache Liste der Setups (z. B. für Übersichten). Jeder Eintrag verlinkt #setup=<id>.
 * @param {HTMLElement} container
 * @param {string[]} [availableDeviceIds]  leer = alle Setups
 */
export function createSetupPanel(container, availableDeviceIds = []) {
  const setups = availableDeviceIds.length
    ? CONNECTIONS.filter((conn) => conn.devices.every((id) => availableDeviceIds.includes(id)))
    : CONNECTIONS;
  const list = el('div', 'setup-list');
  setups.forEach((conn) => {
    const layout = layoutFor(conn);
    const live = connectionStatus(conn) === 'live';
    const item = el(live ? 'a' : 'div', 'setup-item' + (live ? '' : ' is-soon'));
    item.dataset.id = conn.id;
    if (live) item.href = '#' + setupHash(conn.id);
    item.append(el('strong', '', conn.label), el('small', '', conn.description),
      el('div', 'layout-hint', 'Primär: ' + endpointLabel(layout.primary) + ' · Sekundär: ' + endpointLabel(layout.secondary ?? '—')));
    list.append(item);
  });
  const panel = el('div', 'setup-panel');
  panel.append(el('div', 'setup-header', 'Multi-Geräte Setup'), list);
  container.appendChild(panel);
  return panel;
}

/**
 * @param {Object} options
 * @param {{ label: string, devices: string[], connection: Object|null }} options.setup
 * @param {(id: string) => void} options.onFocus
 * @param {() => void} options.onClose
 * @returns {{ root: HTMLElement, setFocused: (id: string) => void, markAccessory: (id: string|null) => void }}
 */
export function createConnectionBar({ setup, onFocus, onClose }) {
  const root = el('div', 'setup-bar');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', SETUP_TEXT.barLabel);

  const tabs = el('div', 'setup-bar__tabs');
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', SETUP_TEXT.devicesLabel);
  const tabButtons = new Map();
  setup.devices.forEach((id) => {
    const tab = el('button', 'setup-bar__tab', endpointLabel(id));
    tab.type = 'button';
    tab.setAttribute('role', 'tab');
    tab.dataset.setupDevice = id;
    tab.title = SETUP_TEXT.focusHint;
    tab.addEventListener('click', () => onFocus(id));
    tabButtons.set(id, tab);
    tabs.append(tab);
  });
  const close = el('button', 'setup-bar__close', SETUP_TEXT.close);
  close.type = 'button';
  close.setAttribute('aria-label', SETUP_TEXT.closeLabel);
  close.addEventListener('click', onClose);
  const head = el('div', 'setup-bar__head');
  head.append(tabs, close);
  root.append(head);

  // Verbindungskette + Zubehör (antippbar → Infokarte).
  const info = el('div', 'setup-bar__info');
  info.hidden = true;
  const chips = new Map();
  const showInfo = (title, body, source) => {
    info.replaceChildren(el('strong', '', title), el('span', '', ' ' + body));
    if (source) {
      const link = el('a', 'setup-bar__source', 'Hersteller');
      link.href = source;
      link.target = '_blank';
      link.rel = 'noopener';
      info.append(' ', link);
    }
    info.hidden = false;
  };
  const chain = el('div', 'setup-bar__chain');
  (setup.connection?.links ?? []).forEach((link) => {
    const type = linkType(link.type);
    const chip = el('button', 'setup-bar__link' + (type.wireless ? ' is-wireless' : ''), endpointLabel(link.from) + ' ' + type.icon + ' ' + type.short + ' → ' + endpointLabel(link.to));
    chip.type = 'button';
    chip.dataset.linkType = link.type;
    chip.addEventListener('click', () => showInfo(type.label + ':', (link.note ? link.note + '. ' : '') + type.note));
    chain.append(chip);
  });
  const requirements = requirementsFor(setup.connection);
  if (requirements.length) {
    chain.append(el('span', 'setup-bar__label', SETUP_TEXT.requiresLabel + ':'));
    requirements.forEach((req) => {
      const chip = el('button', 'setup-bar__accessory', req.short);
      chip.type = 'button';
      chip.dataset.accessory = req.id;
      chip.dataset.control = 'setup-accessory-' + req.id;
      chip.addEventListener('click', () => showInfo(req.label + ' (' + req.role + '):', req.description, req.source));
      chips.set(req.id, chip);
      chain.append(chip);
    });
  }
  if (chain.childElementCount) root.append(chain);
  root.append(info);

  /** Ansichts-Umschalter für Flächen mit mehreren Ansichten (QL1: Vorderseite, Rückseite, StageMix). */
  const viewButtons = new Map();
  function attachViews(entries, onPick) {
    entries.forEach((entry) => {
      const group = el('div', 'setup-bar__views');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', 'Ansicht ' + endpointLabel(entry.device.id));
      entry.views.forEach((view) => {
        const button = el('button', 'setup-bar__view', SETUP_TEXT.viewLabels[view] ?? view);
        button.type = 'button';
        button.dataset.control = 'setup-' + entry.device.id + '-view-' + view;
        button.dataset.paneView = view;
        button.addEventListener('click', () => onPick(entry.device.id, view));
        group.append(button);
        viewButtons.set(entry.device.id + ':' + view, button);
      });
      head.append(group);
      entry.views.forEach((view) => viewButtons.get(entry.device.id + ':' + view).classList.toggle('is-active', entry.view() === view));
    });
    root.dataset.hasViews = String(entries.length > 0);
  }

  return {
    root,
    attachViews,
    setView(id, view) {
      viewButtons.forEach((button, key) => {
        if (key.startsWith(id + ':')) button.classList.toggle('is-active', key === id + ':' + view);
      });
    },
    setFocused(id) {
      tabButtons.forEach((tab, tabId) => {
        const selected = tabId === id;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
      });
    },
    markAccessory(id) {
      chips.forEach((chip, chipId) => chip.classList.toggle('is-marked', chipId === id));
      const accessory = id ? ACCESSORIES[id] : null;
      if (accessory) showInfo(accessory.label + ' (' + accessory.role + '):', accessory.description, accessory.source);
      else info.hidden = true;
    }
  };
}
