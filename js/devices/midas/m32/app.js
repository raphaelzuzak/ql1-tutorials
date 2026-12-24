/**
 * midas/m32/app.js – Aufbau der schematischen Midas-M32-Oberfläche.
 */
import { el } from '../../../dom.js';
import {
  CSS_VARS, LAYOUT, INPUT_LAYERS, BUS_LAYERS, DEMO_BUSES,
  SCREEN_TABS, EQ_BANDS
} from './config.js';

function applyCssVars(node, vars) {
  Object.entries(vars).forEach(([key, val]) => {
    node.style.setProperty(`--${key}`, typeof val === 'number' ? `${val}px` : val);
  });
}

function makeButton({ label, control, className = '', ariaLabel, onPress }) {
  const btn = el('button', `m32-btn ${className}`.trim(), label);
  btn.type = 'button';
  btn.dataset.control = control;
  btn.setAttribute('aria-label', ariaLabel ?? label);
  let timer = null;
  btn.addEventListener('click', (event) => {
    btn.classList.add('is-flash');
    clearTimeout(timer);
    timer = setTimeout(() => btn.classList.remove('is-flash'), LAYOUT.clickFlashMs);
    onPress?.(event);
  });
  return btn;
}

function makeKnob({ label, control, value = '', small = false, onPress }) {
  const wrap = el('div', 'm32-knob-wrap');
  const knob = el('button', `m32-knob ${small ? 'm32-knob--sm' : ''}`.trim());
  knob.type = 'button';
  knob.dataset.control = control;
  knob.setAttribute('aria-label', label);
  if (onPress) knob.addEventListener('click', onPress);
  const lbl = el('span', 'm32-knob__lbl', label);
  wrap.append(knob, lbl);
  let valEl = null;
  if (value !== null) {
    valEl = el('span', 'm32-knob__val', value);
    wrap.append(valEl);
  }
  return { wrap, knob, valEl };
}

function renderLiveTft(container, state, selected) {
  const tab = state.screenTab;
  const activeBand = EQ_BANDS.find((b) => b.id === state.activeEqBand) ?? EQ_BANDS[1];

  if (tab === 'routing') {
    container.innerHTML = `
      <div class="m32-tft-bar">
        <span>ROUTING · INPUT &amp; OUT 1–16</span>
        <span class="m32-tft-bar__tag">48 kHz · Internal</span>
      </div>
      <div class="m32-tft-cards">
        <div class="m32-tft-card"><span class="m32-tft-card__k">Inputs 1–8</span><span class="m32-tft-card__v">${state.routing.in1_8}</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Inputs 9–16</span><span class="m32-tft-card__v">${state.routing.in9_16}</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Inputs 17–24</span><span class="m32-tft-card__v">${state.routing.in17_24}</span></div>
      </div>
      <div class="m32-tft-cards">
        <div class="m32-tft-card"><span class="m32-tft-card__k">Out 15 (XLR)</span><span class="m32-tft-card__v">${state.routing.out15}</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Out 16 (XLR)</span><span class="m32-tft-card__v">${state.routing.out16}</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">AES50-A</span><span class="m32-tft-card__v">DL32 Ready</span></div>
      </div>
    `;
    return;
  }

  if (tab === 'meters') {
    container.innerHTML = `
      <div class="m32-tft-bar">
        <span>METERS · CH 1–16</span>
        <span class="m32-tft-bar__tag">CH ${selected.id} ${selected.name}</span>
      </div>
      <div class="m32-tft-cards">
        <div class="m32-tft-card"><span class="m32-tft-card__k">Kanal ${selected.id}</span><span class="m32-tft-card__v">-${Math.max(4, 36 - Math.round(selected.meter / 2))} dBFS</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Main LR</span><span class="m32-tft-card__v">-14 dBFS</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Clip Status</span><span class="m32-tft-card__v">OK (0 Clip)</span></div>
      </div>
    `;
    return;
  }

  const eqStatus = selected.eqOn ? 'ON' : 'BYPASS';
  const hpfStatus = selected.lowCut ? `${selected.lowCutFreq} Hz` : 'OFF';
  container.innerHTML = `
    <div class="m32-tft-bar">
      <span>HOME · CH ${String(selected.id).padStart(2, '0')} „${selected.name}“</span>
      <span class="m32-tft-bar__tag">Scene ${state.scenes[state.currentSceneIndex].num}: ${state.scenes[state.currentSceneIndex].name}</span>
    </div>
    <div class="m32-tft-cards">
      <div class="m32-tft-card">
        <span class="m32-tft-card__k">Preamp / Gain</span>
        <span class="m32-tft-card__v">+${selected.gain} dB ${selected.phantom ? '· +48V' : ''}</span>
      </div>
      <div class="m32-tft-card">
        <span class="m32-tft-card__k">Low Cut (HPF)</span>
        <span class="m32-tft-card__v">${hpfStatus}</span>
      </div>
      <div class="m32-tft-card">
        <span class="m32-tft-card__k">EQ (${activeBand.label})</span>
        <span class="m32-tft-card__v">${eqStatus} · ${activeBand.freq}</span>
      </div>
    </div>
    <svg class="m32-eq-svg" viewBox="0 0 340 90" aria-label="EQ-Kurve" data-control="m32-screen-eq-curve">
      <line x1="0" y1="45" x2="340" y2="45" stroke="#293b54" stroke-width="1" />
      <line x1="85" y1="0" x2="85" y2="90" stroke="#1b283b" stroke-width="1" />
      <line x1="170" y1="0" x2="170" y2="90" stroke="#1b283b" stroke-width="1" />
      <line x1="255" y1="0" x2="255" y2="90" stroke="#1b283b" stroke-width="1" />
      ${selected.lowCut ? '<path d="M 0 85 Q 28 48 56 45" fill="none" stroke="#f0c368" stroke-width="2" />' : ''}
      <path d="${selected.eqOn ? 'M 20 45 C 80 45, 105 64, 145 64 C 185 64, 210 31, 250 31 C 285 31, 305 36, 335 36' : 'M 20 45 L 335 45'}"
            fill="none" stroke="#58b4ff" stroke-width="2.2" />
      <circle cx="145" cy="${selected.eqOn ? 64 : 45}" r="4" fill="#f0c368" />
    </svg>
  `;
}

export function buildM32Console(content, store) {
  const root = el('div', 'm32-console');
  applyCssVars(root, CSS_VARS);

  // 1. Header
  const header = el('div', 'm32-header');
  const brand = el('div', 'm32-brand');
  brand.append(
    el('span', 'm32-brand__maker', 'MIDAS'),
    el('span', 'm32-brand__model', 'M32 LIVE · DIGITAL CONSOLE')
  );
  const statusBar = el('div', 'm32-status-bar');
  const pillChannel = el('span', 'm32-status-pill m32-status-pill--accent');
  const pillScene = el('span', 'm32-status-pill');
  const pillClock = el('span', 'm32-status-pill', '48 kHz · AES50-A');
  statusBar.append(pillChannel, pillScene, pillClock);
  header.append(brand, statusBar);

  // 2. Upper Area
  const upper = el('div', 'm32-upper');

  // 2a. Selected Channel Control Panel
  const scPanel = el('section', 'm32-panel');
  scPanel.setAttribute('aria-label', 'Selected Channel Control');
  const scTitle = el('div', 'm32-panel__title');
  const scTitleCh = el('span', '', 'CH 01');
  scTitle.append(el('span', '', 'SELECTED CHANNEL CONTROL'), scTitleCh);

  const scGrid = el('div', 'm32-sc-grid');

  // CONFIG / PREAMP
  const secPreamp = el('div', 'm32-subsec');
  const headPreamp = el('div', 'm32-subsec__head');
  const btnPreampView = makeButton({
    label: 'VIEW', control: 'm32-sc-preamp-view', className: 'm32-btn--view',
    onPress: () => store.actions.setScreenTab('home')
  });
  headPreamp.append(el('span', 'm32-subsec__label', 'CONFIG / PREAMP'), btnPreampView);
  const knobGain = makeKnob({ label: 'GAIN', control: 'm32-sc-gain', value: '+18 dB' });
  const knobHpfFreq = makeKnob({ label: 'FREQ', control: 'm32-sc-lowcut-freq', value: '80 Hz', small: true });
  const preampKnobs = el('div', 'm32-knob-row');
  preampKnobs.append(knobGain.wrap, knobHpfFreq.wrap);
  const btn48v = makeButton({ label: '+48V', control: 'm32-sc-48v', onPress: () => store.actions.togglePhantom() });
  const btnPhase = makeButton({ label: 'Ø', control: 'm32-sc-phase', onPress: () => store.actions.togglePhase() });
  const btnLowCut = makeButton({ label: 'LOW CUT', control: 'm32-sc-lowcut', onPress: () => store.actions.toggleLowCut() });
  const preampBtns = el('div', 'm32-btn-row');
  preampBtns.append(btn48v, btnPhase);
  secPreamp.append(headPreamp, preampKnobs, preampBtns, btnLowCut);

  // GATE
  const secGate = el('div', 'm32-subsec');
  const headGate = el('div', 'm32-subsec__head');
  headGate.append(
    el('span', 'm32-subsec__label', 'GATE'),
    makeButton({ label: 'VIEW', control: 'm32-sc-gate-view', className: 'm32-btn--view' })
  );
  const knobGate = makeKnob({ label: 'THRESH', control: 'm32-sc-gate-thresh', value: '-65 dB' });
  const btnGateOn = makeButton({ label: 'GATE', control: 'm32-sc-gate-on', onPress: () => store.actions.toggleGate() });
  secGate.append(headGate, knobGate.wrap, btnGateOn);

  // DYNAMICS (COMP)
  const secComp = el('div', 'm32-subsec');
  const headComp = el('div', 'm32-subsec__head');
  headComp.append(
    el('span', 'm32-subsec__label', 'DYNAMICS'),
    makeButton({ label: 'VIEW', control: 'm32-sc-comp-view', className: 'm32-btn--view' })
  );
  const knobComp = makeKnob({ label: 'THRESH', control: 'm32-sc-comp-thresh', value: '-18 dB' });
  const btnCompOn = makeButton({ label: 'COMP', control: 'm32-sc-comp-on', onPress: () => store.actions.toggleComp() });
  secComp.append(headComp, knobComp.wrap, btnCompOn);

  // EQUALIZER
  const secEq = el('div', 'm32-subsec');
  const headEq = el('div', 'm32-subsec__head');
  const btnEqView = makeButton({
    label: 'VIEW', control: 'm32-sc-eq-view', className: 'm32-btn--view',
    onPress: () => store.actions.setScreenTab('home')
  });
  headEq.append(el('span', 'm32-subsec__label', 'EQUALIZER'), btnEqView);
  const eqBandBtns = new Map();
  const eqBandGrid = el('div', 'm32-btn-grid-2');
  EQ_BANDS.forEach((b) => {
    const btn = makeButton({
      label: b.label, control: `m32-sc-eq-${b.id}`,
      onPress: () => store.actions.setEqBand(b.id)
    });
    eqBandBtns.set(b.id, btn);
    eqBandGrid.append(btn);
  });
  const knobEqGain = makeKnob({ label: 'GAIN', control: 'm32-sc-eq-gain', value: '-3.0', small: true });
  const knobEqFreq = makeKnob({ label: 'FREQ', control: 'm32-sc-eq-freq', value: '320', small: true });
  const knobEqQ = makeKnob({ label: 'Q', control: 'm32-sc-eq-q', value: '2.2', small: true });
  const eqKnobs = el('div', 'm32-knob-row');
  eqKnobs.append(knobEqGain.wrap, knobEqFreq.wrap, knobEqQ.wrap);
  const btnEqOn = makeButton({ label: 'EQ', control: 'm32-sc-eq-on', onPress: () => store.actions.toggleEq() });
  const btnEqMode = makeButton({ label: 'MODE', control: 'm32-sc-eq-mode' });
  const eqBottom = el('div', 'm32-btn-row');
  eqBottom.append(btnEqOn, btnEqMode);
  secEq.append(headEq, eqBandGrid, eqKnobs, eqBottom);

  // BUS SENDS & MAIN
  const secSends = el('div', 'm32-subsec');
  const headSends = el('div', 'm32-subsec__head');
  headSends.append(
    el('span', 'm32-subsec__label', 'BUS SENDS'),
    makeButton({ label: 'VIEW', control: 'm32-sc-sends-view', className: 'm32-btn--view' })
  );
  const sendsKnobs = el('div', 'm32-knob-row');
  sendsKnobs.append(
    makeKnob({ label: 'BUS 1', control: 'm32-sc-bus-1', value: '-∞', small: true }).wrap,
    makeKnob({ label: 'BUS 2', control: 'm32-sc-bus-2', value: '-12', small: true }).wrap
  );
  const btnSof = makeButton({
    label: 'SENDS ON FADER', control: 'm32-btn-sof',
    onPress: () => store.actions.toggleSendsOnFader()
  });
  const btnMainLr = makeButton({ label: 'MAIN LR', control: 'm32-sc-main-lr', className: 'm32-btn--on' });
  secSends.append(headSends, sendsKnobs, btnSof, btnMainLr);

  scGrid.append(secPreamp, secGate, secComp, secEq, secSends);
  scPanel.append(scTitle, scGrid);

  // 2b. 7" TFT Display + Hardware Nav + 6 Push-Encoders
  const screenPanel = el('section', 'm32-screen-panel');
  screenPanel.setAttribute('aria-label', '7-Zoll Display');
  const tftFrame = el('div', 'm32-tft-frame');
  const tftLive = el('div', 'm32-tft-live');
  const tftLayer = el('div', 'm32-tft-layer');
  tftLayer.hidden = true;
  tftFrame.append(tftLive, tftLayer);

  const screenNav = el('div', 'm32-screen-nav');
  const navBtns = new Map();
  SCREEN_TABS.forEach((t) => {
    const btn = makeButton({
      label: t.label,
      control: `m32-btn-${t.id}`,
      onPress: () => store.actions.setScreenTab(t.id)
    });
    navBtns.set(t.id, btn);
    screenNav.append(btn);
  });

  const encRow = el('div', 'm32-screen-encoders');
  for (let i = 1; i <= 6; i += 1) {
    encRow.append(makeKnob({ label: `ENC ${i}`, control: `m32-screen-enc-${i}`, value: null, small: true }).wrap);
  }
  screenPanel.append(tftFrame, screenNav, encRow);

  // 2c. Right Panel: Scenes, Monitor/Talkback, Mute Groups
  const rightPanel = el('section', 'm32-panel');
  rightPanel.setAttribute('aria-label', 'Scenes und Master-Steuerung');

  const secScenes = el('div', 'm32-subsec');
  const headScenes = el('div', 'm32-subsec__head');
  headScenes.append(
    el('span', 'm32-subsec__label', 'SCENES'),
    makeButton({ label: 'VIEW', control: 'm32-scenes-view', className: 'm32-btn--view' })
  );
  const sceneBox = el('div', 'm32-scene-box');
  const sceneNumEl = el('span', 'm32-scene-box__num');
  const sceneNameEl = el('span', 'm32-scene-box__name');
  sceneBox.append(sceneNumEl, sceneNameEl);
  const sceneBtns = el('div', 'm32-btn-row');
  sceneBtns.append(
    makeButton({ label: 'PREV', control: 'm32-scenes-prev', onPress: () => store.actions.stepScene(-1) }),
    makeButton({ label: 'NEXT', control: 'm32-scenes-next', onPress: () => store.actions.stepScene(1) }),
    makeButton({ label: 'GO', control: 'm32-scenes-go', className: 'm32-btn--green' }),
    makeButton({ label: 'UNDO', control: 'm32-scenes-undo' })
  );
  secScenes.append(headScenes, sceneBox, sceneBtns);

  const secMon = el('div', 'm32-subsec');
  secMon.append(el('span', 'm32-subsec__label', 'MONITOR / TALKBACK'));
  const monRow = el('div', 'm32-knob-row');
  monRow.append(
    makeKnob({ label: 'PHONES', control: 'm32-mon-phones', value: null, small: true }).wrap,
    makeKnob({ label: 'MON LVL', control: 'm32-mon-level', value: null, small: true }).wrap,
    makeButton({ label: 'TALK A', control: 'm32-talk-a' })
  );
  secMon.append(monRow);

  const secMuteG = el('div', 'm32-subsec');
  secMuteG.append(el('span', 'm32-subsec__label', 'MUTE GROUPS'));
  const muteGGrid = el('div', 'm32-muteg-grid');
  const muteGBtns = [];
  for (let i = 1; i <= 6; i += 1) {
    const btn = makeButton({
      label: `MG ${i}`,
      control: `m32-muteg-${i}`,
      onPress: () => store.actions.toggleMuteGroup(i - 1)
    });
    muteGBtns.push(btn);
    muteGGrid.append(btn);
  }
  secMuteG.append(muteGGrid);

  rightPanel.append(secScenes, secMon, secMuteG);
  upper.append(scPanel, screenPanel, rightPanel);

  // 3. Lower Area: Layer Buttons + 16 Input Strips + Layer Buttons + 8 Bus/DCA Strips + Main LR
  const lower = el('div', 'm32-lower');

  const inLayerCol = el('div', 'm32-layer-col');
  inLayerCol.append(el('div', 'm32-layer-col__title', 'INPUTS'));
  const inLayerBtns = new Map();
  INPUT_LAYERS.forEach((layer) => {
    const btn = makeButton({
      label: layer.label,
      control: `m32-layer-${layer.id}`,
      onPress: () => store.actions.setInputLayer(layer.id)
    });
    inLayerBtns.set(layer.id, btn);
    inLayerCol.append(btn);
  });

  const inputBank = el('div', 'm32-bank m32-bank--inputs');
  const stripRefs = [];
  store.get().channels.forEach((ch) => {
    const strip = el('div', 'm32-strip');
    const sel = makeButton({
      label: 'SEL', control: `m32-ch-${ch.id}-sel`,
      ariaLabel: `Kanal ${ch.id} auswählen`,
      onPress: () => store.actions.selectChannel(ch.id)
    });
    const solo = makeButton({
      label: 'SOLO', control: `m32-ch-${ch.id}-solo`,
      ariaLabel: `Kanal ${ch.id} Solo`,
      onPress: () => store.actions.toggleSolo(ch.id)
    });
    const meter = el('div', 'm32-meter');
    meter.dataset.control = `m32-ch-${ch.id}-meter`;
    meter.setAttribute('aria-label', `Pegelanzeige Kanal ${ch.id}`);
    const fill = el('div', 'm32-meter__fill');
    fill.style.width = `${ch.meter}%`;
    meter.append(fill);

    const scribble = el('div', `m32-scribble m32-scribble--${ch.color}`);
    scribble.dataset.control = `m32-ch-${ch.id}-scribble`;
    scribble.append(
      el('span', 'm32-scribble__num', String(ch.id).padStart(2, '0')),
      el('span', 'm32-scribble__name', ch.name)
    );

    const mute = makeButton({
      label: 'MUTE', control: `m32-ch-${ch.id}-mute`,
      ariaLabel: `Kanal ${ch.id} stummschalten`,
      onPress: () => store.actions.toggleMute(ch.id)
    });

    const fader = el('div', 'm32-fader');
    fader.dataset.control = `m32-ch-${ch.id}-fader`;
    fader.setAttribute('aria-label', `Fader Kanal ${ch.id}`);
    const slot = el('div', 'm32-fader__slot');
    const zero = el('div', 'm32-fader__zero');
    const cap = el('div', 'm32-fader__cap');
    cap.style.bottom = `${ch.fader}%`;
    fader.append(slot, zero, cap);

    strip.append(sel, solo, meter, scribble, mute, fader);
    inputBank.append(strip);
    stripRefs.push({ id: ch.id, strip, sel, solo, mute });
  });

  const busLayerCol = el('div', 'm32-layer-col');
  busLayerCol.append(el('div', 'm32-layer-col__title', 'GROUP'));
  const busLayerBtns = new Map();
  BUS_LAYERS.forEach((layer) => {
    const btn = makeButton({
      label: layer.label,
      control: `m32-buslayer-${layer.id}`,
      onPress: () => store.actions.setBusLayer(layer.id)
    });
    busLayerBtns.set(layer.id, btn);
    busLayerCol.append(btn);
  });

  const busBank = el('div', 'm32-bank m32-bank--buses');
  function renderBusBank(layerId) {
    busBank.innerHTML = '';
    const items = DEMO_BUSES[layerId] ?? DEMO_BUSES['dca1-8'];
    items.forEach((item, idx) => {
      const strip = el('div', 'm32-strip');
      const n = idx + 1;
      const sel = makeButton({ label: 'SEL', control: `m32-bus-${n}-sel` });
      const solo = makeButton({ label: 'SOLO', control: `m32-bus-${n}-solo` });
      const meter = el('div', 'm32-meter');
      meter.dataset.control = `m32-bus-${n}-meter`;
      const fill = el('div', 'm32-meter__fill');
      fill.style.width = `${item.meter}%`;
      meter.append(fill);

      const scribble = el('div', `m32-scribble m32-scribble--${item.color}`);
      scribble.append(
        el('span', 'm32-scribble__num', String(item.id).padStart(2, '0')),
        el('span', 'm32-scribble__name', item.name)
      );
      const mute = makeButton({ label: 'MUTE', control: `m32-bus-${n}-mute` });
      const fader = el('div', 'm32-fader');
      fader.dataset.control = `m32-bus-${n}-fader`;
      const cap = el('div', 'm32-fader__cap');
      cap.style.bottom = `${item.fader}%`;
      fader.append(el('div', 'm32-fader__slot'), el('div', 'm32-fader__zero'), cap);
      strip.append(sel, solo, meter, scribble, mute, fader);
      busBank.append(strip);
    });
  }

  // Main LR Master Strip
  const mainBank = el('div', 'm32-bank m32-bank--main');
  const mainStrip = el('div', 'm32-strip m32-strip--main');
  const mainSel = makeButton({ label: 'SEL', control: 'm32-main-sel' });
  const mainSolo = makeButton({ label: 'SOLO', control: 'm32-main-solo', onPress: () => store.actions.toggleMainSolo() });
  const mainMeter = el('div', 'm32-meter');
  mainMeter.dataset.control = 'm32-main-meter';
  const mainFill = el('div', 'm32-meter__fill');
  mainFill.style.width = '72%';
  mainMeter.append(mainFill);
  const mainScribble = el('div', 'm32-scribble m32-scribble--gold');
  mainScribble.append(
    el('span', 'm32-scribble__num', 'LR'),
    el('span', 'm32-scribble__name', 'MAIN LR')
  );
  const mainMute = makeButton({ label: 'MUTE', control: 'm32-main-mute', onPress: () => store.actions.toggleMainMute() });
  const mainFader = el('div', 'm32-fader');
  mainFader.dataset.control = 'm32-main-fader';
  const mainCap = el('div', 'm32-fader__cap m32-fader__cap--main');
  mainCap.style.bottom = '75%';
  mainFader.append(el('div', 'm32-fader__slot'), el('div', 'm32-fader__zero'), mainCap);
  mainStrip.append(mainSel, mainSolo, mainMeter, mainScribble, mainMute, mainFader);
  mainBank.append(mainStrip);

  lower.append(inLayerCol, inputBank, busLayerCol, busBank, mainBank);
  root.append(header, upper, lower);
  content.replaceChildren(root);

  let lastBusLayer = null;
  function sync(state) {
    const ch = store.selected();
    const scene = state.scenes[state.currentSceneIndex];
    pillChannel.textContent = `SEL: CH ${String(ch.id).padStart(2, '0')} ${ch.name}`;
    pillScene.textContent = `Scene ${scene.num}: ${scene.name}`;
    scTitleCh.textContent = `CH ${String(ch.id).padStart(2, '0')} · ${ch.name}`;

    knobGain.valEl.textContent = `+${ch.gain} dB`;
    knobHpfFreq.valEl.textContent = ch.lowCut ? `${ch.lowCutFreq} Hz` : 'OFF';
    btn48v.classList.toggle('m32-btn--red', ch.phantom);
    btnPhase.classList.toggle('m32-btn--amber', ch.phase);
    btnLowCut.classList.toggle('m32-btn--on', ch.lowCut);
    btnGateOn.classList.toggle('m32-btn--on', ch.gateOn);
    btnCompOn.classList.toggle('m32-btn--on', ch.compOn);
    btnEqOn.classList.toggle('m32-btn--on', ch.eqOn);
    btnSof.classList.toggle('m32-btn--amber', state.sendsOnFader);

    const activeBand = EQ_BANDS.find((b) => b.id === state.activeEqBand) ?? EQ_BANDS[1];
    knobEqGain.valEl.textContent = activeBand.gain.replace(' dB', '');
    knobEqFreq.valEl.textContent = activeBand.freq.replace(' Hz', '').replace(' kHz', 'k');
    knobEqQ.valEl.textContent = activeBand.q;
    eqBandBtns.forEach((btn, id) => btn.classList.toggle('m32-btn--amber', id === state.activeEqBand));

    navBtns.forEach((btn, id) => btn.classList.toggle('m32-btn--on', id === state.screenTab));
    inLayerBtns.forEach((btn, id) => btn.classList.toggle('m32-btn--on', id === state.inputLayer));
    busLayerBtns.forEach((btn, id) => btn.classList.toggle('m32-btn--on', id === state.busLayer));

    sceneNumEl.textContent = `SCENE ${scene.num}`;
    sceneNameEl.textContent = scene.name;
    muteGBtns.forEach((btn, i) => btn.classList.toggle('m32-btn--red', state.muteGroups[i]));

    stripRefs.forEach((ref) => {
      const data = state.channels[ref.id - 1];
      const isSel = ref.id === state.selectedChannel;
      ref.strip.classList.toggle('is-selected', isSel);
      ref.sel.classList.toggle('m32-btn--on', isSel);
      ref.solo.classList.toggle('m32-btn--amber', data.solo);
      ref.mute.classList.toggle('m32-btn--red', data.mute);
    });

    mainSolo.classList.toggle('m32-btn--amber', state.mainSolo);
    mainMute.classList.toggle('m32-btn--red', state.mainMuted);

    if (lastBusLayer !== state.busLayer) {
      lastBusLayer = state.busLayer;
      renderBusBank(state.busLayer);
    }

    renderLiveTft(tftLive, state, ch);
  }

  sync(store.get());
  store.subscribe(sync);

  return { tftLayer };
}
