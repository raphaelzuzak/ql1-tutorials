/**
 * logic-pro/app.js – Aufbau und Bedienung der schematischen Logic-Pro-Oberfläche.
 *
 * Feste Bereiche (Control Bar, Spalten) werden einmal gebaut; Inspector,
 * Spurköpfe/-bereich und Mixer werden nur neu gezeichnet, wenn sich ihr Inhalt
 * ändert (nicht bei jedem Transport-Tick). Klicks laufen über data-action,
 * Ziehen (Fader, Pan, Send-Pegel) über data-drag – beides zentral hier.
 */
import { CSS_VARS, TRANSPORT, LEVELS, SLOTS, TYPE_SHORT, FADER_SCALE, TYPE_ICON, PLUGIN_WINDOW, MENU_BAR, MENU_DROPDOWNS, AUTOMATION, REGION_LOOK, EDITOR, LIBRARY, BROWSER } from './config.js';
import { ensureLogicStyles } from './style.js';
import { pluginLabel, formatDb } from './state.js';
import { applyCssVars, escapeHtml } from '../shared/components.js';

function h(tag, className = '', attrs = {}, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([key, value]) => { if (value !== undefined && value !== null) node.setAttribute(key, value); });
  if (text !== undefined) node.textContent = text;
  return node;
}
const btn = (className, control, action, text, extra = {}) => h('button', `sw-btn ${className}`, { type: 'button', 'data-control': control, 'data-action': action, ...extra }, text);
const attr = (value) => escapeHtml(String(value));
/** Fader-Stellung 0..1 aus dB (linear im dB-Bereich – vereinfachte Skala). */
// ANNAHME: Lineare dB-Skala statt der echten Logic-Faderkurve.
const faderPos = (db) => (Math.max(LEVELS.minDb, db) - LEVELS.minDb) / (LEVELS.maxDb - LEVELS.minDb);
const panAngle = (pan) => (pan / LEVELS.panMax) * 135;

/**
 * @param {HTMLElement} content
 * @param {ReturnType<import('./state.js').createLogicState>} store
 */
export function buildLogicApp(content, store) {
  content.innerHTML = '';
  ensureLogicStyles();
  const root = h('div', 'sw-app lp-app');
  applyCssVars(root, CSS_VARS);
  const menubar = h('div', 'lp-menubar', { 'data-control': 'lp-menubar' });
  const menuKey = (name) => name.toLowerCase().replace(/\s+/g, '-');
  MENU_BAR.forEach((name, i) => {
    const key = menuKey(name);
    const control = `lp-menu-${key}`;
    if (MENU_DROPDOWNS[key]) menubar.append(h('button', 'sw-btn lp-menubar__item is-menu', { type: 'button', 'data-control': control, 'data-action': 'menu-open', 'data-menu': key, 'aria-haspopup': 'menu' }, name));
    else menubar.append(h('span', i === 0 ? 'lp-menubar__item is-app' : 'lp-menubar__item', { 'data-control': control }, name));
  });
  root.append(menubar);
  const dropdown = h('div', 'lp-dropdown', { role: 'menu', 'data-control': 'lp-dropdown' });
  dropdown.hidden = true;
  root.append(dropdown);
  root.append(h('div', 'lp-titlebar', { 'data-control': 'lp-titlebar' }, 'Demo-Projekt – Spuren'));

  // --- Control Bar ------------------------------------------------------------
  const cbar = h('div', 'lp-cbar', { 'data-control': 'lp-control-bar' });
  const left = h('div', 'lp-cbar__group');
  left.append(
    btn('lp-cbtn', 'lp-btn-library', 'ui-library', 'Library'),
    btn('lp-cbtn', 'lp-btn-inspector', 'ui-inspector', 'Inspector'),
    btn('lp-cbtn', 'lp-btn-mixer', 'ui-mixer', 'Mixer (X)'),
    btn('lp-cbtn', 'lp-btn-editors', 'ui-editors', 'Editors')
  );
  const transport = h('div', 'lp-cbar__group lp-transport');
  transport.append(
    btn('lp-tbtn', 'lp-transport-rewind', 'tr-rewind', '◀◀', { 'aria-label': 'Zurückspulen' }),
    btn('lp-tbtn', 'lp-transport-forward', 'tr-forward', '▶▶', { 'aria-label': 'Vorspulen' }),
    btn('lp-tbtn', 'lp-transport-stop', 'tr-stop', '■', { 'aria-label': 'Stopp' }),
    btn('lp-tbtn', 'lp-transport-play', 'tr-play', '▶', { 'aria-label': 'Wiedergabe' }),
    btn('lp-tbtn lp-tbtn--rec', 'lp-transport-record', 'tr-record', '●', { 'aria-label': 'Aufnahme' }),
    btn('lp-tbtn', 'lp-cycle', 'tr-cycle', '⟲', { 'aria-label': 'Cycle' })
  );
  const lcd = h('div', 'lp-lcd', { 'data-control': 'lp-lcd' });
  const lcdPos = h('span', 'lp-lcd__pos');
  // LCD wie in Logic: Positionsanzeige (Takt  Beat), darunter Tempo, Taktart und Tonart mit kleinen Beschriftungen.
  const lcdCell = (label, value) => { const cell = h('span', 'lp-lcd__item'); cell.append(h('small', 'lp-lcd__label', {}, label), h('span', '', {}, value)); return cell; };
  const lcdPosWrap = h('span', 'lp-lcd__poswrap');
  lcdPosWrap.append(lcdPos, h('small', 'lp-lcd__label lp-lcd__label--pos', {}, 'TAKT   BEAT'));
  lcd.append(lcdPosWrap, lcdCell('TEMPO', `${TRANSPORT.tempoBpm}`), lcdCell('TAKTART', TRANSPORT.signature), lcdCell('TONART', TRANSPORT.key));
  const right = h('div', 'lp-cbar__group');
  right.append(btn('lp-cbtn', 'lp-metronome', 'tr-metronome', 'Metronom'), btn('lp-cbtn', 'lp-countin', 'ui-none', '1 2 3 4'), btn('lp-cbtn', 'lp-btn-browser', 'ui-browser', 'Browser'));
  cbar.append(left, transport, lcd, right);
  root.append(cbar);

  // --- Hauptbereich ---------------------------------------------------------------
  const main = h('div', 'lp-main');
  const inspector = h('aside', 'lp-inspector', { 'data-control': 'lp-inspector' });
  const work = h('div', 'lp-work');
  const ttool = h('div', 'lp-ttool');
  ttool.append(btn('lp-addtrack', 'lp-track-new', 'track-new', '+', { 'aria-label': 'Neue Spur', title: 'Neue Spur (Option-Cmd-N)' }), h('span', 'lp-ttool__label', {}, 'Spuren'), btn('lp-autobtn', 'lp-btn-automation', 'ui-automation', 'Automation (A)', { title: 'Automation ein-/ausblenden (A)' }));
  const tracksArea = h('div', 'lp-tracks', { 'data-control': 'lp-tracks-area' });
  const heads = h('div', 'lp-heads');
  const lanesWrap = h('div', 'lp-lanes-wrap');
  const ruler = h('div', 'lp-ruler', { 'data-control': 'lp-ruler' });
  const lanes = h('div', 'lp-lanes');
  const playhead = h('div', 'lp-playhead', { 'data-control': 'lp-playhead' });
  const cycle = h('div', 'lp-cycle-range');
  cycle.style.left = `calc(${TRANSPORT.cycle.start - 1} * var(--lp-bar-w))`;
  cycle.style.width = `calc(${TRANSPORT.cycle.length} * var(--lp-bar-w))`;
  for (let bar = 1; bar <= TRANSPORT.bars; bar++) ruler.append(h('span', 'lp-ruler__bar', {}, String(bar)));
  ruler.append(cycle);
  lanesWrap.append(ruler, lanes, playhead);
  tracksArea.append(heads, lanesWrap);
  const mixer = h('div', 'lp-mixer', { 'data-control': 'lp-mixer' });
  const editor = h('div', 'lp-editor', { 'data-control': 'lp-editor' });
  editor.hidden = true;
  work.append(ttool, tracksArea, editor, mixer);
  const library = h('aside', 'lp-library', { 'data-control': 'lp-library' });
  const browserPanel = h('aside', 'lp-browser', { 'data-control': 'lp-browser' });
  main.append(library, inspector, work, browserPanel);
  root.append(main);

  const layer = h('div', 'lp-layer');
  layer.hidden = true;
  root.append(layer);
  content.append(root);

  // --- Klicks und Ziehen ---------------------------------------------------------------
  let actionHandler = () => {};
  root.addEventListener('click', (event) => {
    const node = event.target.closest('[data-action]');
    if (!node || !root.contains(node)) return;
    actionHandler(node.dataset.action, node, event);
  });
  let drag = null;
  // Plugin-Regler: Im Tutorial fängt die Zoom-Zone pointerdown ab (Zone deckt das Plugin-Fenster).
  // mousedown kommt trotzdem an – Start daher auch über mousedown (Maus) bzw. touchstart (Touch).
  const startPluginDrag = (event, x, y, id) => {
    const node = event.target.closest?.('[data-drag="plugin"]');
    if (!node || drag) return;
    const scale = content.getBoundingClientRect().height / content.offsetHeight || 1;
    drag = { kind: 'plugin', strip: node.dataset.strip, plugin: node.dataset.plugin, index: Number(node.dataset.index), node, startY: y, start: Number(node.dataset.value), scale, id };
  };
  root.addEventListener('mousedown', (event) => startPluginDrag(event, event.clientX, event.clientY, null));
  root.addEventListener('touchstart', (event) => { const t = event.touches[0]; if (t) startPluginDrag(event, t.clientX, t.clientY, null); }, { passive: true });
  window.addEventListener('mousemove', (event) => { if (drag?.kind === 'plugin' && drag.id === null) movePlugin(event.clientY); });
  window.addEventListener('touchmove', (event) => { const t = event.touches[0]; if (t && drag?.kind === 'plugin' && drag.id === null) movePlugin(t.clientY); }, { passive: true });
  window.addEventListener('mouseup', () => { if (drag?.id === null) drag = null; });
  window.addEventListener('touchend', () => { if (drag?.id === null) drag = null; });
  function movePlugin(clientY) {
    const dy = (drag.startY - clientY) / drag.scale;
    store.actions.setPluginKnob(drag.strip, drag.plugin, drag.index, drag.start + dy * PLUGIN_WINDOW.perPixel);
    const v = store.actions.pluginKnob(drag.strip, drag.plugin, drag.index);
    drag.node.dataset.value = String(v);
    drag.node.setAttribute('aria-valuenow', String(v));
    drag.node.style.setProperty('--angle', `${(v / 100 - 0.5) * 270}deg`);
    const out = drag.node.parentElement.querySelector('.lp-pwin__val');
    if (out) out.textContent = `${v} %`;
  }
  root.addEventListener('pointerdown', (event) => {
    const node = event.target.closest('[data-drag]');
    if (!node) return;
    const scale = content.getBoundingClientRect().height / content.offsetHeight || 1;
    drag = { kind: node.dataset.drag, strip: node.dataset.strip, slot: node.dataset.slot, plugin: node.dataset.plugin, index: Number(node.dataset.index), node, startY: event.clientY, start: Number(node.dataset.value), scale, id: event.pointerId };
  });
  window.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dy = (drag.startY - event.clientY) / drag.scale;
    if (drag.kind === 'plugin') {
      // Regler im Plugin-Fenster: Zustand merken und Anzeige direkt nachführen (Fenster wird nicht neu gezeichnet).
      if (drag.id !== null) movePlugin(event.clientY);
      return;
    }
    if (drag.kind === 'pan') store.actions.setPan(drag.strip, drag.start + dy * LEVELS.panPerPixel);
    else if (drag.kind === 'send') store.actions.setSendLevel(drag.strip, drag.slot, drag.start + dy * LEVELS.dbPerPixel);
    else store.actions.setVolume(drag.strip, drag.start + dy * LEVELS.dbPerPixel);
  }, { passive: true });
  const endDrag = () => { drag = null; };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // --- Channel Strips ----------------------------------------------------------------------
  /**
   * @param {Object} s       Strip-Daten (Spur, Aux oder Stereo Out)
   * @param {string} prefix  data-control-Präfix (lp-cs, lp-aux, lp-out, lp-mx-<ref>)
   * @param {string} ref     Strip-Referenz für Aktionen (Spur-ID, aux<n>, out)
   * @param {{ compact?: boolean, name: string, input?: string, output?: string, sends?: boolean }} o
   */
  function stripHtml(s, prefix, ref, o) {
    const fx = s.fx.map((plugin, i) => `<button type="button" class="sw-btn lp-slot is-filled" data-control="${prefix}-fx-${i + 1}" data-action="fx-slot" data-strip="${attr(ref)}" data-slot="${i + 1}">${escapeHtml(pluginLabel(plugin))}</button>`);
    if (s.fx.length < SLOTS.fx) fx.push(`<button type="button" class="sw-btn lp-slot" data-control="${prefix}-fx-${s.fx.length + 1}" data-action="fx-slot" data-strip="${attr(ref)}" data-slot="${s.fx.length + 1}" aria-label="Freier Audio-FX-Slot"></button>`);
    let sends = '';
    if (o.sends) {
      const rows = s.sends.map((send, i) => `<div class="lp-send"><button type="button" class="sw-btn lp-slot is-filled lp-slot--send" data-control="${prefix}-send-${i + 1}" data-action="send-slot" data-strip="${attr(ref)}" data-slot="${i + 1}">Bus ${send.bus}</button><span class="lp-knob lp-knob--send" data-control="${prefix}-send-${i + 1}-level" data-drag="send" data-strip="${attr(ref)}" data-slot="${i + 1}" data-value="${send.level}" title="${formatDb(send.level)} dB" style="--angle:${(faderPos(send.level) - 0.5) * 270}deg"></span></div>`);
      if (s.sends.length < SLOTS.sends) rows.push(`<div class="lp-send"><button type="button" class="sw-btn lp-slot lp-slot--send" data-control="${prefix}-send-${s.sends.length + 1}" data-action="send-slot" data-strip="${attr(ref)}" data-slot="${s.sends.length + 1}" aria-label="Freier Send-Slot"></button></div>`);
      sends = `<div class="lp-sec-label">Sends</div>${rows.join('')}`;
    }
    const pos = faderPos(s.volume);
    // Ergänzte Zeilen wie im Original (dekorativ, ohne eigene Aktion): Gain Reduction, MIDI FX, Group, Automation, Symbol, Pegel.
    const kind = o.kind ?? 'audio';
    // Im Mixer bekommt jede Spur die MIDI-FX-Zeile (bei Nicht-Instrumenten als leerer Platzhalter), damit alle Kanalzüge dasselbe Zeilenraster haben.
    const midiFx = kind === 'instrument' ? `<div class="lp-slot lp-slot--midi" aria-hidden="true">MIDI FX</div>` : (o.compact ? '<div class="lp-slot lp-slot--empty lp-slot--midi-ph" aria-hidden="true"></div>' : '');
    const gr = `<div class="lp-gr" data-control="${prefix}-gr" aria-hidden="true"><i></i></div>`;
    const eq = `<div class="lp-eq-thumb" data-control="${prefix}-eq" aria-hidden="true"><span></span></div>`;
    return `
      <button type="button" class="sw-btn lp-slot lp-slot--setting" data-control="${prefix}-setting" data-action="ui-none">Setting</button>${gr}${eq}
      ${midiFx}
      ${o.input ? `<button type="button" class="sw-btn lp-slot lp-slot--io" data-control="${prefix}-input" data-action="${prefix === 'lp-cs' ? 'input-slot' : 'ui-none'}">${escapeHtml(o.input)}</button>` : '<div class="lp-slot lp-slot--empty"></div>'}
      <div class="lp-sec-label">Audio FX</div>${o.compact ? `<div class="lp-fx-stack">${fx.join('')}</div>` : fx.join('')}
      ${o.compact ? `<div class="lp-sends-stack">${sends}</div>` : sends}
      ${o.output ? `<button type="button" class="sw-btn lp-slot lp-slot--io" data-control="${prefix}-output" data-action="ui-none">${escapeHtml(o.output)}</button>` : (o.compact ? '<div class="lp-slot lp-slot--empty lp-slot--out-ph" aria-hidden="true"></div>' : '')}
      <div class="lp-slot lp-slot--group" aria-hidden="true">Group</div>
      <div class="lp-slot lp-slot--autom" aria-hidden="true">Read</div>
      <span class="lp-strip__icon lp-strip__icon--${kind}" aria-hidden="true"><i></i></span>
      <div class="lp-strip__lower">
        <span class="lp-knob lp-knob--pan" data-control="${prefix}-pan" data-drag="pan" data-strip="${attr(ref)}" data-value="${s.pan ?? 0}" title="Pan ${s.pan ?? 0}" style="--angle:${panAngle(s.pan ?? 0)}deg"></span>
        <div class="lp-peak" aria-hidden="true"><span>${formatDb(s.volume)}</span><span class="lp-peak__max">${formatDb(s.volume)}</span></div>
        <div class="lp-db">${formatDb(s.volume)}</div>
        <div class="lp-meter" aria-hidden="true"><i></i></div><div class="lp-faderbox"><i class="lp-fader__scale" aria-hidden="true">${FADER_SCALE.map((db) => `<b style="bottom:calc(${faderPos(db)} * (100% - 16px) + 8px)">${db > 0 ? '+' + db : db}</b>`).join('')}</i><div class="lp-fader" data-control="${prefix}-fader" data-drag="fader" data-strip="${attr(ref)}" data-value="${s.volume}"><span class="lp-fader__cap" style="bottom:calc(${pos} * (100% - 16px))"></span></div></div>
        ${'mute' in s ? `<div class="lp-ms"><button type="button" class="sw-btn lp-m ${s.mute ? 'is-on' : ''}" data-control="${prefix}-mute" data-action="strip-mute" data-strip="${attr(ref)}">M</button><button type="button" class="sw-btn lp-s ${s.solo ? 'is-on' : ''}" data-control="${prefix}-solo" data-action="strip-solo" data-strip="${attr(ref)}">S</button></div>` : ''}
      </div>
      <div class="lp-strip__name">${escapeHtml(o.name)}</div>`;
  }

  let keys = { inspector: '', tracks: '', mixer: '', library: '', browser: '', dropdown: '', editor: '' };

  function renderLibrary(state) {
    const t = store.track(state.selected);
    const key = JSON.stringify([state.ui.library, t?.id, t?.patch, t?.type]);
    if (key === keys.library) return;
    keys.library = key;
    library.hidden = !state.ui.library;
    if (!state.ui.library || !t) { library.innerHTML = ''; return; }
    const groups = t.type === 'instrument' ? LIBRARY.instrument : LIBRARY.audio;
    library.innerHTML = `<div class="lp-side__head lp-lib__title"><span>Library</span><small>${escapeHtml(t.name)}</small></div><div class="lp-lib__search" aria-hidden="true"><i></i><span>Suchen</span></div><div class="lp-lib__cols"><div class="lp-lib__cats">${groups.map((g, i) => `<div class="lp-lib__group ${i === 0 ? 'is-active' : ''}" data-control="lp-library-group"><i aria-hidden="true"></i>${escapeHtml(g.group)}</div>`).join('')}</div><div class="lp-lib__patches">` + groups.map((g) => g.items.map((item) => `<button type="button" class="sw-btn lp-lib__item ${t.patch === item ? 'is-active' : ''}" data-control="lp-library-patch" data-action="lib-patch" data-patch="${attr(item)}"><i class="lp-lib__icon lp-lib__icon--${t.type}" aria-hidden="true"></i><span>${escapeHtml(item)}</span></button>`).join('')).join('') + `</div></div>`;
  }

  function renderBrowser(state) {
    const key = JSON.stringify([state.ui.browser, state.tracks.map((t) => t.name)]);
    if (key === keys.browser) return;
    keys.browser = key;
    browserPanel.hidden = !state.ui.browser;
    if (!state.ui.browser) { browserPanel.innerHTML = ''; return; }
    browserPanel.innerHTML = `<div class="lp-side__head">${BROWSER.tabs.map((tab, i) => `<span class="lp-browser__tab ${i === 0 ? 'is-active' : ''}" data-control="lp-browser-tab">${escapeHtml(tab)}</span>`).join('')}</div>`
      + BROWSER.loops.map((loop) => `<div class="lp-browser__item" data-control="lp-browser-loop">${escapeHtml(loop)}</div>`).join('')
      + `<div class="lp-lib__group">Projekt-Audio</div>` + state.tracks.filter((t) => t.type === 'audio').map((t) => `<div class="lp-browser__item" data-control="lp-browser-file">${escapeHtml(t.name)}.wav</div>`).join('');
  }

  function renderInspector(state) {
    const t = store.track(state.selected);
    const send = t?.sends[0];
    const aux = send ? store.aux(send.bus) : null;
    const key = JSON.stringify([state.ui.inspector, t, aux, state.stereoOut]);
    if (key === keys.inspector) return;
    keys.inspector = key;
    inspector.hidden = !state.ui.inspector;
    if (!t) { inspector.innerHTML = ''; return; }
    const rightStrip = aux
      ? `<div class="lp-strip lp-strip--aux" data-control="lp-aux-strip"><span class="lp-zoom-anchor" data-control="lp-aux-strip-zone" aria-hidden="true"></span>${stripHtml(aux, 'lp-aux', aux.id, { name: aux.name, input: aux.input, output: aux.output, kind: 'aux' })}</div>`
      : `<div class="lp-strip lp-strip--out" data-control="lp-out-strip">${stripHtml(state.stereoOut, 'lp-out', 'out', { name: 'Stereo Out', kind: 'out' })}</div>`;
    inspector.innerHTML = `<div class="lp-insp__head" data-control="lp-inspector-region">Region: ${escapeHtml(t.name)}</div>
      <div class="lp-insp__strips"><div class="lp-strip" data-control="lp-cs-strip">${stripHtml(t, 'lp-cs', t.id, { name: t.name, input: t.type === 'audio' ? t.input : 'Instrument', output: t.output, sends: true, kind: t.type })}</div>${rightStrip}</div>`;
  }

  function renderTracks(state) {
    const key = JSON.stringify([state.tracks, state.selected, state.ui.automation]);
    if (key === keys.tracks) return;
    keys.tracks = key;
    heads.innerHTML = state.tracks.map((t) => `<div class="lp-head ${t.id === state.selected ? 'is-selected' : ''}" data-control="lp-track-${t.id}" data-action="track-select" data-track="${t.id}" role="button" tabindex="0">
      <span class="lp-head__color" style="background:${attr(t.color)}"></span><span class="lp-head__num">${t.id}</span><span class="lp-head__icon lp-head__icon--${t.type}" style="--track:${attr(t.color)}" aria-hidden="true"><i></i></span>
      <span class="lp-head__name">${escapeHtml(t.name)}<small>${TYPE_SHORT[t.type]}${t.patch ? ` · ${escapeHtml(t.patch)}` : ''}</small></span>${state.ui.automation ? `<button type="button" class="sw-btn lp-auto-param" data-control="lp-track-${t.id}-auto-param" data-action="auto-param" data-track="${t.id}" title="Automationsparameter">${escapeHtml(AUTOMATION.parameters.find((p) => p.key === t.automation.parameter)?.label ?? '')} ▾</button>` : ''}
      <button type="button" class="sw-btn lp-m ${t.mute ? 'is-on' : ''}" data-control="lp-track-${t.id}-mute" data-action="track-mute" data-track="${t.id}">M</button>
      <button type="button" class="sw-btn lp-s ${t.solo ? 'is-on' : ''}" data-control="lp-track-${t.id}-solo" data-action="track-solo" data-track="${t.id}">S</button>
      <span class="lp-head__mix" aria-hidden="true"><span class="lp-head__vol"><i style="width:${Math.round(faderPos(t.volume) * 100)}%"></i></span><span class="lp-head__pan" style="--angle:${panAngle(t.pan)}deg"></span></span>
      ${t.type === 'audio' ? `<button type="button" class="sw-btn lp-r ${t.rec ? 'is-on' : ''}" data-control="lp-track-${t.id}-rec" data-action="track-rec" data-track="${t.id}">R</button><button type="button" class="sw-btn lp-i ${t.inputMonitor ? 'is-on' : ''}" data-control="lp-track-${t.id}-input" data-action="track-input" data-track="${t.id}" aria-label="Input Monitoring">I</button>` : '<span class="lp-r-gap"></span><span class="lp-r-gap"></span>'}
    </div>`).join('');
    lanes.innerHTML = state.tracks.map((t) => `<div class="lp-lane ${t.id === state.selected ? 'is-selected' : ''}" data-control="lp-lane-${t.id}">${t.regions.map((r, i) => `<div class="lp-region lp-region--${t.type} ${r.recorded ? 'is-recorded' : ''}" data-control="lp-region-${t.id}-${i + 1}" style="left:calc(${r.start - 1} * var(--lp-bar-w));width:calc(${r.length} * var(--lp-bar-w));--region:${attr(t.color)}"><span>${escapeHtml(t.name)}</span>${regionBody(t, r)}</div>`).join('')}${state.ui.automation ? automationHtml(t) : ''}</div>`).join('');
  }


  /** Automationslinie mit Punkten über der Spur (schematisch). */
  function automationHtml(t) {
    const pts = t.automation.points;
    const y = (v) => (1 - v) * 100;
    const line = pts.length
      ? [[0, pts[0].value], ...pts.map((p) => [p.bar - 1, p.value]), [TRANSPORT.bars, pts[pts.length - 1].value]]
      : [[0, AUTOMATION.baseValue], [TRANSPORT.bars, AUTOMATION.baseValue]];
    const poly = line.map(([bar, v]) => `${(bar / TRANSPORT.bars) * 100},${y(v)}`).join(' ');
    return `<div class="lp-auto" data-control="lp-auto-lane-${t.id}" data-action="auto-lane" data-track="${t.id}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${poly}"></polyline></svg>${pts.map((p, i) => `<span class="lp-auto__point" data-control="lp-auto-point-${t.id}-${i + 1}" style="left:calc(${p.bar - 1} * var(--lp-bar-w));bottom:calc(${p.value} * (100% - var(--lp-auto-point)))"></span>`).join('')}${AUTOMATION.tutorialPoints.map(([bar, v], i) => `<span class="lp-auto__spot" data-control="lp-auto-spot-${t.id}-${i + 1}" data-action="auto-spot" data-track="${t.id}" data-bar="${bar}" data-value="${v}" style="left:calc(${bar - 1} * var(--lp-bar-w));bottom:calc(${v} * (100% - var(--lp-auto-point)))"></span>`).join('')}<span class="lp-auto__label">${escapeHtml(AUTOMATION.parameters.find((p) => p.key === t.automation.parameter)?.label ?? '')}</span></div>`;
  }


  /** Regionsinhalt: Audio = Wellenform, Instrument = MIDI-Noten (schematisch, deterministisch). */
  function regionBody(t, r) {
    const n = Math.max(8, Math.round(r.length * REGION_LOOK.samplesPerBar));
    if (t.type === 'audio') {
      const bars = Array.from({ length: n }, (_, i) => {
        const v = 0.25 + 0.7 * Math.abs(Math.sin(i * 0.73 + t.id) * Math.cos(i * 0.31 + r.start));
        return `<b style="height:${Math.round(v * 100)}%"></b>`;
      }).join('');
      return `<i class="lp-region__wave lp-wave" aria-hidden="true">${bars}</i>`;
    }
    const notes = Array.from({ length: Math.max(3, Math.round(r.length * REGION_LOOK.notesPerBar)) }, (_, i) => {
      const row = (i * 5 + t.id * 3 + r.start) % REGION_LOOK.midiRows;
      const len = 1 + ((i * 7) % 3);
      return `<b style="left:${(i / Math.max(3, Math.round(r.length * REGION_LOOK.notesPerBar))) * 96}%;top:${(row / REGION_LOOK.midiRows) * 100}%;width:${len * 4}%"></b>`;
    }).join('');
    return `<i class="lp-region__wave lp-midi" aria-hidden="true">${notes}</i>`;
  }

  function renderMixer(state) {
    const key = JSON.stringify([state.ui.mixer, state.tracks, state.auxes, state.stereoOut, state.selected]);
    if (key === keys.mixer) return;
    keys.mixer = key;
    mixer.hidden = !state.ui.mixer;
    if (!state.ui.mixer) { mixer.innerHTML = ''; return; }
    const strips = [
      ...state.tracks.map((t) => `<div class="lp-mstrip ${t.id === state.selected ? 'is-selected' : ''}" data-control="lp-mixer-strip-${t.id}">${stripHtml(t, `lp-mx-${t.id}`, t.id, { compact: true, name: t.name, input: t.type === 'audio' ? t.input : 'Inst', output: t.output, sends: true, kind: t.type })}</div>`),
      ...state.auxes.map((a) => `<div class="lp-mstrip lp-mstrip--aux" data-control="lp-mixer-strip-${a.id}"><span class="lp-zoom-anchor" data-control="lp-mixer-aux-zone" aria-hidden="true"></span>${stripHtml(a, `lp-mx-${a.id}`, a.id, { compact: true, name: a.name, input: a.input, output: a.output, kind: 'aux' })}</div>`),
      `<div class="lp-mstrip lp-mstrip--out" data-control="lp-mixer-strip-out">${stripHtml(state.stereoOut, 'lp-mx-out', 'out', { compact: true, name: 'Stereo Out', kind: 'out' })}</div>`
    ];
    mixer.innerHTML = `<div class="lp-mixer__bar" aria-hidden="true"><span class="lp-mixer__menu">Ansicht ▾</span><span class="lp-mixer__seg"><b>Einzeln</b><b class="is-on">Spuren</b><b>Alle</b></span><span class="lp-mixer__seg lp-mixer__types"><b class="is-on">Audio</b><b class="is-on">Inst</b><b class="is-on">Aux</b><b>Bus</b><b>Input</b><b class="is-on">Output</b><b>Master</b><b>MIDI</b></span></div><div class="lp-mixer__body"><div class="lp-mixer__legend"><span>Setting</span><span>Gain Reduction</span><span>EQ</span><span>MIDI FX</span><span>Input</span><span>Audio FX</span><span>Sends</span><span>Output</span><span>Group</span><span>Automation</span><span>Pan</span><span>Pegel</span><span>M / S</span><span>Name</span></div><div class="lp-mixer__strips">${strips.join('')}</div></div>`;
  }

  function renderDropdown(state) {
    const key = state.ui.menu;
    menubar.querySelectorAll('.lp-menubar__item.is-menu').forEach((b) => b.classList.toggle('is-open', b.dataset.menu === key));
    const dkey = JSON.stringify([key]);
    if (dkey === keys.dropdown) return;
    keys.dropdown = dkey;
    dropdown.hidden = !key;
    if (!key) { dropdown.innerHTML = ''; return; }
    const button = menubar.querySelector(`[data-menu="${key}"]`);
    dropdown.style.left = `${button ? button.offsetLeft : 0}px`;
    dropdown.dataset.control = `lp-dropdown-${key}`;
    dropdown.innerHTML = MENU_DROPDOWNS[key].map((item) => `<button type="button" class="sw-btn lp-dropdown__item" role="menuitem" data-control="lp-menu-${key}-${item.key}" data-action="${item.action}"><span>${escapeHtml(item.label)}</span>${item.shortcut ? `<span class="lp-dropdown__key">${escapeHtml(item.shortcut)}</span>` : ''}</button>`).join('');
  }


  function renderEditor(state) {
    const t = store.track(state.selected);
    const key = JSON.stringify([state.ui.editors, t?.id, t?.regions]);
    if (key === keys.editor) return;
    keys.editor = key;
    editor.hidden = !state.ui.editors;
    if (!state.ui.editors || !t) { editor.innerHTML = ''; return; }
    const piano = t.type !== 'audio';
    const body = piano
      ? `<div class="lp-editor__piano"><div class="lp-editor__keys">${Array.from({ length: EDITOR.rows }, (_, i) => `<i class="${[1, 3, 6, 8, 10].includes(i % 12) ? 'is-black' : ''}"></i>`).join('')}</div><div class="lp-editor__grid">${EDITOR.notes.map(([start, len, row]) => `<b style="left:${start * 6}%;width:${len * 5.5}%;top:${(row % EDITOR.rows) / EDITOR.rows * 100}%"></b>`).join('')}</div></div>`
      : `<div class="lp-editor__audio">${t.regions.map((r) => `<div class="lp-editor__clip" style="--region:${attr(t.color)}"><span>${escapeHtml(t.name)}</span>${regionBody(t, { ...r, length: r.length * 2 })}</div>`).join('') || '<div class="lp-editor__empty">Keine Region ausgewählt</div>'}</div>`;
    editor.innerHTML = `<div class="lp-editor__bar"><span>${piano ? 'Piano Roll' : 'Audioeditor'}</span><span class="lp-editor__track">${escapeHtml(t.name)}</span></div>${body}`;
  }

  function render() {
    const state = store.get();
    const bar = Math.floor(state.ui.position) + 1;
    const beat = Math.floor((state.ui.position % 1) * TRANSPORT.beatsPerBar) + 1;
    lcdPos.textContent = `${bar}  ${beat}  1  1`;
    playhead.style.left = `calc(${state.ui.position} * var(--lp-bar-w))`;
    root.querySelector('[data-control="lp-transport-play"]').classList.toggle('is-on', state.ui.playing);
    root.querySelector('[data-control="lp-transport-record"]').classList.toggle('is-on', state.ui.recording);
    root.querySelector('[data-control="lp-cycle"]').classList.toggle('is-on', state.ui.cycle);
    root.querySelector('[data-control="lp-metronome"]').classList.toggle('is-on', state.ui.metronome);
    root.querySelector('[data-control="lp-btn-mixer"]').classList.toggle('is-on', state.ui.mixer);
    root.querySelector('[data-control="lp-btn-automation"]').classList.toggle('is-on', state.ui.automation);
    root.querySelector('[data-control="lp-btn-inspector"]').classList.toggle('is-on', state.ui.inspector);
    cycle.hidden = !state.ui.cycle;
    renderDropdown(state);
    renderLibrary(state);
    renderBrowser(state);
    root.querySelector('[data-control="lp-btn-library"]').classList.toggle('is-on', state.ui.library);
    root.querySelector('[data-control="lp-btn-browser"]').classList.toggle('is-on', state.ui.browser);
    renderInspector(state);
    renderTracks(state);
    renderMixer(state);
    renderEditor(state);
    root.querySelector('[data-control="lp-btn-editors"]').classList.toggle('is-on', state.ui.editors);
  }

  return { root, layer, render, onAction(fn) { actionHandler = fn; } };
}
