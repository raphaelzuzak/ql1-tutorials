/**
 * yamaha/dm7/console.js – Schematischer Aufbau der Yamaha-DM7-Oberfläche.
 */
import { applyCssVars, dmButton, dmEncoder, dmFaderStrip, el, escapeHtml } from '../dm-common/components.js';
import { CSS_VARS, DM7_BANKS, DM7_UDKS } from './config.js';

export function buildDm7Console(root, store) {
  const chassis = el('div', 'dm-chassis dm7-chassis');
  applyCssVars(chassis, CSS_VARS);

  // Kopfzeile
  const topbar = el('div', 'dm-topbar');
  topbar.innerHTML = `
    <div class="dm-brand">
      <span class="dm-brand-make">Yamaha</span>
      <span class="dm-brand-model">DM7</span>
      <span class="dm-brand-sub">Digital Mixing Console · 120 Ch · 96 kHz · Dual 12.1″ + 7″ Utility</span>
    </div>
    <div class="dm-status-pills">
      <span class="dm-pill dm-pill-sync" data-control="dm7-clock-status">WORD CLOCK: INT 96 kHz</span>
      <span class="dm-pill dm-pill-dante" data-control="dm7-dante-status">DANTE: 144×144 · PRIMARY OK</span>
    </div>
  `;

  // Obere Sektion: Screen 1 + Screen 2 + Utility & Encoders
  const upper = el('div', 'dm-upper dm7-upper');

  // --- Screen 1 (Main Selected Channel + Overlay Layer) ---
  const screen1 = el('section', 'dm-screen-bezel');
  screen1.setAttribute('aria-label', 'DM7 Haupt-Touchscreen 1');
  const s1Header = el('div', 'dm-screen-header');
  const s1Tabs = el('div', 'dm-screen-tabs');
  const tabDefs = [
    { id: 'ch-view', label: 'CH VIEW', control: 'dm7-tab-ch' },
    { id: 'ha-gain', label: 'HA / HPF', control: 'dm7-tab-gain' },
    { id: 'eq', label: 'EQ', control: 'dm7-tab-eq' },
    { id: 'dante-patch', label: 'DANTE PATCH', control: 'dm7-tab-dante' },
    { id: 'scene-list', label: 'SCENE', control: 'dm7-tab-scene' }
  ];
  const tabButtons = {};
  tabDefs.forEach((t) => {
    const btn = el('button', 'dm-tab', t.label);
    btn.type = 'button';
    btn.dataset.control = t.control;
    btn.dataset.tab = t.id;
    tabButtons[t.id] = btn;
    s1Tabs.append(btn);
  });
  const sceneBadge = el('button', 'dm-scene-badge', 'SCENE 001');
  sceneBadge.type = 'button';
  sceneBadge.dataset.control = 'dm7-scene-badge';
  s1Header.append(s1Tabs, sceneBadge);

  const s1Body = el('div', 'dm-screen-body');
  const s1Content = el('div', 'dm-ch-view');
  s1Content.style.display = 'flex';
  s1Content.style.flexDirection = 'column';
  s1Content.style.gap = '7px';
  s1Content.style.flex = '1';
  const layer = el('div', 'dm-screen-layer');
  layer.hidden = true;
  s1Body.append(s1Content, layer);
  screen1.append(s1Header, s1Body);

  // --- Screen 2 (Overview / Meter Bridge) ---
  const screen2 = el('section', 'dm-screen-bezel');
  screen2.setAttribute('aria-label', 'DM7 Haupt-Touchscreen 2 (Overview)');
  const s2Header = el('div', 'dm-screen-header');
  s2Header.innerHTML = `
    <span class="dm-section-title" style="color:#cbd5e1;">OVERVIEW · CH 1–12</span>
    <span class="dm-note" data-control="dm7-screen2-info">Rio3224-D2 · Dante Primary</span>
  `;
  const s2Body = el('div', 'dm-screen-body');
  const overviewGrid = el('div', 'dm-overview-grid');
  s2Body.append(overviewGrid);
  screen2.append(s2Header, s2Body);

  // --- Rechte Sektion: 7″ Utility Screen + Selected Channel / Touch & Turn + Scene + UDK ---
  const rightPanel = el('section', 'dm-right-panel');
  const utilityScreen = el('div', 'dm-utility-screen');
  utilityScreen.dataset.control = 'dm7-utility-screen';
  utilityScreen.innerHTML = `
    <div class="dm-kv-row">
      <span class="dm-section-title" style="color:#38bdf8;">7″ UTILITY SCREEN</span>
      <span class="dm-note" id="dm7-util-scene">SCENE 001</span>
    </div>
    <div class="dm-kv-row">
      <span class="dm-note" id="dm7-util-ch">CH 1 · Kick</span>
      <span class="dm-note" style="color:#22c55e;">● 96 kHz</span>
    </div>
  `;

  const encTitle = el('div', 'dm-section-title', 'SELECTED CHANNEL / TOUCH & TURN');
  const encRow = el('div', 'dm-encoder-row');
  const encGain = dmEncoder({ label: 'HA GAIN', value: '+24 dB', control: 'dm7-enc-gain', ringColor: '#ef4444' });
  const encHpf = dmEncoder({ label: 'HPF', value: '40 Hz', control: 'dm7-enc-hpf', ringColor: '#f59e0b' });
  const encEq = dmEncoder({ label: 'EQ', value: '0.0 dB', control: 'dm7-enc-eq', ringColor: '#00b4ff' });
  const encTnt = dmEncoder({ label: 'TOUCH & TURN', value: 'Aktiv', control: 'dm7-enc-tnt', ringColor: '#38bdf8', large: true });
  encRow.append(encGain, encHpf, encEq, encTnt);

  const sceneTitle = el('div', 'dm-section-title', 'SCENE MEMORY');
  const sceneGrid = el('div', 'dm-btn-grid dm-btn-grid-3');
  const btnStore = dmButton({ label: 'STORE', sub: 'Speichern', control: 'dm7-btn-store', className: 'dm-btn-store', led: 'amber' });
  const btnRecall = dmButton({ label: 'RECALL', sub: 'Abrufen', control: 'dm7-btn-recall', led: 'cyan' });
  const btnSceneList = dmButton({ label: 'SCENE LIST', sub: 'Übersicht', control: 'dm7-btn-scenelist' });
  sceneGrid.append(btnStore, btnRecall, btnSceneList);

  const udkTitle = el('div', 'dm-section-title', 'USER DEFINED KEYS (1–8)');
  const udkGrid = el('div', 'dm-btn-grid dm-btn-grid-4');
  DM7_UDKS.forEach((u) => {
    udkGrid.append(dmButton({ label: u.label, sub: u.sub, control: `dm7-udk-${u.id}` }));
  });

  rightPanel.append(utilityScreen, encTitle, encRow, sceneTitle, sceneGrid, udkTitle, udkGrid);
  upper.append(screen1, screen2, rightPanel);

  // Untere Sektion: Bank-Spalte + 12 Fader + 4 Master Fader
  const lower = el('div', 'dm-lower');
  const bankCol = el('div', 'dm-bank-col');
  bankCol.append(el('div', 'dm-section-title', 'FADER BANK'));
  const bankButtons = {};
  DM7_BANKS.forEach((b) => {
    const btn = dmButton({ label: b.label, sub: b.sub, control: `dm7-bank-${b.id}` });
    bankButtons[b.id] = btn;
    bankCol.append(btn);
  });
  const sofBtn = dmButton({ label: 'SOF', sub: 'Sends on Fader', control: 'dm7-btn-sof', className: 'dm-btn-amber' });
  bankCol.append(sofBtn);

  const chBay = el('div', 'dm-fader-bay');
  const masterBay = el('div', 'dm-fader-bay dm-fader-bay-master');
  lower.append(bankCol, chBay, masterBay);

  chassis.append(topbar, upper, lower);
  root.replaceChildren(chassis);

  let actionCallback = null;
  const emitAction = (action, payload = {}) => actionCallback?.(action, payload);

  // Event-Bindings
  tabDefs.forEach((t) => {
    tabButtons[t.id].addEventListener('click', () => emitAction('open-tab', { tab: t.id }));
  });
  sceneBadge.addEventListener('click', () => emitAction('open-tab', { tab: 'scene-list' }));
  encGain.addEventListener('click', () => emitAction('enc-gain'));
  encHpf.addEventListener('click', () => emitAction('enc-hpf'));
  encEq.addEventListener('click', () => emitAction('enc-eq'));
  encTnt.addEventListener('click', () => emitAction('enc-tnt'));
  btnStore.addEventListener('click', () => emitAction('open-tab', { tab: 'scene-list' }));
  btnRecall.addEventListener('click', () => emitAction('open-tab', { tab: 'scene-list' }));
  btnSceneList.addEventListener('click', () => emitAction('open-tab', { tab: 'scene-list' }));
  sofBtn.addEventListener('click', () => emitAction('toggle-sof'));
  DM7_BANKS.forEach((b) => {
    bankButtons[b.id].addEventListener('click', () => emitAction('set-bank', { bank: b.id }));
  });

  // Delegierte Klicks im Screen 1 & Overlay
  screen1.addEventListener('click', (event) => {
    const node = event.target.closest('[data-action]');
    if (!node) return;
    emitAction(node.dataset.action, { ...node.dataset });
  });

  function render() {
    const state = store.get();
    const ch = store.getSelectedChannel();

    // Tabs & Badges
    Object.entries(tabButtons).forEach(([id, btn]) => btn.classList.toggle('is-active', state.activeTab === id));
    const activeSceneObj = state.scenes.find((s) => s.num === state.activeScene);
    const sceneText = `SCENE ${String(state.activeScene).padStart(3, '0')}`;
    sceneBadge.textContent = `SCN ${String(state.activeScene).padStart(3, '0')}`;
    sceneBadge.title = `${sceneText} · ${activeSceneObj?.title ?? ''}`;

    const utilScene = chassis.querySelector('#dm7-util-scene');
    const utilCh = chassis.querySelector('#dm7-util-ch');
    if (utilScene) utilScene.textContent = sceneText;
    if (utilCh) utilCh.textContent = `CH ${ch.id} · ${ch.name}`;

    // Encoder-Werte
    encGain.querySelector('.dm-encoder-val').textContent = `${ch.gain > 0 ? '+' : ''}${ch.gain} dB`;
    encHpf.querySelector('.dm-encoder-val').textContent = ch.hpfOn ? `${ch.hpfFreq} Hz` : 'OFF';
    encEq.querySelector('.dm-encoder-val').textContent = ch.eqOn ? 'ON' : 'OFF';

    // Screen 1 Hauptansicht (Selected Channel)
    s1Content.innerHTML = `
      <div class="dm-ch-banner" style="--ch-color:${ch.color}">
        <span><strong>CH ${ch.id} · ${escapeHtml(ch.name)}</strong></span>
        <span class="dm-note">${escapeHtml(ch.danteIn)}</span>
      </div>
      <div class="dm-ch-grid">
        <button type="button" class="dm-card" data-control="dm7-card-gain" data-action="open-tab" data-tab="ha-gain">
          <div class="dm-card-title"><span>HA / GAIN &amp; +48V</span><span>${ch.phantom ? '+48V ON' : '48V OFF'}</span></div>
          <div class="dm-card-val">${ch.gain > 0 ? '+' : ''}${ch.gain} dB</div>
          <div class="dm-card-meta">HPF: ${ch.hpfOn ? `ON (${ch.hpfFreq} Hz)` : 'OFF'} · Tippen zum Öffnen</div>
        </button>
        <button type="button" class="dm-card" data-control="dm7-card-eq" data-action="open-tab" data-tab="eq">
          <div class="dm-card-title"><span>4-BAND EQ</span><span>${ch.eqOn ? 'ON' : 'OFF'}</span></div>
          <div class="dm-card-val">${ch.eq.map((b) => `${b.gain >= 0 ? '+' : ''}${b.gain.toFixed(0)}`).join(' / ')} dB</div>
          <div class="dm-card-meta">LOW · LO-MID · HI-MID · HIGH</div>
        </button>
        <button type="button" class="dm-card" data-control="dm7-card-dante" data-action="open-tab" data-tab="dante-patch">
          <div class="dm-card-title"><span>DANTE / INPUT PATCH</span><span>96 kHz</span></div>
          <div class="dm-card-val">${escapeHtml(ch.danteIn)}</div>
          <div class="dm-card-meta">Stagebox: ${escapeHtml(state.danteDevice)}</div>
        </button>
        <button type="button" class="dm-card" data-control="dm7-card-scene" data-action="open-tab" data-tab="scene-list">
          <div class="dm-card-title"><span>SCENE MEMORY</span><span>${sceneText}</span></div>
          <div class="dm-card-val">${escapeHtml(activeSceneObj?.title ?? '')}</div>
          <div class="dm-card-meta">Tippen für Scene List &amp; Store</div>
        </button>
      </div>
    `;

    // Screen 2 Overview
    overviewGrid.replaceChildren(
      ...state.channels.map((item) => {
        const card = el('button', `dm-mini-ch${item.id === state.selectedCh ? ' is-selected' : ''}`);
        card.type = 'button';
        card.dataset.control = `dm7-ov-ch-${item.id}`;
        card.style.setProperty('--ch-color', item.color);
        card.innerHTML = `
          <div><strong>CH ${item.id}</strong></div>
          <div>${escapeHtml(item.name)}</div>
          <div class="dm-note">${item.gain > 0 ? '+' : ''}${item.gain} dB</div>
          <div class="dm-mini-bar"><span style="width:${item.on ? item.meter : 4}%"></span></div>
        `;
        card.addEventListener('click', () => emitAction('sel', { chId: item.id }));
        return card;
      })
    );

    // Bank-Buttons & SOF
    Object.entries(bankButtons).forEach(([id, btn]) => btn.classList.toggle('is-active', state.activeBank === id));
    sofBtn.classList.toggle('is-active', state.sofActive);

    // Channel Faders (1–12)
    chBay.replaceChildren(
      ...state.channels.map((item) =>
        dmFaderStrip({
          prefix: 'dm7',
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

    // Master Faders (4)
    masterBay.replaceChildren(
      ...state.masters.map((m) =>
        dmFaderStrip({
          prefix: 'dm7',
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
      )
    );
  }

  return {
    root: chassis,
    layer,
    render,
    onAction(fn) { actionCallback = fn; }
  };
}
