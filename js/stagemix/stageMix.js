/**
 * stagemix/stageMix.js – QL StageMix „Mixer“-Fenster auf einem generischen
 * Tablet: Navigation/Meter Bridge (Bankwahl), linke Navigationsspalte,
 * 8 Kanalzüge mit EQ-Vorschau, CUE, ON, Fader (dB-Anzeige beim Berühren),
 * Meter und Kanalname/-farbe (User Guide Kap. 4).
 */
import { el, svg, place, placeCentered, clamp, onDrag } from '../dom.js';
import { createScaler } from '../scaling.js';
import { dbToPosition, positionToDb, formatDb } from '../components/fader.js';
import {
  SCREEN, TABLET, DEVICE, METER_BRIDGE, BANKS, DEFAULT_BANK, MASTER_CHANNELS,
  NAV, STRIP, SCALE_MARK_DB, DEMO, CHANNELS_PER_BANK
} from './config.js';
import { createStageMixModel, bankChannelIds } from './model.js';

/** Pegel → Balkenhöhe: Bereich, der im Meter dargestellt wird (dB). */
const METER_FLOOR_DB = -60;
/** Anteil der Balkenhöhe, ab dem der Balken gelb wird (Screenshot). */
const METER_WARN_RATIO = 0.85;
const channelColor = (key) => `var(--ch-${key})`;

/** slot: Position in der Bank (0–7) → feste Demo-Abweichung aus DEMO.meterVariationDb. */
function levelRatio(channel, slot) {
  if (!channel.on || channel.faderDb === -Infinity) return 0;
  const variation = DEMO.meterVariationDb[slot % DEMO.meterVariationDb.length];
  const level = channel.faderDb - DEMO.meterOffsetDb + variation;
  return clamp((level - METER_FLOOR_DB) / -METER_FLOOR_DB, 0, 1);
}

function button(label, className, control) {
  const node = el('button', `sm-button ${className}`);
  node.type = 'button';
  node.dataset.control = control;
  label.split('\n').forEach((line, i) => {
    if (i) node.append(el('br'));
    node.append(document.createTextNode(line));
  });
  return node;
}

/** EQ-Vorschau (dekorativ): Raster und grüne Kurve. */
function eqThumbnail(width, height) {
  const root = svg('svg', { class: 'sm-eq', viewBox: `0 0 ${width} ${height}`, width, height, preserveAspectRatio: 'none' });
  for (let i = 1; i < STRIP.eq.gridDivisions; i++) {
    const x = (width / STRIP.eq.gridDivisions) * i;
    const y = (height / STRIP.eq.gridDivisions) * i;
    root.append(svg('line', { x1: x, x2: x, y1: 0, y2: height, class: 'sm-eq__grid' }));
    root.append(svg('line', { x1: 0, x2: width, y1: y, y2: y, class: 'sm-eq__grid' }));
  }
  const mid = height / 2;
  // Flache Kurve mit leichtem Low-Cut links (typische Eingangs-Voreinstellung).
  root.append(svg('path', { d: `M 0 ${height} C ${width * 0.06} ${mid}, ${width * 0.12} ${mid}, ${width * 0.2} ${mid} L ${width} ${mid}`, class: 'sm-eq__curve' }));
  return root;
}

export function createStageMixView(container, sharedState) {
  container.innerHTML = '';
  const model = createStageMixModel(sharedState);
  let currentBank = BANKS.find((bank) => bank.id === DEFAULT_BANK);

  const viewport = el('div', 'ql1-viewport');
  const device = el('div', 'sm-device');
  device.dataset.control = 'stagemix-tablet';
  device.style.width = `${DEVICE.width}px`;
  device.style.height = `${DEVICE.height}px`;
  device.style.borderRadius = `${TABLET.cornerRadius}px`;
  const camera = el('span', 'sm-camera');
  placeCentered(camera, TABLET.camera.offsetX, DEVICE.height / 2, TABLET.camera.radius * 2, TABLET.camera.radius * 2);

  const screen = el('div', 'sm-screen');
  place(screen, TABLET.bezel, TABLET.bezel, SCREEN.width, SCREEN.height);
  screen.style.borderRadius = `${TABLET.screenCornerRadius}px`;
  device.append(camera, screen);

  // --- Navigation/Meter Bridge ---------------------------------------------
  const bridge = el('div', 'sm-bridge');
  bridge.dataset.control = 'stagemix-meter-bridge';
  place(bridge, 0, 0, SCREEN.width, METER_BRIDGE.height);
  const sc = METER_BRIDGE.scene;
  const scene = el('div', 'sm-scene');
  scene.dataset.control = 'stagemix-current-scene';
  place(scene, sc.x, sc.y, sc.width, METER_BRIDGE.height - sc.y);
  const sceneTitle = el('span', 'sm-scene__title', 'CURRENT SCENE');
  place(sceneTitle, 0, sc.titleY - sc.y - sc.titleFontSize / 2);
  sceneTitle.style.fontSize = `${sc.titleFontSize}px`;
  const sceneNumber = el('span', 'sm-scene__number', sc.number);
  place(sceneNumber, 0, sc.numberY - sc.y - sc.numberFontSize / 2);
  sceneNumber.style.fontSize = `${sc.numberFontSize}px`;
  const badge = el('span', 'sm-scene__badge', 'E');
  place(badge, sc.badge.x - sc.x, sc.badge.y - sc.y, sc.badge.size, sc.badge.size);
  const sceneName = el('span', 'sm-scene__name', sc.name);
  place(sceneName, 0, sc.nameY - sc.y - sc.nameFontSize / 2);
  sceneName.style.fontSize = `${sc.nameFontSize}px`;
  scene.append(sceneTitle, sceneNumber, badge, sceneName);
  bridge.append(scene);

  const blockCount = BANKS.length;
  const usable = METER_BRIDGE.lastBlockRight - METER_BRIDGE.firstBlockX - METER_BRIDGE.masterBlockWidth;
  const blockPitch = usable / (blockCount - 1);
  const blocks = BANKS.map((bank, index) => {
    const width = bank.master ? METER_BRIDGE.masterBlockWidth : METER_BRIDGE.blockWidth;
    const x = bank.master ? METER_BRIDGE.lastBlockRight - width : METER_BRIDGE.firstBlockX + index * blockPitch;
    const block = el('button', 'sm-block');
    block.type = 'button';
    block.dataset.control = `stagemix-bank-${bank.id}`;
    block.setAttribute('aria-label', `Bank ${bank.label}`);
    place(block, x, METER_BRIDGE.blockTop, width, METER_BRIDGE.blockLabelY - METER_BRIDGE.blockTop + METER_BRIDGE.blockLabelFontSize);
    const meters = el('span', 'sm-block__meters');
    place(meters, 0, 0, width, METER_BRIDGE.blockHeight);
    meters.style.padding = `${METER_BRIDGE.blockMeterInset}px`;
    const ids = bankChannelIds(bank);
    const bars = ids.map(() => {
      const cell = el('span', 'sm-block__cell');
      const bar = el('span', 'sm-block__bar');
      const marker = el('span', 'sm-block__fader');
      cell.append(bar, marker);
      meters.append(cell);
      return { bar, marker };
    });
    const label = el('span', 'sm-block__label', bank.label);
    label.style.fontSize = `${METER_BRIDGE.blockLabelFontSize}px`;
    place(label, 0, METER_BRIDGE.blockLabelY - METER_BRIDGE.blockTop - METER_BRIDGE.blockLabelFontSize / 2, width, METER_BRIDGE.blockLabelFontSize);
    block.append(meters, label);
    block.addEventListener('click', () => selectBank(bank));
    bridge.append(block);
    return { bank, block, ids, bars };
  });
  screen.append(bridge);

  // --- Linke Navigation -----------------------------------------------------
  const nav = el('nav', 'sm-nav');
  nav.setAttribute('aria-label', 'StageMix Navigation');
  let selectorIndex = 0;
  const selector = el('div', 'sm-selector');
  selector.dataset.control = 'stagemix-display-selector';
  placeCentered(selector, NAV.x + NAV.width / 2, NAV.selector.cy, NAV.width, NAV.buttonHeight);
  const prev = button('◀', 'sm-selector__arrow', 'stagemix-display-prev');
  const next = button('▶', 'sm-selector__arrow', 'stagemix-display-next');
  const selectorLabel = el('span', 'sm-selector__label', NAV.selector.options[selectorIndex]);
  const cycle = (step) => {
    const count = NAV.selector.options.length;
    selectorIndex = (selectorIndex + step + count) % count;
    selectorLabel.textContent = NAV.selector.options[selectorIndex];
  };
  prev.addEventListener('click', () => cycle(-1));
  next.addEventListener('click', () => cycle(1));
  selector.append(prev, selectorLabel, next);
  selector.style.fontSize = `${NAV.fontSize}px`;
  nav.append(selector);
  NAV.buttons.forEach((item) => {
    const height = item.height ?? NAV.buttonHeight;
    const node = button(item.label, 'sm-nav__button', `stagemix-${item.id}`);
    placeCentered(node, NAV.x + NAV.width / 2, item.cy, NAV.width, height);
    node.style.fontSize = `${NAV.fontSize}px`;
    node.style.borderRadius = `${NAV.buttonHeight / 2}px`;
    if (item.id === 'cue-clear') node.addEventListener('click', () => model.clearCues());
    else node.addEventListener('click', () => node.classList.toggle('is-active'));
    nav.append(node);
  });
  screen.append(nav);

  // --- Kanalzüge ------------------------------------------------------------
  const pitch = STRIP.pitch;
  const travel = STRIP.fader.trackBottom - STRIP.fader.trackTop;
  const strips = [];
  for (let slot = 0; slot < CHANNELS_PER_BANK; slot++) {
    const node = el('div', 'sm-strip');
    place(node, STRIP.firstX + slot * pitch, STRIP.top, pitch, SCREEN.height - STRIP.top);
    const center = pitch / 2;
    const local = (y) => y - STRIP.top;

    const eqBox = el('div', 'sm-strip__eq');
    place(eqBox, STRIP.eq.inset, local(STRIP.eq.top), pitch - STRIP.eq.inset * 2, STRIP.eq.height);
    eqBox.append(eqThumbnail(pitch - STRIP.eq.inset * 2, STRIP.eq.height));

    const cue = button('CUE', 'sm-pill sm-pill--cue', '');
    placeCentered(cue, center, local(STRIP.cue.cy), STRIP.cue.width, STRIP.cue.height);
    const on = button('ON', 'sm-pill sm-pill--on', '');
    placeCentered(on, center, local(STRIP.on.cy), STRIP.on.width, STRIP.on.height);
    const divider = el('span', 'sm-strip__divider');
    place(divider, 0, local(STRIP.dividerY), pitch, 1);

    const watermark = el('span', 'sm-strip__watermark');
    watermark.style.fontSize = `${STRIP.watermark.fontSize}px`;
    watermark.style.left = `${center + STRIP.watermark.offsetX}px`;
    watermark.style.top = `${local(STRIP.watermark.bottom)}px`;

    const meter = el('span', 'sm-strip__meter');
    const meterTop = local(STRIP.meter.top);
    const meterHeight = local(STRIP.fader.trackBottom) - meterTop;
    place(meter, center + STRIP.meter.offsetX, meterTop, STRIP.meter.width, meterHeight);
    const meterFill = el('span', 'sm-strip__meter-fill');
    meter.append(meterFill);

    const trackX = center + STRIP.fader.trackOffsetX;
    const track = el('span', 'sm-strip__track');
    place(track, trackX - STRIP.fader.trackWidth / 2, local(STRIP.fader.trackTop), STRIP.fader.trackWidth, travel);
    const ticks = SCALE_MARK_DB.map((db) => {
      const tick = el('span', 'sm-strip__tick');
      place(tick, trackX + STRIP.fader.tickOffsetX, local(STRIP.fader.trackTop) + dbToPosition(db) * travel, STRIP.fader.tickLength, 1);
      return tick;
    });

    const fader = el('div', 'sm-fader');
    fader.setAttribute('role', 'slider');
    fader.tabIndex = 0;
    place(fader, trackX - STRIP.fader.capWidth / 2, local(STRIP.fader.trackTop) - STRIP.fader.capHeight / 2, STRIP.fader.capWidth, travel + STRIP.fader.capHeight);
    const cap = el('span', 'sm-fader__cap');
    cap.style.height = `${STRIP.fader.capHeight}px`;
    const capLabel = el('span', 'sm-fader__label');
    capLabel.style.fontSize = `${STRIP.fader.capLabelFontSize}px`;
    cap.append(capLabel);
    fader.append(cap);

    const nameRow = el('div', 'sm-strip__name-row');
    place(nameRow, STRIP.nameRow.inset, local(STRIP.nameRow.top), pitch - STRIP.nameRow.inset * 2, STRIP.nameRow.height);
    const colorBar = el('span', 'sm-strip__color');
    colorBar.style.height = `${STRIP.nameRow.colorBarHeight}px`;
    const name = el('span', 'sm-strip__name');
    name.style.fontSize = `${STRIP.nameRow.fontSize}px`;
    nameRow.append(colorBar, name);

    node.append(eqBox, cue, on, divider, watermark, meter, track, ...ticks, fader, nameRow);
    screen.append(node);

    const strip = { node, cue, on, fader, cap, capLabel, meterFill, colorBar, name, watermark, eqBox, channelId: null, touching: false };
    cue.addEventListener('click', () => strip.channelId && model.update(strip.channelId, { cue: !model.get(strip.channelId).cue }));
    on.addEventListener('click', () => strip.channelId && model.update(strip.channelId, { on: !model.get(strip.channelId).on }));
    const pointerToDb = (event) => {
      const rect = fader.getBoundingClientRect();
      const factor = rect.height / (travel + STRIP.fader.capHeight);
      const y = (event.clientY - rect.top) / factor - STRIP.fader.capHeight / 2;
      return positionToDb(y / travel);
    };
    onDrag(fader, {
      onStart: (event) => { strip.touching = true; model.update(strip.channelId, { faderDb: pointerToDb(event) }); },
      onMove: (event) => model.update(strip.channelId, { faderDb: pointerToDb(event) }),
      onEnd: () => { strip.touching = false; renderStrip(strip); }
    });
    fader.addEventListener('keydown', (event) => {
      const current = model.get(strip.channelId).faderDb;
      const base = current === -Infinity ? METER_FLOOR_DB : current;
      if (event.key === 'ArrowUp') model.update(strip.channelId, { faderDb: Math.min(SCALE_MARK_DB[0], base + 1) });
      else if (event.key === 'ArrowDown') model.update(strip.channelId, { faderDb: base - 1 });
      else return;
      event.preventDefault();
    });
    strips.push(strip);
  }

  function renderStrip(strip) {
    const { node } = strip;
    if (!strip.channelId) { node.hidden = true; return; }
    node.hidden = false;
    const channel = model.get(strip.channelId);
    const master = MASTER_CHANNELS.find((m) => m.id === strip.channelId);
    const control = `stagemix-${strip.channelId.toLowerCase()}`;
    node.dataset.control = control;
    strip.cue.dataset.control = `${control}-cue`;
    strip.on.dataset.control = `${control}-on`;
    strip.fader.dataset.control = `${control}-fader`;
    strip.fader.setAttribute('aria-label', `Fader ${channel.name}`);
    strip.fader.setAttribute('aria-valuetext', `${formatDb(channel.faderDb)} dB`);
    strip.cue.hidden = Boolean(master?.noCue);
    strip.cue.classList.toggle('is-active', channel.cue);
    strip.on.classList.toggle('is-active', channel.on);
    node.classList.toggle('is-off', !channel.on);
    strip.eqBox.hidden = strip.channelId === 'MON';
    strip.cap.style.top = `${dbToPosition(channel.faderDb) * (STRIP.fader.trackBottom - STRIP.fader.trackTop)}px`;
    strip.cap.classList.toggle('is-touching', strip.touching);
    strip.cap.classList.toggle('is-red', master?.capColor === 'red');
    strip.capLabel.textContent = strip.touching ? formatDb(channel.faderDb) : (master?.capLabel ?? strip.channelId);
    const ratio = levelRatio(channel, strips.indexOf(strip));
    strip.meterFill.style.height = `${ratio * 100}%`;
    strip.meterFill.classList.toggle('is-warn', ratio > METER_WARN_RATIO);
    strip.colorBar.style.background = channelColor(channel.color);
    strip.name.textContent = channel.name;
    strip.watermark.textContent = master ? master.name.split(' ')[0] : strip.channelId;
  }

  function renderBridge() {
    blocks.forEach(({ bank, block, ids, bars }) => {
      block.classList.toggle('is-active', bank === currentBank);
      ids.forEach((id, i) => {
        const channel = model.get(id);
        const ratio = levelRatio(channel, i);
        bars[i].bar.style.height = `${ratio * 100}%`;
        bars[i].bar.classList.toggle('is-warn', ratio > METER_WARN_RATIO);
        bars[i].bar.classList.toggle('is-off', !channel.on);
        bars[i].marker.style.top = `${dbToPosition(channel.faderDb) * 100}%`;
      });
    });
  }

  function render() {
    strips.forEach(renderStrip);
    renderBridge();
  }

  function selectBank(bank) {
    currentBank = bank;
    const ids = bankChannelIds(bank);
    strips.forEach((strip, slot) => { strip.channelId = ids[slot] ?? null; });
    render();
  }

  model.subscribe(render);
  selectBank(currentBank);

  device.dataset.tutRoot = ''; // Bezugsrahmen für Tutorial-Highlights
  viewport.append(device);
  container.append(viewport);
  const scale = createScaler({ container, viewport, content: device, width: DEVICE.width, height: DEVICE.height });
  window.addEventListener('resize', scale);
  return { scale };
}
