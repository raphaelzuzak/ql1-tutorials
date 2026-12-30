/**
 * midas/m32/app.js – Aufbau der schematischen Midas-M32-Oberfläche inkl.
 * ziehbarer Fader und Drehregler (mousedown/touchstart, auch unter Zoom-Zone).
 */
import { el } from '../../../dom.js';
import {
  CSS_VARS, LAYOUT, INPUT_LAYERS, BUS_LAYERS,
  SCREEN_TABS, EQ_BANDS, FADER_CFG, KNOB_CFG, KNOB_RANGES,
  formatFaderDb, formatFreq
} from './config.js';

function applyCssVars(node, vars) {
  Object.entries(vars).forEach(([key, val]) => {
    node.style.setProperty(`--${key}`, typeof val === 'number' ? `${val}px` : val);
  });
}

function normToVal(norm, range) {
  const n = Math.max(0, Math.min(1, norm));
  if (range.log) {
    return range.min * Math.pow(range.max / range.min, n);
  }
  return range.min + n * (range.max - range.min);
}

function valToNorm(val, range) {
  const clamped = Math.max(range.min, Math.min(range.max, val));
  if (range.log) {
    return Math.log(clamped / range.min) / Math.log(range.max / range.min);
  }
  return (clamped - range.min) / (range.max - range.min);
}

function setKnobVisual(knob, val, range) {
  const norm = valToNorm(val, range);
  const deg = (norm - 0.5) * KNOB_CFG.sweepDeg;
  knob.style.setProperty('--m32-angle', `${deg.toFixed(1)}deg`);
  knob.setAttribute('aria-valuenow', String(Math.round(norm * 100)));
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

function makeKnob({ label, control, value = '', small = false, dragKey }) {
  const wrap = el('div', 'm32-knob-wrap');
  const knob = el('button', `m32-knob ${small ? 'm32-knob--sm' : ''}`.trim());
  knob.type = 'button';
  knob.dataset.control = control;
  if (dragKey) knob.dataset.m32Knob = dragKey;
  knob.setAttribute('role', 'slider');
  knob.setAttribute('aria-label', label);
  knob.setAttribute('aria-valuemin', '0');
  knob.setAttribute('aria-valuemax', '100');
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
  const activeBand = selected.eqBands[state.activeEqBand] ?? selected.eqBands.lomid;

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
        <div class="m32-tft-card"><span class="m32-tft-card__k">Fader CH ${selected.id}</span><span class="m32-tft-card__v">${formatFaderDb(selected.fader)}</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Main LR</span><span class="m32-tft-card__v">${formatFaderDb(state.mainFader)}</span></div>
      </div>
    `;
    return;
  }

  const eqStatus = selected.eqOn ? 'ON' : 'BYPASS';
  const hpfStatus = selected.lowCut ? `${selected.lowCutFreq} Hz` : 'OFF';
  const loY = 45 - Math.round((selected.eqBands.lomid.gain / 15) * 28);
  const hiY = 45 - Math.round((selected.eqBands.himid.gain / 15) * 28);
  const highY = 45 - Math.round((selected.eqBands.high.gain / 15) * 22);
  const loX = Math.round(70 + valToNorm(selected.eqBands.lomid.freq, KNOB_RANGES.eqFreq) * 180);
  const hiX = Math.round(130 + valToNorm(selected.eqBands.himid.freq, KNOB_RANGES.eqFreq) * 165);
  const hpfX = Math.round(18 + valToNorm(selected.lowCutFreq, KNOB_RANGES.lowCutFreq) * 52);

  container.innerHTML = `
    <div class="m32-tft-bar">
      <span>HOME · CH ${String(selected.id).padStart(2, '0')} „${selected.name}“ (${formatFaderDb(selected.fader)})</span>
      <span class="m32-tft-bar__tag">Scene ${state.scenes[state.currentSceneIndex].num}: ${state.scenes[state.currentSceneIndex].name}</span>
    </div>
    <div class="m32-tft-cards">
      <div class="m32-tft-card">
        <span class="m32-tft-card__k">Preamp / Gain</span>
        <span class="m32-tft-card__v">${selected.gain >= 0 ? '+' : ''}${selected.gain.toFixed(1)} dB ${selected.phantom ? '· +48V' : ''}</span>
      </div>
      <div class="m32-tft-card">
        <span class="m32-tft-card__k">Low Cut (HPF)</span>
        <span class="m32-tft-card__v">${hpfStatus}</span>
      </div>
      <div class="m32-tft-card">
        <span class="m32-tft-card__k">EQ (${activeBand.label})</span>
        <span class="m32-tft-card__v">${eqStatus} · ${formatFreq(activeBand.freq)} · ${activeBand.gain >= 0 ? '+' : ''}${activeBand.gain.toFixed(1)} dB</span>
      </div>
    </div>
    ${state.sendsOnFader ? '<div class="m32-tft-sof-banner">SENDS ON FADER AKTIV · FADER REGELN MONITOR-SEND</div>' : ''}
    <svg class="m32-eq-svg" viewBox="0 0 340 90" aria-label="EQ-Kurve" data-control="m32-screen-eq-curve">
      <line x1="0" y1="45" x2="340" y2="45" stroke="#293b54" stroke-width="1" />
      <line x1="85" y1="0" x2="85" y2="90" stroke="#1b283b" stroke-width="1" />
      <line x1="170" y1="0" x2="170" y2="90" stroke="#1b283b" stroke-width="1" />
      <line x1="255" y1="0" x2="255" y2="90" stroke="#1b283b" stroke-width="1" />
      ${selected.lowCut ? `<path d="M 0 86 Q ${Math.round(hpfX * 0.55)} 48 ${hpfX} 45" fill="none" stroke="#f0c368" stroke-width="2" />` : ''}
      <path d="${selected.eqOn ? `M 16 45 C ${Math.max(24, loX - 45)} 45, ${Math.max(30, loX - 25)} ${loY}, ${loX} ${loY} C ${loX + 30} ${loY}, ${hiX - 30} ${hiY}, ${hiX} ${hiY} C ${hiX + 25} ${hiY}, 310 ${highY}, 336 ${highY}` : 'M 16 45 L 336 45'}"
            fill="none" stroke="#58b4ff" stroke-width="2.2" />
      <circle cx="${loX}" cy="${selected.eqOn ? loY : 45}" r="4" fill="#f0c368" />
      <circle cx="${hiX}" cy="${selected.eqOn ? hiY : 45}" r="3.5" fill="#58b4ff" />
      <text x="40" y="86" fill="#637b99" font-size="7">100 Hz</text>
      <text x="155" y="86" fill="#637b99" font-size="7">1 kHz</text>
      <text x="275" y="86" fill="#637b99" font-size="7">10 kHz</text>
    </svg>
    <div class="m32-tft-softkeys">
      <span class="m32-tft-softkey">GAIN</span>
      <span class="m32-tft-softkey">HPF</span>
      <span class="m32-tft-softkey">GATE</span>
      <span class="m32-tft-softkey">COMP</span>
      <span class="m32-tft-softkey">EQ FREQ</span>
      <span class="m32-tft-softkey">EQ GAIN</span>
    </div>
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
  const pillFader = el('span', 'm32-status-pill');
  const pillScene = el('span', 'm32-status-pill');
  const pillClock = el('span', 'm32-status-pill', '48 kHz · AES50-A');
  statusBar.append(pillChannel, pillFader, pillScene, pillClock);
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
  const knobGain = makeKnob({ label: 'GAIN', control: 'm32-sc-gain', value: '+18 dB', dragKey: 'gain' });
  const knobHpfFreq = makeKnob({ label: 'FREQ', control: 'm32-sc-lowcut-freq', value: '80 Hz', small: true, dragKey: 'lowCutFreq' });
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
  const knobGate = makeKnob({ label: 'THRESH', control: 'm32-sc-gate-thresh', value: '-65 dB', dragKey: 'gateThresh' });
  const btnGateOn = makeButton({ label: 'GATE', control: 'm32-sc-gate-on', onPress: () => store.actions.toggleGate() });
  secGate.append(headGate, knobGate.wrap, btnGateOn);

  // DYNAMICS (COMP)
  const secComp = el('div', 'm32-subsec');
  const headComp = el('div', 'm32-subsec__head');
  headComp.append(
    el('span', 'm32-subsec__label', 'DYNAMICS'),
    makeButton({ label: 'VIEW', control: 'm32-sc-comp-view', className: 'm32-btn--view' })
  );
  const knobComp = makeKnob({ label: 'THRESH', control: 'm32-sc-comp-thresh', value: '-18 dB', dragKey: 'compThresh' });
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
  const knobEqGain = makeKnob({ label: 'GAIN', control: 'm32-sc-eq-gain', value: '-3.0', small: true, dragKey: 'eqGain' });
  const knobEqFreq = makeKnob({ label: 'FREQ', control: 'm32-sc-eq-freq', value: '320', small: true, dragKey: 'eqFreq' });
  const knobEqQ = makeKnob({ label: 'Q', control: 'm32-sc-eq-q', value: '2.2', small: true, dragKey: 'eqQ' });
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
  const knobBus1 = makeKnob({ label: 'BUS 1', control: 'm32-sc-bus-1', value: '15%', small: true, dragKey: 'bus1' });
  const knobBus2 = makeKnob({ label: 'BUS 2', control: 'm32-sc-bus-2', value: '0%', small: true, dragKey: 'bus2' });
  const sendsKnobs = el('div', 'm32-knob-row');
  sendsKnobs.append(knobBus1.wrap, knobBus2.wrap);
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
  const screenEncKnobs = [];
  for (let i = 1; i <= 6; i += 1) {
    const k = makeKnob({ label: `ENC ${i}`, control: `m32-screen-enc-${i}`, value: null, small: true, dragKey: `enc-${i - 1}` });
    screenEncKnobs.push(k);
    encRow.append(k.wrap);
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
  const knobPhones = makeKnob({ label: 'PHONES', control: 'm32-mon-phones', value: null, small: true, dragKey: 'phones' });
  const knobMon = makeKnob({ label: 'MON LVL', control: 'm32-mon-level', value: null, small: true, dragKey: 'monitor' });
  const monRow = el('div', 'm32-knob-row');
  monRow.append(knobPhones.wrap, knobMon.wrap, makeButton({ label: 'TALK A', control: 'm32-talk-a' }));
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
    fader.dataset.m32Fader = `ch:${ch.id}`;
    fader.tabIndex = 0;
    fader.setAttribute('role', 'slider');
    fader.setAttribute('aria-label', `Fader Kanal ${ch.id}`);
    fader.setAttribute('aria-valuemin', String(FADER_CFG.min));
    fader.setAttribute('aria-valuemax', String(FADER_CFG.max));
    fader.setAttribute('aria-valuenow', String(ch.fader));
    const slot = el('div', 'm32-fader__slot');
    const zero = el('div', 'm32-fader__zero');
    const cap = el('div', 'm32-fader__cap');
    cap.style.bottom = `${ch.fader}%`;
    fader.append(el('div', 'm32-fader__ticks'), slot, zero, cap);

    strip.append(sel, solo, meter, scribble, mute, fader);
    inputBank.append(strip);
    stripRefs.push({ id: ch.id, strip, sel, solo, mute, fader, cap });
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
  let busStripRefs = [];
  function renderBusBank(layerId) {
    busBank.innerHTML = '';
    busStripRefs = [];
    const items = store.get().buses[layerId] ?? store.get().buses['dca1-8'];
    items.forEach((item, idx) => {
      const strip = el('div', 'm32-strip');
      const n = idx + 1;
      const sel = makeButton({ label: 'SEL', control: `m32-bus-${n}-sel` });
      const solo = makeButton({
        label: 'SOLO', control: `m32-bus-${n}-solo`,
        onPress: () => store.actions.toggleBusSolo(layerId, idx)
      });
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
      const mute = makeButton({
        label: 'MUTE', control: `m32-bus-${n}-mute`,
        onPress: () => store.actions.toggleBusMute(layerId, idx)
      });
      const fader = el('div', 'm32-fader');
      fader.dataset.control = `m32-bus-${n}-fader`;
      fader.dataset.m32Fader = `bus:${idx}`;
      fader.tabIndex = 0;
      fader.setAttribute('role', 'slider');
      fader.setAttribute('aria-label', `Fader ${item.name}`);
      fader.setAttribute('aria-valuemin', String(FADER_CFG.min));
      fader.setAttribute('aria-valuemax', String(FADER_CFG.max));
      fader.setAttribute('aria-valuenow', String(item.fader));
      const cap = el('div', 'm32-fader__cap');
      cap.style.bottom = `${item.fader}%`;
      fader.append(el('div', 'm32-fader__ticks'), el('div', 'm32-fader__slot'), el('div', 'm32-fader__zero'), cap);
      strip.append(sel, solo, meter, scribble, mute, fader);
      busBank.append(strip);
      busStripRefs.push({ idx, solo, mute, fader, cap });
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
  mainFader.dataset.m32Fader = 'main';
  mainFader.tabIndex = 0;
  mainFader.setAttribute('role', 'slider');
  mainFader.setAttribute('aria-label', 'MAIN LR Masterfader');
  mainFader.setAttribute('aria-valuemin', String(FADER_CFG.min));
  mainFader.setAttribute('aria-valuemax', String(FADER_CFG.max));
  mainFader.setAttribute('aria-valuenow', String(store.get().mainFader));
  const mainCap = el('div', 'm32-fader__cap m32-fader__cap--main');
  mainCap.style.bottom = `${store.get().mainFader}%`;
  mainFader.append(el('div', 'm32-fader__ticks'), el('div', 'm32-fader__slot'), el('div', 'm32-fader__zero'), mainCap);
  mainStrip.append(mainSel, mainSolo, mainMeter, mainScribble, mainMute, mainFader);
  mainBank.append(mainStrip);

  lower.append(inLayerCol, inputBank, busLayerCol, busBank, mainBank);
  root.append(header, upper, lower);
  content.replaceChildren(root);

  // --- Ziehbare Fader & Drehregler (mousedown/touchstart – funktioniert auch unter Zoom-Zone im Tutorial) ---
  function getKnobMeta(dragKey) {
    const ch = store.selected();
    const s = store.get();
    if (dragKey === 'gain') return { range: KNOB_RANGES.gain, val: ch.gain, set: (v) => store.actions.setGain(v) };
    if (dragKey === 'lowCutFreq') return { range: KNOB_RANGES.lowCutFreq, val: ch.lowCutFreq, set: (v) => store.actions.setLowCutFreq(v) };
    if (dragKey === 'gateThresh') return { range: KNOB_RANGES.gateThresh, val: ch.gateThresh, set: (v) => store.actions.setGateThresh(v) };
    if (dragKey === 'compThresh') return { range: KNOB_RANGES.compThresh, val: ch.compThresh, set: (v) => store.actions.setCompThresh(v) };
    if (dragKey === 'eqGain') return { range: KNOB_RANGES.eqGain, val: ch.eqBands[s.activeEqBand].gain, set: (v) => store.actions.setEqGain(v) };
    if (dragKey === 'eqFreq') return { range: KNOB_RANGES.eqFreq, val: ch.eqBands[s.activeEqBand].freq, set: (v) => store.actions.setEqFreq(v) };
    if (dragKey === 'eqQ') return { range: KNOB_RANGES.eqQ, val: ch.eqBands[s.activeEqBand].q, set: (v) => store.actions.setEqQ(v) };
    if (dragKey === 'bus1') return { range: KNOB_RANGES.busSend, val: ch.bus1, set: (v) => store.actions.setBusSend(1, v) };
    if (dragKey === 'bus2') return { range: KNOB_RANGES.busSend, val: ch.bus2, set: (v) => store.actions.setBusSend(2, v) };
    if (dragKey === 'phones') return { range: KNOB_RANGES.monLevel, val: s.phonesLevel, set: (v) => store.actions.setPhonesLevel(v) };
    if (dragKey === 'monitor') return { range: KNOB_RANGES.monLevel, val: s.monLevel, set: (v) => store.actions.setMonLevel(v) };
    if (dragKey.startsWith('enc-')) {
      const idx = Number(dragKey.slice(4));
      return { range: KNOB_RANGES.screenEnc, val: s.screenEncoders[idx], set: (v) => store.actions.setScreenEncoder(idx, v) };
    }
    return null;
  }

  function applyFaderSpec(spec, pos) {
    if (spec === 'main') { store.actions.setMainFader(pos); return; }
    if (spec.startsWith('ch:')) { store.actions.setChannelFader(Number(spec.slice(3)), pos); return; }
    if (spec.startsWith('bus:')) { store.actions.setBusFader(store.get().busLayer, Number(spec.slice(4)), pos); }
  }

  function getFaderVal(spec) {
    const s = store.get();
    if (spec === 'main') return s.mainFader;
    if (spec.startsWith('ch:')) return s.channels[Number(spec.slice(3)) - 1]?.fader ?? FADER_CFG.zeroPos;
    if (spec.startsWith('bus:')) return s.buses[s.busLayer]?.[Number(spec.slice(4))]?.fader ?? FADER_CFG.zeroPos;
    return FADER_CFG.zeroPos;
  }

  let drag = null;
  function startDrag(target, clientY) {
    const faderEl = target?.closest?.('[data-m32-fader]');
    if (faderEl) {
      const rect = faderEl.getBoundingClientRect();
      drag = { kind: 'fader', spec: faderEl.dataset.m32Fader, rect, startY: clientY, moved: false };
      return;
    }
    const knobEl = target?.closest?.('[data-m32-knob]');
    if (knobEl) {
      const meta = getKnobMeta(knobEl.dataset.m32Knob);
      if (!meta) return;
      const scale = content.getBoundingClientRect().height / content.offsetHeight || 1;
      drag = {
        kind: 'knob',
        key: knobEl.dataset.m32Knob,
        startY: clientY,
        startNorm: valToNorm(meta.val, meta.range),
        scale,
        moved: false
      };
    }
  }

  function moveDrag(clientY) {
    if (!drag) return;
    const dy = drag.startY - clientY;
    if (!drag.moved && Math.abs(dy) < FADER_CFG.dragSlopPx) return;
    drag.moved = true;
    if (drag.kind === 'fader') {
      const ratio = 1 - (clientY - drag.rect.top) / Math.max(1, drag.rect.height);
      applyFaderSpec(drag.spec, ratio * 100);
    } else if (drag.kind === 'knob') {
      const meta = getKnobMeta(drag.key);
      if (!meta) return;
      const deltaNorm = (dy / drag.scale) / KNOB_CFG.dragPxFullRange;
      meta.set(normToVal(drag.startNorm + deltaNorm, meta.range));
    }
  }

  root.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    startDrag(event.target, event.clientY);
  });
  root.addEventListener('touchstart', (event) => {
    const t = event.touches[0];
    if (t) startDrag(event.target, t.clientY);
  }, { passive: true });
  window.addEventListener('mousemove', (event) => { if (drag) moveDrag(event.clientY); });
  window.addEventListener('touchmove', (event) => {
    const t = event.touches[0];
    if (t && drag) moveDrag(t.clientY);
  }, { passive: true });
  window.addEventListener('mouseup', () => { drag = null; });
  window.addEventListener('touchend', () => { drag = null; });

  root.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    const dir = event.key === 'ArrowUp' ? 1 : -1;
    const faderEl = event.target?.closest?.('[data-m32-fader]');
    if (faderEl) {
      event.preventDefault();
      applyFaderSpec(faderEl.dataset.m32Fader, getFaderVal(faderEl.dataset.m32Fader) + dir * FADER_CFG.keyboardStep);
      return;
    }
    const knobEl = event.target?.closest?.('[data-m32-knob]');
    if (knobEl) {
      const meta = getKnobMeta(knobEl.dataset.m32Knob);
      if (!meta) return;
      event.preventDefault();
      const nextNorm = valToNorm(meta.val, meta.range) + dir * KNOB_CFG.keyboardStepRatio;
      meta.set(normToVal(nextNorm, meta.range));
    }
  });

  let lastBusLayer = null;
  function sync(state) {
    const ch = store.selected();
    const scene = state.scenes[state.currentSceneIndex];
    pillChannel.textContent = `SEL: CH ${String(ch.id).padStart(2, '0')} ${ch.name}`;
    pillFader.textContent = `Fader: ${formatFaderDb(ch.fader)}`;
    pillScene.textContent = `Scene ${scene.num}: ${scene.name}`;
    scTitleCh.textContent = `CH ${String(ch.id).padStart(2, '0')} · ${ch.name}`;

    knobGain.valEl.textContent = `${ch.gain >= 0 ? '+' : ''}${ch.gain.toFixed(1)} dB`;
    setKnobVisual(knobGain.knob, ch.gain, KNOB_RANGES.gain);

    knobHpfFreq.valEl.textContent = ch.lowCut ? `${ch.lowCutFreq} Hz` : 'OFF';
    setKnobVisual(knobHpfFreq.knob, ch.lowCutFreq, KNOB_RANGES.lowCutFreq);

    knobGate.valEl.textContent = `${ch.gateThresh} dB`;
    setKnobVisual(knobGate.knob, ch.gateThresh, KNOB_RANGES.gateThresh);

    knobComp.valEl.textContent = `${ch.compThresh} dB`;
    setKnobVisual(knobComp.knob, ch.compThresh, KNOB_RANGES.compThresh);

    knobBus1.valEl.textContent = ch.bus1 === 0 ? '-∞' : `${ch.bus1}%`;
    setKnobVisual(knobBus1.knob, ch.bus1, KNOB_RANGES.busSend);
    knobBus2.valEl.textContent = ch.bus2 === 0 ? '-∞' : `${ch.bus2}%`;
    setKnobVisual(knobBus2.knob, ch.bus2, KNOB_RANGES.busSend);

    setKnobVisual(knobPhones.knob, state.phonesLevel, KNOB_RANGES.monLevel);
    setKnobVisual(knobMon.knob, state.monLevel, KNOB_RANGES.monLevel);
    screenEncKnobs.forEach((k, i) => setKnobVisual(k.knob, state.screenEncoders[i], KNOB_RANGES.screenEnc));

    btn48v.classList.toggle('m32-btn--red', ch.phantom);
    btnPhase.classList.toggle('m32-btn--amber', ch.phase);
    btnLowCut.classList.toggle('m32-btn--on', ch.lowCut);
    btnGateOn.classList.toggle('m32-btn--on', ch.gateOn);
    btnCompOn.classList.toggle('m32-btn--on', ch.compOn);
    btnEqOn.classList.toggle('m32-btn--on', ch.eqOn);
    btnSof.classList.toggle('m32-btn--amber', state.sendsOnFader);

    const activeBand = ch.eqBands[state.activeEqBand] ?? ch.eqBands.lomid;
    knobEqGain.valEl.textContent = `${activeBand.gain >= 0 ? '+' : ''}${activeBand.gain.toFixed(1)}`;
    setKnobVisual(knobEqGain.knob, activeBand.gain, KNOB_RANGES.eqGain);
    knobEqFreq.valEl.textContent = formatFreq(activeBand.freq).replace(' Hz', '').replace(' kHz', 'k');
    setKnobVisual(knobEqFreq.knob, activeBand.freq, KNOB_RANGES.eqFreq);
    knobEqQ.valEl.textContent = activeBand.q.toFixed(1);
    setKnobVisual(knobEqQ.knob, activeBand.q, KNOB_RANGES.eqQ);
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
      ref.cap.style.bottom = `${data.fader}%`;
      ref.fader.setAttribute('aria-valuenow', String(data.fader));
    });

    mainSolo.classList.toggle('m32-btn--amber', state.mainSolo);
    mainMute.classList.toggle('m32-btn--red', state.mainMuted);
    mainCap.style.bottom = `${state.mainFader}%`;
    mainFader.setAttribute('aria-valuenow', String(state.mainFader));

    if (lastBusLayer !== state.busLayer) {
      lastBusLayer = state.busLayer;
      renderBusBank(state.busLayer);
    } else {
      const busList = state.buses[state.busLayer] ?? [];
      busStripRefs.forEach((ref) => {
        const data = busList[ref.idx];
        if (!data) return;
        ref.solo.classList.toggle('m32-btn--amber', data.solo);
        ref.mute.classList.toggle('m32-btn--red', data.mute);
        ref.cap.style.bottom = `${data.fader}%`;
        ref.fader.setAttribute('aria-valuenow', String(data.fader));
      });
    }

    renderLiveTft(tftLive, state, ch);
  }

  sync(store.get());
  store.subscribe(sync);

  return { tftLayer };
}
