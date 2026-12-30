/**
 * yamaha/dm3/console.js – Schematischer Aufbau der Yamaha-DM3-Oberfläche.
 * Layout: 9″ Multi-Touchscreen links, TOUCH AND TURN + HOME/SOF + Fader Banks + 6 UDKs rechts, 8+1 Motorfader unten.
 */
import { applyCssVars, dmButton, dmEncoder, dmFaderStrip, el, escapeHtml } from '../dm-common/components.js';
import { CSS_VARS, DM3_BANKS, DM3_UDKS } from './config.js';

export function buildDm3Console(root, store) {
  const chassis = el('div', 'dm-chassis dm3-chassis');
  applyCssVars(chassis, CSS_VARS);

  // Kopfzeile
  const topbar = el('div', 'dm-topbar');
  topbar.innerHTML = `
    <div class="dm-brand">
      <span class="dm-brand-make">Yamaha</span>
      <span class="dm-brand-model">DM3</span>
      <span class="dm-brand-sub">Compact Digital Mixer · 22 Ch · 96 kHz · 9″ Touchscreen · 8+1 Fader</span>
    </div>
    <div class="dm-status-pills">
      <span class="dm-pill dm-pill-sync" data-control="dm3-clock-status">WORD CLOCK: INT 96 kHz</span>
      <span class="dm-pill dm-pill-dante" data-control="dm3-dante-status">DANTE 16×16 (nur DM3 Dante)</span>
    </div>
  `;

  // Obere Sektion: 9″ Touchscreen + rechte Hardware-Sektion
  const upper = el('div', 'dm-upper dm3-upper');

  // --- 9″ Multi-Touchscreen ---
  const screen = el('section', 'dm-screen-bezel');
  screen.setAttribute('aria-label', 'DM3 9-Zoll-Touchscreen');
  const sHeader = el('div', 'dm-screen-header');
  const sTabs = el('div', 'dm-screen-tabs');
  const tabDefs = [
    { id: 'home', label: 'HOME', control: 'dm3-tab-home' },
    { id: 'input', label: 'INPUT', control: 'dm3-tab-input' },
    { id: 'eq', label: 'EQ / HPF', control: 'dm3-tab-eq' },
    { id: 'scene-list', label: 'SCENE', control: 'dm3-tab-scene' },
    { id: 'setup-patch', label: 'SETUP / PATCH', control: 'dm3-tab-setup' }
  ];
  const tabButtons = {};
  tabDefs.forEach((t) => {
    const btn = el('button', 'dm-tab', t.label);
    btn.type = 'button';
    btn.dataset.control = t.control;
    btn.dataset.tab = t.id;
    tabButtons[t.id] = btn;
    sTabs.append(btn);
  });

  const rightHeaderGroup = el('div', 'dm-ctrl-row');
  const tntReadout = el('span', 'dm-tnt-readout', 'HA GAIN: +30 dB');
  tntReadout.dataset.control = 'dm3-tnt-readout';
  const sceneBadge = el('button', 'dm-scene-badge', 'SCN 001');
  sceneBadge.type = 'button';
  sceneBadge.dataset.control = 'dm3-scene-badge';
  rightHeaderGroup.append(tntReadout, sceneBadge);
  sHeader.append(sTabs, rightHeaderGroup);

  const sBody = el('div', 'dm-screen-body');
  const sContent = el('div', 'dm-ch-view');
  sContent.style.display = 'flex';
  sContent.style.flexDirection = 'column';
  sContent.style.gap = '7px';
  sContent.style.flex = '1';
  const layer = el('div', 'dm-screen-layer');
  layer.hidden = true;
  sBody.append(sContent, layer);
  screen.append(sHeader, sBody);

  // --- Rechte Hardware-Sektion (TOUCH AND TURN, HOME/SOF, Fader Banks, 6 UDKs, PHONES) ---
  const rightPanel = el('section', 'dm-right-panel');

  const tntHeader = el('div', 'dm-section-title', 'TOUCH AND TURN & PHONES');
  const encRow = el('div', 'dm-encoder-row');
  const encTnt = dmEncoder({ label: 'TOUCH AND TURN', value: '+30 dB', control: 'dm3-enc-tnt', ringColor: '#00b4ff', large: true });
  const encPhones = dmEncoder({ label: 'PHONES', value: '65%', control: 'dm3-enc-phones', ringColor: '#94a3b8' });
  encRow.append(encTnt, encPhones);

  const navGrid = el('div', 'dm-btn-grid dm-btn-grid-2');
  const btnHome = dmButton({ label: 'HOME', sub: 'Startseite', control: 'dm3-btn-home', led: 'cyan' });
  const btnSof = dmButton({ label: 'SENDS ON FADER', sub: 'SOF', control: 'dm3-btn-sof', className: 'dm-btn-amber' });
  navGrid.append(btnHome, btnSof);

  const bankTitle = el('div', 'dm-section-title', 'FADER BANK');
  const bankGrid = el('div', 'dm-btn-grid dm-btn-grid-3');
  const bankButtons = {};
  DM3_BANKS.forEach((b) => {
    const btn = dmButton({ label: b.label, sub: b.sub, control: `dm3-bank-${b.id}` });
    bankButtons[b.id] = btn;
    bankGrid.append(btn);
  });

  const udkTitle = el('div', 'dm-section-title', 'USER DEFINED KEYS (1–6)');
  const udkGrid = el('div', 'dm-btn-grid dm-btn-grid-3');
  DM3_UDKS.forEach((u) => {
    udkGrid.append(dmButton({ label: u.label, sub: u.sub, control: `dm3-udk-${u.id}` }));
  });

  rightPanel.append(tntHeader, encRow, navGrid, bankTitle, bankGrid, udkTitle, udkGrid);
  upper.append(screen, rightPanel);

  // Untere Sektion: 8 Channel Faders + 1 Master Fader (8+1)
  const lower = el('div', 'dm-lower');
  const chBay = el('div', 'dm-fader-bay');
  const masterBay = el('div', 'dm-fader-bay dm-fader-bay-master');
  lower.append(chBay, masterBay);

  chassis.append(topbar, upper, lower);
  root.replaceChildren(chassis);

  let actionCallback = null;
  const emitAction = (action, payload = {}) => actionCallback?.(action, payload);

  // Event-Bindings
  tabDefs.forEach((t) => {
    tabButtons[t.id].addEventListener('click', () => emitAction('open-tab', { tab: t.id }));
  });
  sceneBadge.addEventListener('click', () => emitAction('open-tab', { tab: 'scene-list' }));
  encTnt.addEventListener('click', () => emitAction('enc-tnt'));
  encPhones.addEventListener('click', () => emitAction('enc-phones'));
  btnHome.addEventListener('click', () => emitAction('open-tab', { tab: 'home' }));
  btnSof.addEventListener('click', () => emitAction('toggle-sof'));
  DM3_BANKS.forEach((b) => {
    bankButtons[b.id].addEventListener('click', () => emitAction('set-bank', { bank: b.id }));
  });

  screen.addEventListener('click', (event) => {
    const node = event.target.closest('[data-action]');
    if (!node) return;
    emitAction(node.dataset.action, { ...node.dataset });
  });

  function render() {
    const state = store.get();
    const ch = store.getSelectedChannel();
    const readout = store.getTntReadout();

    Object.entries(tabButtons).forEach(([id, btn]) => btn.classList.toggle('is-active', state.activeTab === id));
    const activeSceneObj = state.scenes.find((s) => s.num === state.activeScene);
    const sceneText = `SCENE ${String(state.activeScene).padStart(3, '0')}`;
    sceneBadge.textContent = `SCN ${String(state.activeScene).padStart(3, '0')}`;
    sceneBadge.title = `${sceneText} · ${activeSceneObj?.title ?? ''}`;
    tntReadout.textContent = readout;

    encTnt.querySelector('.dm-encoder-val').textContent = readout.split(': ')[1] ?? readout;
    encPhones.querySelector('.dm-encoder-val').textContent = `${state.phonesLevel}%`;

    // Home-Screen Inhalt
    sContent.innerHTML = `
      <div class="dm-ch-banner" style="--ch-color:${ch.color}">
        <span><strong>CH ${ch.id} · ${escapeHtml(ch.name)}</strong></span>
        <span class="dm-note">${escapeHtml(ch.source)}</span>
      </div>
      <div class="dm-ch-grid">
        <button type="button" class="dm-card" data-control="dm3-card-input" data-action="open-tab" data-tab="input">
          <div class="dm-card-title"><span>INPUT / HA GAIN</span><span>${ch.phantom ? '+48V ON' : '48V OFF'}</span></div>
          <div class="dm-card-val">${ch.gain > 0 ? '+' : ''}${ch.gain} dB</div>
          <div class="dm-card-meta">Tippen für HA Gain &amp; +48V (TOUCH AND TURN)</div>
        </button>
        <button type="button" class="dm-card" data-control="dm3-card-eq" data-action="open-tab" data-tab="eq">
          <div class="dm-card-title"><span>4-BAND EQ &amp; HPF</span><span>${ch.eqOn ? 'EQ ON' : 'EQ OFF'}</span></div>
          <div class="dm-card-val">HPF: ${ch.hpfOn ? `ON (${ch.hpfFreq} Hz)` : 'OFF'}</div>
          <div class="dm-card-meta">EQ: ${ch.eq.map((b) => `${b.gain >= 0 ? '+' : ''}${b.gain.toFixed(0)}`).join(' / ')} dB</div>
        </button>
        <button type="button" class="dm-card" data-control="dm3-card-scene" data-action="open-tab" data-tab="scene-list">
          <div class="dm-card-title"><span>SCENE LIST</span><span>${sceneText}</span></div>
          <div class="dm-card-val">${escapeHtml(activeSceneObj?.title ?? '')}</div>
          <div class="dm-card-meta">Tippen zum Speichern (STORE) oder Abrufen</div>
        </button>
        <button type="button" class="dm-card" data-control="dm3-card-dante" data-action="open-tab" data-tab="setup-patch">
          <div class="dm-card-title"><span>SETUP › DANTE PATCH</span><span>nur DM3 Dante</span></div>
          <div class="dm-card-val">${escapeHtml(state.danteDevice)}</div>
          <div class="dm-card-meta">16×16 Dante-Patch (DM3 Standard ohne Dante)</div>
        </button>
      </div>
    `;

    Object.entries(bankButtons).forEach(([id, btn]) => btn.classList.toggle('is-active', state.activeBank === id));
    btnSof.classList.toggle('is-active', state.sofActive);

    chBay.replaceChildren(
      ...state.channels.map((item) =>
        dmFaderStrip({
          prefix: 'dm3',
          chId: item.id,
          chNumber: `CH ${item.id}`,
          name: item.name,
          color: item.color,
          faderPct: item.fader,
          meterPct: item.meter,
          on: item.on,
          cue: item.cue,
          sel: item.id === state.selectedCh,
          onAction: (kind, id, val) => emitAction(kind, { chId: id, val })
        })
      )
    );

    const m = state.master;
    masterBay.replaceChildren(
      dmFaderStrip({
        prefix: 'dm3',
        chId: m.id,
        chNumber: m.chNumber,
        name: m.name,
        color: m.color,
        faderPct: m.fader,
        meterPct: m.meter,
        on: m.on,
        cue: m.cue,
        sel: false,
        isMaster: true,
        onAction: (kind, id, val) => emitAction(kind, { chId: id, val })
      })
    );
  }

  return {
    root: chassis,
    layer,
    render,
    onAction(fn) { actionCallback = fn; }
  };
}
