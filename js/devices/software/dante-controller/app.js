/**
 * dante-controller/app.js – Aufbau und Bedienung der schematischen
 * Dante-Controller-Oberfläche.
 *
 * Aufbau einmalig; danach hält render() die Anzeige mit dem Demo-Zustand
 * (state.js) synchron. Das Routing-Raster wird nur neu gebaut, wenn sich seine
 * Struktur ändert (Auf-/Zuklappen, Filter, Namen); sonst werden nur die Zellen
 * aktualisiert, damit Highlights und Erklärfenster an ihrem Element bleiben.
 *
 * Alle Klicks laufen über data-action (eine Stelle: handleAction). Jedes
 * bedienbare Element trägt eine stabile data-control-ID (Liste: README,
 * Abschnitt „Dante Controller“).
 */
import {
  CSS_VARS, FRAME, MENUS, TOOLBAR, TABS, FILTER_PANE, ROUTING, CROSSPOINT, CLOCK, INFO_COLUMNS, NETWORK_COLUMNS,
  DEVICE_VIEW, DEVICE_CONFIG, STATUS_BAR, ROUTING_FOOT
} from './config.js';
import { pad } from './state.js';
import { applyCssVars, escapeHtml } from '../shared/components.js';

/** Element mit Klasse, Attributen (data-* über dataset-Schlüssel "data-…") und Text. */
function h(tag, className = '', attrs = {}, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([key, value]) => { if (value !== undefined && value !== null) node.setAttribute(key, value); });
  if (text !== undefined) node.textContent = text;
  return node;
}

const button = (className, control, action, text, extra = {}) => h('button', `sw-btn ${className}`, { type: 'button', 'data-control': control, 'data-action': action, ...extra }, text);
const latencyId = (ms) => String(ms).replace('.', '_');
const khz = (rate) => `${rate / DEVICE_CONFIG.hzPerKhz} kHz`;

/**
 * @param {HTMLElement} content  Zeichenfläche (device-console)
 * @param {ReturnType<import('./state.js').createDanteState>} store
 * @returns {{ root: HTMLElement, layer: HTMLElement, render: Function, onAction: (fn: Function) => void }}
 */
export function buildDanteApp(content, store) {
  content.innerHTML = '';
  const root = h('div', 'sw-app dc-app');
  applyCssVars(root, CSS_VARS);

  // --- Titel, Menü, Werkzeugleiste, Reiter -----------------------------------
  root.append(h('div', 'dc-titlebar', { 'data-control': 'dc-titlebar' }, FRAME.titleText));

  const menubar = h('div', 'dc-menubar', { role: 'menubar' });
  MENUS.forEach((menu) => menubar.append(button('dc-menu', `dc-menu-${menu.key}`, `menu-${menu.key}`, menu.label)));
  root.append(menubar);

  const toolbar = h('div', 'dc-toolbar', { role: 'toolbar' });
  TOOLBAR.buttons.forEach((item) => toolbar.append(button('dc-tool', `dc-tool-${item.key}`, `tool-${item.key}`, item.label, { title: item.title })));
  toolbar.append(h('span', 'dc-interface', { 'data-control': 'dc-interface' }, TOOLBAR.interfaceLabel));
  root.append(toolbar);

  const tabs = h('div', 'dc-tabs', { role: 'tablist' });
  const tabButtons = new Map();
  TABS.items.forEach((tab) => {
    const node = button('dc-tab', `dc-tab-${tab.key}`, 'tab', tab.label, { 'data-tab': tab.key, role: 'tab' });
    tabButtons.set(tab.key, node);
    tabs.append(node);
  });
  root.append(tabs);

  // --- Inhalt der Reiter ---------------------------------------------------------
  const body = h('div', 'dc-body');
  const panels = new Map();
  TABS.items.forEach((tab) => {
    const panel = h('div', `dc-panel dc-panel--${tab.key}`, { 'data-tab-panel': tab.key });
    panels.set(tab.key, panel);
    body.append(panel);
  });

  // Routing: Filterbereich + Raster
  const filter = h('div', 'dc-filter', { 'data-control': 'dc-filter' });
  const filterInput = h('input', 'dc-filter__input', { type: 'search', placeholder: FILTER_PANE.searchPlaceholder, 'data-control': 'dc-filter-input', 'aria-label': FILTER_PANE.searchPlaceholder });
  filterInput.addEventListener('input', () => store.actions.setFilterText(filterInput.value));
  filter.append(h('div', 'dc-filter__title', {}, 'Filter'), filterInput);
  FILTER_PANE.sections.forEach((section) => filter.append(h('div', 'dc-filter__section', {}, section)));
  const filterLists = { rx: h('div', 'dc-filter__list'), tx: h('div', 'dc-filter__list') };
  filter.children[2].after(filterLists.rx);
  filter.append(filterLists.tx);
  const gridWrap = h('div', 'dc-grid-wrap', { 'data-control': 'dc-routing-grid' });
  // Unter dem Raster: Legende der Kreuzungssymbole und Liste der aktiven Abos
  // (füllt die sonst leere Fläche unter dem Raster).
  const routingMain = h('div', 'dc-routing-main');
  const routingFoot = h('div', 'dc-routing-foot');
  const legend = h('div', 'dc-legend', { 'data-control': 'dc-legend' });
  legend.append(h('div', 'dc-legend__title', {}, ROUTING_FOOT.legendTitle));
  const legendItems = h('div', 'dc-legend__items');
  ROUTING_FOOT.legend.forEach((item) => {
    const row = h('div', 'dc-legend__item', { 'data-control': 'dc-legend-' + item.state });
    const swatch = h('span', 'dc-legend__swatch dc-xp', { 'data-state': item.state }, CROSSPOINT.symbols[item.state]);
    row.append(swatch, h('span', '', {}, item.text));
    legendItems.append(row);
  });
  legend.append(legendItems);
  const subs = h('div', 'dc-subs', { 'data-control': 'dc-subs' });
  subs.append(h('div', 'dc-subs__title', {}, ROUTING_FOOT.subsTitle));
  const subsList = h('ul', 'dc-subs__list');
  subs.append(subsList);
  routingFoot.append(legend, subs);
  routingMain.append(gridWrap, routingFoot);
  panels.get('routing').append(filter, routingMain);

  const tableHost = (key, control) => {
    const host = h('div', 'dc-table-host', { 'data-control': control });
    panels.get(key).append(host);
    return host;
  };
  const infoHost = tableHost('info', 'dc-info-table');
  const clockHost = tableHost('clock', 'dc-clock-table');
  const networkHost = tableHost('network', 'dc-network-table');
  const eventsHost = tableHost('events', 'dc-events-list');
  root.append(body);

  // --- Statusleiste ------------------------------------------------------------
  const statusbar = h('div', 'dc-statusbar', { 'data-control': 'dc-statusbar' });
  const statusClock = button('dc-status-ind', 'dc-status-clock', 'status-clock', STATUS_BAR.clockLabel);
  const statusEvents = button('dc-status-ind', 'dc-status-events', 'status-events', STATUS_BAR.eventsLabel);
  // ANNAHME: Im Original stehen die Sammelanzeigen rechts; hier links, damit die
  // Zoom-Leiste der App (unten rechts) sie auf großen Bildschirmen nicht verdeckt.
  statusbar.append(statusClock, statusEvents, h('span', 'dc-status-spacer'), h('span', 'dc-status-text', {}, STATUS_BAR.bandwidthText));
  root.append(statusbar);

  // --- Device View (schwebendes Fenster) ----------------------------------------
  const dv = h('section', 'dc-dv', { 'data-control': 'dc-device-view', 'aria-label': 'Device View' });
  const dvTitle = h('div', 'dc-dv__title');
  const dvTitleText = h('span', 'dc-dv__title-text');
  dvTitle.append(dvTitleText, button('dc-dv__close', 'dc-dv-close', 'dv-close', '×', { 'aria-label': 'Device View schließen' }));
  const dvToolbar = h('div', 'dc-dv__toolbar');
  const dvDeviceBtn = button('dc-dd', 'dc-dv-device', 'dv-dd', '', { 'data-dd': 'device' });
  const dvDeviceList = h('div', 'dc-dd-list', { 'data-dd-list': 'device' });
  store.get().devices && Object.values(store.get().devices).forEach((device) => {
    dvDeviceList.append(button('dc-dd-opt', `dc-dv-device-opt-${device.id}`, 'dv-device-opt', device.name, { 'data-device': device.id }));
  });
  const dvDeviceWrap = h('div', 'dc-dd-wrap');
  dvDeviceWrap.append(dvDeviceBtn, dvDeviceList);
  dvToolbar.append(h('span', 'dc-dv__label', {}, 'Gerät:'), dvDeviceWrap);
  const dvTabs = h('div', 'dc-dv__tabs', { role: 'tablist' });
  const dvTabButtons = new Map();
  DEVICE_VIEW.tabs.forEach((tab) => {
    const node = button('dc-dv-tab', `dc-dv-tab-${tab.key}`, 'dv-tab', tab.label, { 'data-tab': tab.key, role: 'tab' });
    dvTabButtons.set(tab.key, node);
    dvTabs.append(node);
  });
  const dvBody = h('div', 'dc-dv__body');
  const dvPanels = new Map();
  DEVICE_VIEW.tabs.forEach((tab) => {
    const panel = h('div', `dc-dv-panel dc-dv-panel--${tab.key}`, { 'data-control': `dc-dv-${tab.key}` });
    dvPanels.set(tab.key, panel);
    dvBody.append(panel);
  });

  // Device Config: feste Elemente (Eingaben behalten ihren Text bei Updates)
  const cfg = dvPanels.get('config');
  const renameInput = h('input', 'dc-input', { type: 'text', 'data-control': 'dc-dv-rename-input', 'aria-label': 'Gerätename' });
  const renameRow = h('div', 'dc-cfg-row');
  renameRow.append(h('span', 'dc-cfg-label', {}, 'Rename Device'), renameInput, button('dc-btn-apply', 'dc-dv-rename-apply', 'dv-rename-apply', 'Apply'));
  const dropdownRow = (label, ddName, control, values, optControl, optAction, format) => {
    const row = h('div', 'dc-cfg-row');
    const wrap = h('div', 'dc-dd-wrap');
    const btn = button('dc-dd', control, 'dv-dd', '', { 'data-dd': ddName });
    const list = h('div', 'dc-dd-list', { 'data-dd-list': ddName });
    values.forEach((value) => list.append(button('dc-dd-opt', optControl(value), optAction, format(value), { 'data-value': value })));
    wrap.append(btn, list);
    row.append(h('span', 'dc-cfg-label', {}, label), wrap);
    return { row, btn };
  };
  const srRow = dropdownRow('Sample Rate', 'samplerate', 'dc-dv-samplerate', DEVICE_CONFIG.sampleRates, (rate) => `dc-dv-sr-${rate}`, 'dv-sr-opt', khz);
  const latRow = dropdownRow('Device Latency', 'latency', 'dc-dv-latency-select', DEVICE_CONFIG.latenciesMs, (ms) => `dc-dv-lat-${latencyId(ms)}`, 'dv-lat-opt', (ms) => `${ms} ms`);
  const cfgNote = h('p', 'dc-cfg-note');
  cfg.append(h('h3', 'dc-cfg-title', {}, 'Device Config'), renameRow, srRow.row, latRow.row, cfgNote);

  dv.append(dvTitle, dvToolbar, dvTabs, dvBody);
  root.append(dv);

  // --- Fenster-Ebene (Menüs, Dialoge) ---------------------------------------------
  const layer = h('div', 'dc-layer');
  layer.hidden = true;
  root.append(layer);
  content.append(root);

  // --- Klicks -----------------------------------------------------------------------
  let actionHandler = () => {};
  root.addEventListener('click', (event) => {
    const node = event.target.closest('[data-action]');
    if (!node || !root.contains(node) || node.disabled) return;
    actionHandler(node.dataset.action, node, event);
  });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.matches('.dc-layer input')) {
      layer.querySelector('[data-default]')?.click();
    }
  });

  // --- Routing-Raster -------------------------------------------------------------------
  let gridKey = '';
  /** control → { node, state: () => string } für schnelle Updates. */
  let cells = [];

  function visibleDevices(state) {
    const term = state.ui.filterText.trim().toLowerCase();
    return Object.values(state.devices).filter((device) => !term || device.name.toLowerCase().includes(term));
  }

  function setCellState(node, value) {
    node.dataset.state = value;
    node.textContent = CROSSPOINT.symbols[value];
    node.setAttribute('aria-label', `${node.dataset.label}: ${CROSSPOINT.statusText[value]}`);
  }

  function buildGrid(state) {
    const devices = visibleDevices(state);
    const grid = h('div', 'dc-grid', { role: 'grid' });
    cells = [];
    // Spalten: 2 Beschriftungsspalten + je Sender-Gerät Kanäle oder eine Sammelspalte
    let col = 3;
    const groups = devices.map((device) => {
      const open = state.ui.expandedTx[device.id];
      const group = { device, open, start: col, span: open ? device.tx : 1 };
      col += group.span;
      return group;
    });
    const rowsCount = devices.reduce((sum, device) => sum + 1 + (state.ui.expandedRx[device.id] ? device.rx : 0), 0);
    grid.style.gridTemplateColumns = `var(--dc-devcol-w) var(--dc-chcol-w) repeat(${Math.max(col - 3, 1)}, var(--dc-cell))`;
    grid.style.gridTemplateRows = `var(--dc-devrow-h) var(--dc-chrow-h) repeat(${Math.max(rowsCount, 1)}, var(--dc-cell))`;
    const place = (node, row, column, rowSpan = 1, colSpan = 1) => {
      node.style.gridRow = `${row} / span ${rowSpan}`;
      node.style.gridColumn = `${column} / span ${colSpan}`;
      grid.append(node);
      return node;
    };

    const corner = h('div', 'dc-corner');
    corner.append(h('span', 'dc-corner__tx', {}, ROUTING.corner.transmitters), h('span', 'dc-corner__rx', {}, ROUTING.corner.receivers));
    place(corner, 1, 1, 2, 2);

    groups.forEach(({ device, open, start, span }) => {
      const symbol = open ? ROUTING.expandSymbol.open : ROUTING.expandSymbol.closed;
      place(button('dc-dev-head dc-dev-head--tx', `dc-tx-device-${device.id}`, 'toggle-tx', `${symbol} ${device.name}`, { 'data-device': device.id, 'aria-expanded': String(open), ...(span < ROUTING.narrowHeaderColumns ? { 'data-narrow': '' } : {}) }), 1, start, 1, span);
      if (open) {
        device.txLabels.forEach((label, index) => {
          place(h('div', 'dc-ch-label dc-ch-label--tx', { 'data-control': `dc-tx-${device.id}-${index + 1}` }, label), 2, start + index);
        });
      } else {
        place(h('div', 'dc-ch-label dc-ch-label--tx is-summary', {}, `${device.tx} ch`), 2, start);
      }
    });

    let row = 3;
    devices.forEach((rxDevice) => {
      const open = state.ui.expandedRx[rxDevice.id];
      const symbol = open ? ROUTING.expandSymbol.open : ROUTING.expandSymbol.closed;
      place(button('dc-dev-head dc-dev-head--rx', `dc-rx-device-${rxDevice.id}`, 'toggle-rx', `${symbol} ${rxDevice.name}`, { 'data-device': rxDevice.id, 'aria-expanded': String(open) }), row, 1, 1, 2);
      groups.forEach(({ device: txDevice, start, span }) => {
        if (open) {
          place(h('div', 'dc-xp dc-xp--blank'), row, start, 1, span);
          return;
        }
        const node = place(button('dc-xp dc-xp--summary', `dc-xp-${rxDevice.id}-${txDevice.id}`, 'toggle-rx', '', { 'data-device': rxDevice.id, 'data-label': `${rxDevice.name} ← ${txDevice.name}` }), row, start, 1, span);
        cells.push({ node, value: (s) => s.summary(Array.from({ length: rxDevice.rx }, (_, i) => {
          const sub = s.subscriptionOf(rxDevice.id, i + 1);
          return sub && sub.txDevice === txDevice.id ? s.status(rxDevice.id, i + 1) : 'none';
        })) });
      });
      row += 1;
      if (!open) return;
      rxDevice.rxLabels.forEach((label, index) => {
        const rxCh = index + 1;
        place(h('div', 'dc-ch-label dc-ch-label--rx', { 'data-control': `dc-rx-${rxDevice.id}-${rxCh}` }, label), row, 2);
        groups.forEach(({ device: txDevice, open: txOpen, start }) => {
          if (!txOpen) {
            const node = place(button('dc-xp dc-xp--summary', `dc-xp-${rxDevice.id}-${rxCh}-${txDevice.id}`, 'toggle-tx', '', { 'data-device': txDevice.id, 'data-label': `${rxDevice.name} ${label} ← ${txDevice.name}` }), row, start);
            cells.push({ node, value: (s) => {
              const sub = s.subscriptionOf(rxDevice.id, rxCh);
              return sub && sub.txDevice === txDevice.id ? s.status(rxDevice.id, rxCh) : 'none';
            } });
            return;
          }
          txDevice.txLabels.forEach((txLabel, txIndex) => {
            const txCh = txIndex + 1;
            // ANNAHME: Kreuzungen eines Geräts mit sich selbst sind ausgegraut (Loopback nicht gezeigt).
            if (txDevice.id === rxDevice.id) {
              place(h('div', 'dc-xp dc-xp--self'), row, start + txIndex);
              return;
            }
            const node = place(button('dc-xp', `dc-xp-${rxDevice.id}-${rxCh}-${txDevice.id}-${txCh}`, 'xp', '', {
              'data-rx': rxDevice.id, 'data-rx-ch': rxCh, 'data-tx': txDevice.id, 'data-tx-ch': txCh,
              'data-label': `${rxDevice.name} ${label} ← ${txLabel}@${txDevice.name}`
            }), row, start + txIndex);
            cells.push({ node, value: (s) => s.crosspoint(rxDevice.id, rxCh, txDevice.id, txCh) });
          });
        });
        row += 1;
      });
    });
    gridWrap.replaceChildren(grid);
  }

  // --- Tabellen ------------------------------------------------------------------------
  const table = (columns, rows) => `<table class="dc-table"><thead><tr>${columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;

  function renderTables(state) {
    const devices = Object.values(state.devices);
    const leader = store.leader();
    infoHost.innerHTML = table(INFO_COLUMNS, devices.map((d) => `<tr data-control="dc-info-row-${d.id}"><td>${escapeHtml(d.name)}</td><td>${escapeHtml(d.model)}</td><td>${escapeHtml(d.product)}</td><td data-control="dc-info-sr-${d.id}">${khz(d.sampleRate)}</td><td>${d.latencyMs} ms</td><td>${d.ip}</td><td>${d.mac}</td></tr>`));
    clockHost.innerHTML = table(CLOCK.columns, devices.map((d) => {
      const locked = store.isLocked(d.id);
      return `<tr data-control="dc-clock-row-${d.id}"><td>${escapeHtml(d.name)}</td>
        <td data-control="dc-clock-sync-${d.id}" class="${locked ? 'is-ok' : 'is-error'}">${locked ? CLOCK.lockedText : CLOCK.unlockedText}</td>
        <td class="${locked ? '' : 'is-error'}">${locked ? CLOCK.unmutedText : CLOCK.mutedText}</td>
        <td>${CLOCK.sourceText}</td>
        <td data-control="dc-clock-status-${d.id}" class="${d.id === leader ? 'is-leader' : ''}">${d.id === leader ? CLOCK.leaderText : CLOCK.followerText}</td>
        <td><button type="button" class="sw-btn dc-check ${d.preferredLeader ? 'is-on' : ''}" data-control="dc-clock-pref-${d.id}" data-action="clock-pref" data-device="${d.id}" aria-pressed="${d.preferredLeader}" aria-label="Preferred Leader ${escapeHtml(d.name)}">${d.preferredLeader ? '✓' : ''}</button></td></tr>`;
    }));
    networkHost.innerHTML = table(NETWORK_COLUMNS, devices.map((d) => {
      const rxCount = Object.entries(state.subscriptions).filter(([key]) => key.startsWith(`${d.id}:`)).length;
      const txCount = Object.values(state.subscriptions).filter((sub) => sub.txDevice === d.id).length;
      return `<tr data-control="dc-network-row-${d.id}"><td>${escapeHtml(d.name)}</td><td>${d.link}</td><td>–</td><td>${txCount} Flows (Demo)</td><td>${rxCount} Flows (Demo)</td><td>0</td></tr>`;
    }));
    eventsHost.innerHTML = state.events.length
      ? `<ul class="dc-events">${state.events.map((e) => `<li class="is-${e.level}"><time>${e.time}</time> ${escapeHtml(e.text)}</li>`).join('')}</ul>`
      : '<p class="dc-empty">Noch keine Ereignisse. Ändere ein Abo oder eine Einstellung.</p>';
  }

  function renderFilterLists(state) {
    const devices = visibleDevices(state);
    const list = (side) => devices.map((d) => `<div class="dc-filter__item">${escapeHtml(d.name)} <small>${side === 'rx' ? d.totalRx : d.totalTx} ch</small></div>`).join('');
    filterLists.rx.innerHTML = list('rx');
    filterLists.tx.innerHTML = list('tx');
  }

  /** Aktive Abos als Liste „Empfänger ← Sender“, sortiert nach Empfänger. */
  function renderSubscriptions(state) {
    const rows = Object.entries(state.subscriptions).map(([key, sub]) => {
      const [rxId, rxCh] = key.split(':');
      const rx = state.devices[rxId];
      const tx = state.devices[sub.txDevice];
      const value = store.status(rxId, Number(rxCh));
      return { rxId, rxCh: Number(rxCh), text: rx.name + ' ' + rx.rxLabels[Number(rxCh) - 1] + ' ← ' + tx.txLabels[sub.txChannel - 1] + '@' + tx.name, value };
    }).sort((a, b) => a.rxId.localeCompare(b.rxId) || a.rxCh - b.rxCh);
    subsList.replaceChildren(...rows.map((row) => {
      const li = h('li', 'dc-subs__item', { 'data-state': row.value, 'data-control': 'dc-subs-' + row.rxId + '-' + row.rxCh });
      li.append(h('span', 'dc-subs__sym', {}, CROSSPOINT.symbols[row.value]), h('span', '', {}, row.text));
      return li;
    }));
    if (!rows.length) subsList.replaceChildren(h('li', 'dc-empty', {}, ROUTING_FOOT.subsEmpty));
  }

  function renderDeviceView(state) {
    const view = state.ui.deviceView;
    dv.hidden = !view.open;
    if (!view.open) return;
    const device = state.devices[view.device];
    dvTitleText.textContent = `Device View – ${device.name}`;
    dvDeviceBtn.textContent = `${device.name} ▾`;
    dvTabButtons.forEach((node, key) => { node.classList.toggle('is-active', key === view.tab); node.setAttribute('aria-selected', String(key === view.tab)); });
    dvPanels.forEach((node, key) => { node.hidden = key !== view.tab; });
    root.querySelectorAll('[data-dd-list]').forEach((node) => { node.hidden = node.dataset.ddList !== state.ui.dropdown; });

    const rxRows = device.rxLabels.map((label, index) => {
      const sub = store.subscriptionOf(device.id, index + 1);
      const value = store.status(device.id, index + 1);
      const tx = sub ? state.devices[sub.txDevice] : null;
      const source = tx ? `${escapeHtml(tx.txLabels[sub.txChannel - 1])}@${escapeHtml(tx.name)}` : '–';
      return `<tr data-control="dc-dv-rx-${index + 1}"><td>${pad(index + 1)}</td><td>${escapeHtml(label)}</td><td>${source}</td><td class="is-${value}">${CROSSPOINT.statusText[value]}</td></tr>`;
    });
    dvPanels.get('receive').innerHTML = table(['Channel', 'Name', 'Connected To', 'Status'], rxRows);
    const txRows = device.txLabels.map((label, index) => `<tr><td>${pad(index + 1)}</td><td><button type="button" class="sw-btn dc-label-btn" data-control="dc-dv-tx-label-${index + 1}" data-action="dv-tx-label" data-channel="${index + 1}">${escapeHtml(label)}</button></td><td><span class="dc-signal"></span></td></tr>`);
    dvPanels.get('transmit').innerHTML = table(['Channel', 'Channel Label (antippen zum Umbenennen)', 'Signal'], txRows);
    const locked = store.isLocked(device.id);
    const leader = store.leader() === device.id;
    dvPanels.get('status').innerHTML = `<dl class="dc-kv">
      <dt>Product</dt><dd>${escapeHtml(device.model)}</dd>
      <dt>Primary Address</dt><dd>${device.ip}</dd>
      <dt>Link Speed</dt><dd>${device.link}</dd>
      <dt>Sample Rate</dt><dd>${khz(device.sampleRate)}</dd>
      <dt>Clock</dt><dd data-control="dc-dv-status-clock" class="${locked ? 'is-ok' : 'is-error'}">${leader ? CLOCK.leaderText : CLOCK.followerText} · ${locked ? CLOCK.lockedText : CLOCK.unlockedText}</dd>
      <dt>Channels</dt><dd>${device.totalRx} RX / ${device.totalTx} TX</dd></dl>`;
    const maxIndex = DEVICE_VIEW.latencyBarLabels.indexOf(String(device.latencyMs));
    dvPanels.get('latency').innerHTML = `<p class="dc-lat-head">Device Latency: <strong>${device.latencyMs} ms</strong> – alle Pakete müssen links der roten Linie ankommen.</p>
      <div class="dc-lat-chart" data-control="dc-dv-latency-chart">${DEVICE_VIEW.latencyBars.map((value, index) => `<div class="dc-lat-bar ${index === maxIndex ? 'is-limit' : ''}"><span style="height:${Math.round(value * 100)}%"></span><small>${DEVICE_VIEW.latencyBarLabels[index]}</small></div>`).join('')}</div>`;
    if (renameInput.dataset.device !== device.id) {
      renameInput.value = device.name;
      renameInput.dataset.device = device.id;
    }
    srRow.btn.textContent = `${khz(device.sampleRate)} ▾`;
    latRow.btn.textContent = `${device.latencyMs} ms ▾`;
    root.querySelectorAll('[data-action="dv-sr-opt"]').forEach((node) => node.classList.toggle('is-active', Number(node.dataset.value) === device.sampleRate));
    root.querySelectorAll('[data-action="dv-lat-opt"]').forEach((node) => node.classList.toggle('is-active', Number(node.dataset.value) === device.latencyMs));
    cfgNote.textContent = locked
      ? 'Alle Geräte, die Audio austauschen, brauchen dieselbe Sample Rate.'
      : `Achtung: ${device.name} läuft mit einer anderen Sample Rate als der Clock-Leader – Abos werden rot.`;
  }

  function render() {
    const state = store.get();
    tabButtons.forEach((node, key) => { node.classList.toggle('is-active', key === state.ui.tab); node.setAttribute('aria-selected', String(key === state.ui.tab)); });
    panels.forEach((node, key) => { node.hidden = key !== state.ui.tab; });
    filter.hidden = !state.ui.filterVisible;
    if (filterInput.value !== state.ui.filterText) filterInput.value = state.ui.filterText;
    const key = JSON.stringify([state.ui.expandedRx, state.ui.expandedTx, state.ui.filterText, Object.values(state.devices).map((d) => [d.name, d.txLabels, d.rxLabels])]);
    if (key !== gridKey) { gridKey = key; buildGrid(state); }
    cells.forEach(({ node, value }) => setCellState(node, value(store)));
    renderFilterLists(state);
    renderTables(state);
    renderSubscriptions(state);
    const errors = store.errorCount();
    const allLocked = Object.keys(state.devices).every((id) => store.isLocked(id));
    statusClock.dataset.state = allLocked ? 'ok' : 'error';
    statusEvents.dataset.state = errors ? 'error' : 'ok';
    statusEvents.textContent = errors ? `${STATUS_BAR.eventsLabel} (${errors})` : STATUS_BAR.eventsLabel;
    renderDeviceView(state);
  }

  return {
    root,
    layer,
    render,
    readInput: (selector) => root.querySelector(selector)?.value ?? '',
    onAction(fn) { actionHandler = fn; }
  };
}
