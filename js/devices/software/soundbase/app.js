/**
 * soundbase/app.js – Aufbau der schematischen SoundBase-Oberfläche (App Coord).
 * Feste Leisten werden einmal gebaut; der Inhalt der Ansicht wird bei
 * Änderungen neu gezeichnet. Klicks über data-action (device.js).
 */
import { CSS_VARS, APPS, NAV, PROJECT, SPECTRUM, TELEMETRY } from './config.js';
import { applyCssVars, escapeHtml } from '../shared/components.js';

function h(tag, className = '', attrs = {}, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([key, value]) => { if (value !== undefined && value !== null) node.setAttribute(key, value); });
  if (text !== undefined) node.textContent = text;
  return node;
}
const btn = (className, control, action, text, extra = {}) => h('button', `sw-btn ${className}`, { type: 'button', 'data-control': control, 'data-action': action, ...extra }, text);
const pct = (mhz) => ((mhz - SPECTRUM.minMhz) / (SPECTRUM.maxMhz - SPECTRUM.minMhz)) * 100;
const STATUS_TEXT = { new: 'Nicht koordiniert', coordinated: 'Koordiniert', deployed: 'Übertragen' };

/**
 * @param {HTMLElement} content
 * @param {ReturnType<import('./state.js').createSoundbaseState>} store
 */
export function buildSoundbaseApp(content, store) {
  content.innerHTML = '';
  const root = h('div', 'sw-app sb-app');
  applyCssVars(root, CSS_VARS);

  const top = h('div', 'sb-top');
  top.append(h('span', 'sb-brand', { 'data-control': 'sb-brand' }, 'SoundBase'), h('span', 'sb-project', { 'data-control': 'sb-project' }, `${PROJECT.name} · ${PROJECT.site}`));
  const apps = h('div', 'sb-apps', { role: 'tablist' });
  APPS.forEach((app) => apps.append(btn('sb-app-btn', `sb-app-${app.key}`, 'app', app.label, { 'data-app': app.key, title: app.hint })));
  const right = h('div', 'sb-top__right');
  right.append(
    h('span', 'sb-pill is-ok', { 'data-control': 'sb-sync' }, '● Synced'),
    h('span', 'sb-pill', { 'data-control': 'sb-desktop' }, 'Desktop verbunden'),
    h('span', 'sb-collab', { 'data-control': 'sb-collab' }, PROJECT.collaborators.join(' · '))
  );
  top.append(apps, right);
  root.append(top);

  const body = h('div', 'sb-body');
  const nav = h('nav', 'sb-nav', { 'data-control': 'sb-nav' });
  NAV.forEach((item) => nav.append(btn('sb-nav-btn', `sb-nav-${item.key}`, 'view', item.label, { 'data-view': item.key })));
  const main = h('div', 'sb-main');
  const toolbar = h('div', 'sb-toolbar');
  toolbar.append(
    btn('sb-tbtn', 'sb-add', 'add', '+ Add device'),
    btn('sb-tbtn', 'sb-discover', 'discover', 'Discover'),
    btn('sb-tbtn is-primary', 'sb-coordinate', 'coordinate', 'Coordinate'),
    btn('sb-tbtn', 'sb-deploy', 'deploy', 'Deploy')
  );
  const view = h('div', 'sb-view');
  main.append(toolbar, view);
  const info = h('aside', 'sb-info', { 'data-control': 'sb-info' });
  info.innerHTML = `<h3>Was ist SoundBase?</h3>
    <p>Eine Online-Plattform für Audio-Teams (soundbase.app). Ein Projekt enthält alles, alle Mitarbeitenden sehen Änderungen live.</p>
    <ul><li><strong>Coord</strong> – Funkfrequenzen koordinieren, Empfänger steuern und überwachen</li><li><strong>Nexus</strong> – Intercom</li><li><strong>Harmony</strong> – Stageplot, Input-Liste, Patch, RTA</li><li><strong>Dashboard</strong> – Projekt, Crew, Logistik</li></ul>
    <p class="sb-info__ask">Schematische Demo nach der öffentlichen Doku. Meinst du ein anderes „Soundbase“? Schreib mir Hersteller oder Link, dann baue ich es um.</p>`;
  body.append(nav, main, info);
  root.append(body);

  const layer = h('div', 'sb-layer');
  layer.hidden = true;
  root.append(layer);
  content.append(root);

  let actionHandler = () => {};
  root.addEventListener('click', (event) => {
    const node = event.target.closest('[data-action]');
    if (node && root.contains(node)) actionHandler(node.dataset.action, node, event);
  });

  function inventory(state) {
    const rows = state.channels.map((c) => `<tr data-control="sb-row-${c.id}"><td>${c.id}</td><td>${escapeHtml(c.name)}</td><td>${escapeHtml(store.model(c.model)?.label ?? '')}</td><td>${escapeHtml(SPECTRUM.bands[store.model(c.model)?.band] ?? '')}</td><td data-control="sb-freq-cell-${c.id}" class="sb-mono">${c.freq ? `${c.freq.toFixed(3)} MHz` : '–'}</td><td><span class="sb-status is-${c.status}">${STATUS_TEXT[c.status]}</span></td></tr>`).join('');
    return `<div class="sb-card" data-control="sb-inventory"><div class="sb-card__title">Inventory · ${state.channels.length} Kanäle${state.discovered ? ' · Empfänger gefunden' : ''}</div>
      <table class="sb-table"><thead><tr><th>#</th><th>Name</th><th>Gerät</th><th>Band</th><th>Frequenz</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function spectrum(state) {
    const grid = [];
    for (let mhz = SPECTRUM.minMhz; mhz <= SPECTRUM.maxMhz; mhz += SPECTRUM.gridStepMhz) grid.push(`<span class="sb-spec__grid" style="left:${pct(mhz)}%"><small>${mhz}</small></span>`);
    const tv = SPECTRUM.tvBlocks.map(([a, b]) => `<span class="sb-spec__tv" style="left:${pct(a)}%;width:${pct(b) - pct(a)}%">TV</span>`).join('');
    const markers = state.channels.filter((c) => c.freq).map((c) => `<span class="sb-spec__marker" data-control="sb-freq-${c.id}" style="left:${pct(c.freq)}%" title="${escapeHtml(c.name)} ${c.freq.toFixed(3)} MHz"><small>${escapeHtml(c.name)}</small></span>`).join('');
    return `<div class="sb-card"><div class="sb-card__title">Spectrum · ${SPECTRUM.minMhz}–${SPECTRUM.maxMhz} MHz</div>
      <div class="sb-spec" data-control="sb-spectrum">${grid.join('')}${tv}${markers}</div>
      <p class="sb-note">Grau = belegte TV-Kanäle (Demo). Farbige Linien = koordinierte Frequenzen.</p></div>`;
  }

  function monitoring(state) {
    const tiles = state.channels.filter((c) => c.status === 'deployed').map((c, i) => {
      const k = i % TELEMETRY.rf.length;
      return `<div class="sb-tile" data-control="sb-mon-${c.id}"><div class="sb-tile__name">${escapeHtml(c.name)} <small>${c.freq.toFixed(3)} MHz</small></div>
        <div class="sb-meter"><span>RF</span><i style="width:${TELEMETRY.rf[k] * 100}%"></i></div>
        <div class="sb-meter is-audio"><span>Audio</span><i style="width:${TELEMETRY.audio[k] * 100}%"></i></div>
        <div class="sb-meter is-batt"><span>Akku</span><i style="width:${TELEMETRY.battery[k] * 100}%"></i></div></div>`;
    }).join('');
    return `<div class="sb-card"><div class="sb-card__title">Monitoring (Desktop · live)</div>${tiles ? `<div class="sb-tiles">${tiles}</div>` : '<p class="sb-note">Noch keine Daten – zuerst Frequenzen koordinieren und mit Deploy übertragen.</p>'}</div>`;
  }

  function reports() {
    return `<div class="sb-card"><div class="sb-card__title">Reports</div>
      <p>Ein Site Report ist ein Link, der sich beim Arbeiten live aktualisiert – auch für Leute ohne SoundBase-Konto, optional mit Passwort.</p>
      <button type="button" class="sw-btn sb-tbtn is-primary" data-control="sb-report-share" data-action="none">Report-Link kopieren</button></div>`;
  }

  function otherApp(app) {
    const entry = APPS.find((a) => a.key === app);
    return `<div class="sb-card" data-control="sb-other-app"><div class="sb-card__title">${escapeHtml(entry.label)} – ${escapeHtml(entry.hint)}</div><p class="sb-note">In dieser Demo ist nur Coord nachgebaut. Wechsle oben zu Coord.</p></div>`;
  }

  function render() {
    const state = store.get();
    apps.querySelectorAll('[data-app]').forEach((n) => n.classList.toggle('is-active', n.dataset.app === state.app));
    nav.querySelectorAll('[data-view]').forEach((n) => n.classList.toggle('is-active', n.dataset.view === state.view));
    const coord = state.app === 'coord';
    nav.hidden = !coord;
    toolbar.hidden = !coord;
    const html = !coord ? otherApp(state.app)
      : state.view === 'spectrum' ? spectrum(state)
        : state.view === 'monitoring' ? monitoring(state)
          : state.view === 'reports' ? reports()
            : inventory(state);
    if (view.innerHTML !== html) view.innerHTML = html;
  }

  return { root, layer, render, onAction(fn) { actionHandler = fn; } };
}
