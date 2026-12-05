/**
 * console.js – Baut die komplette QL1-Draufsicht aus den Komponenten und
 * liefert eine Skalierungsfunktion zurück.
 *
 * Aufbau laut Handbuch (Top panel, S. 11):
 *  1 Channel Strip section   2 SENDS ON FADER   3 Display (Touchscreen)
 *  4 Selected Channel        5 USB              6 USER DEFINED KEYS
 *  7 FADER BANK              8 Master section
 */
import {
  CONSOLE, BRANDING, USB, TOP_PANEL, STRIPS, STRIP_LAYOUT
} from './config.js';
import { el, svg, place } from './dom.js';
import { createChannelStrip } from './components/channelStrip.js';
import { createTouchscreen } from './components/touchscreen.js';
import { createSendsOnFader } from './sections/sendsOnFader.js';
import { createUserDefinedKeys } from './sections/userDefinedKeys.js';
import { createSelectedChannel } from './sections/selectedChannel.js';
import { createFaderBank } from './sections/faderBank.js';

/** x-Position (absolut) des Kanalzugs mit Index 0..channelCount-1. */
export function stripX(index) {
  const groupOffset = Math.floor(index / STRIPS.groupSize) * STRIPS.groupGap;
  return STRIPS.firstStripX + index * STRIPS.pitch + groupOffset;
}

/** x-Position (absolut) des Master-Kanalzugs mit Index 0..1. */
export function masterStripX(index) {
  return STRIPS.masterFirstStripX + index * STRIPS.pitch;
}

/** YAMAHA-Emblem im eigenen Raster: Mittelpunkt (0,0), Außenradius, Strahlen. */
const EMBLEM = { viewBoxHalf: 10, radius: 9, rayLength: 7, rayAngles: [0, 120, 240] };

function createBody() {
  const body = el('div', 'ql1-body');
  place(body, 0, 0, CONSOLE.width, CONSOLE.height);
  body.style.borderRadius = `${CONSOLE.topCornerRadius}px ${CONSOLE.topCornerRadius}px ${CONSOLE.bottomCornerRadius}px ${CONSOLE.bottomCornerRadius}px`;
  body.style.setProperty('--cheek-width', `${CONSOLE.sideCheekWidth}px`);

  const lip = el('div', 'ql1-front-lip');
  place(lip, 0, CONSOLE.height - CONSOLE.frontLipHeight, CONSOLE.width, CONSOLE.frontLipHeight);
  body.append(lip);
  return body;
}

function createBranding() {
  const nodes = [];
  const { logo, subtitle, model } = BRANDING;

  // YAMAHA-Schriftzug mit stilisiertem Emblem (drei Stimmgabeln im Kreis,
  // hier vereinfacht als Kreis mit Strahlen).
  // UNSICHER: Logo und QL1-Schriftzug sind nur angenähert (keine Markengrafik).
  const logoEl = el('div', 'ql1-logo');
  logoEl.style.left = `${logo.centerX}px`;
  logoEl.style.top = `${logo.centerY}px`;
  logoEl.style.fontSize = `${logo.fontSize}px`;
  logoEl.style.gap = `${logo.emblemGap}px`;
  const half = EMBLEM.viewBoxHalf;
  const emblem = svg('svg', { viewBox: `${-half} ${-half} ${half * 2} ${half * 2}`, width: logo.emblemSize, height: logo.emblemSize, class: 'ql1-logo__emblem' });
  emblem.append(svg('circle', { r: EMBLEM.radius }));
  EMBLEM.rayAngles.forEach((angle) => {
    emblem.append(svg('line', { x1: 0, y1: 0, x2: 0, y2: -EMBLEM.rayLength, transform: `rotate(${angle})` }));
  });
  logoEl.append(emblem, el('span', '', 'YAMAHA'));
  nodes.push(logoEl);

  const subtitleEl = el('span', 'ql1-subtitle', 'DIGITAL MIXING CONSOLE');
  subtitleEl.style.left = `${subtitle.x}px`;
  subtitleEl.style.top = `${subtitle.centerY}px`;
  subtitleEl.style.fontSize = `${subtitle.fontSize}px`;
  nodes.push(subtitleEl);

  const modelEl = el('span', 'ql1-model', 'QL1');
  modelEl.style.left = `${model.x}px`;
  modelEl.style.top = `${model.centerY}px`;
  modelEl.style.fontSize = `${model.fontSize}px`;
  nodes.push(modelEl);

  const usb = el('div', 'ql1-usb');
  usb.dataset.control = 'usb';
  place(usb, USB.x, USB.y, USB.width, USB.height);
  // USB-Dreizack, vereinfacht (Koordinaten im eigenen 20x10-Raster).
  const usbSymbol = svg('svg', { class: 'ql1-usb-symbol', viewBox: '0 0 20 10' });
  place(usbSymbol, USB.symbolX, USB.y, USB.symbolWidth, USB.height);
  usbSymbol.append(
    svg('circle', { cx: 2, cy: 5, r: 1.6 }),
    svg('line', { x1: 2, y1: 5, x2: 17, y2: 5 }),
    svg('path', { d: 'M6 5 L9 2 H12' }),
    svg('path', { d: 'M8 5 L11 8 H13' }),
    svg('path', { d: 'M16 3.5 L19 5 L16 6.5 Z' })
  );
  const usbLabel = el('span', 'ql1-usb-label', 'USB');
  place(usbLabel, USB.labelX, USB.y, USB.labelWidth, USB.height);
  usbLabel.style.fontSize = `${USB.labelFontSize}px`;
  nodes.push(usb, usbSymbol, usbLabel);
  return nodes;
}

/** Hellgraue Bedienplatte mit abgeschrägter Ecke unten rechts (SVG). */
function createTopPanel() {
  const { x, y, width: w, height: h, cornerRadius: r, cutBottom, cutRight } = TOP_PANEL;
  const panel = svg('svg', { class: 'ql1-top-panel', width: w, height: h, viewBox: `0 0 ${w} ${h}` });
  place(panel, x, y, w, h);
  const d = [
    `M ${r} 0`, `H ${w - r}`, `Q ${w} 0 ${w} ${r}`,
    `V ${h - cutRight}`, `L ${w - cutBottom} ${h}`,
    `H ${r}`, `Q 0 ${h} 0 ${h - r}`, `V ${r}`, `Q 0 0 ${r} 0`, 'Z'
  ].join(' ');
  panel.append(svg('path', { d }));
  return panel;
}

/** Rahmenlinien um Kanalblöcke und Namensanzeigen (Foto: hellgraue Linien). */
function createStripFrames() {
  const nodes = [];
  const pad = STRIPS.framePadding;
  const top = STRIPS.frameTop;
  const height = STRIPS.frameBottom - STRIPS.frameTop;
  const lastIndex = STRIPS.channelCount - 1;

  const blockA = el('div', 'ql1-strip-frame');
  blockA.dataset.control = 'channel-strip-section';
  place(blockA, STRIPS.firstStripX - pad, top, stripX(lastIndex) + STRIPS.pitch + pad - (STRIPS.firstStripX - pad), height);
  const master = el('div', 'ql1-strip-frame');
  master.dataset.control = 'master-section';
  place(master, STRIPS.masterFrameX, top, STRIPS.masterFrameWidth, height);
  [blockA, master].forEach((frame) => { frame.style.borderWidth = `${STRIPS.frameLineWidth}px`; });
  nodes.push(blockA, master);

  // Namensrahmen je Gruppe (1–8, 9–16, Master).
  const nameTop = top + STRIP_LAYOUT.nameFrameTop;
  const nameHeight = STRIP_LAYOUT.nameFrameBottom - STRIP_LAYOUT.nameFrameTop;
  const groups = [];
  for (let start = 0; start < STRIPS.channelCount; start += STRIPS.groupSize) {
    groups.push([stripX(start), stripX(start + STRIPS.groupSize - 1) + STRIPS.pitch]);
  }
  groups.push([masterStripX(0), masterStripX(STRIPS.masterLabels.length - 1) + STRIPS.pitch]);
  groups.forEach(([left, right]) => {
    const frame = el('div', 'ql1-name-frame');
    place(frame, left - pad, nameTop, right - left + pad * 2, nameHeight);
    frame.style.borderWidth = `${STRIPS.frameLineWidth}px`;
    nodes.push(frame);
  });
  return nodes;
}

/**
 * Baut die Konsole in `container` und gibt { scale, update } zurück.
 * Wichtig: scale() erst aufrufen, wenn der Container sichtbar ist
 * (#app ist während des Ladens display:none → Größe 0).
 * @param {HTMLElement} container
 * @param {ReturnType<import('./state.js').createState>} state
 */
export function buildConsole(container, state) {
  container.innerHTML = '';

  // Der Viewport bekommt die skalierte Größe, damit das Layout (Zentrierung,
  // Scrollen) mit den sichtbaren Maßen rechnet; die Konsole selbst wird per
  // transform skaliert.
  const viewport = el('div', 'ql1-viewport');
  const consoleEl = el('div', 'ql1-console');
  consoleEl.style.width = `${CONSOLE.width}px`;
  consoleEl.style.height = `${CONSOLE.height}px`;

  const strips = [];
  for (let index = 0; index < STRIPS.channelCount; index++) {
    strips.push(createChannelStrip({ x: stripX(index), channel: state.channel(String(index + 1)), state }));
  }
  STRIPS.masterLabels.forEach((label, index) => {
    strips.push(createChannelStrip({ x: masterStripX(index), channel: state.channel(label), state }));
  });
  const touchscreen = createTouchscreen(state);

  consoleEl.append(
    createBody(),
    ...createBranding(),
    createTopPanel(),
    createSendsOnFader(),
    touchscreen.element,
    ...createSelectedChannel(state),
    createUserDefinedKeys(),
    createFaderBank(),
    ...createStripFrames(),
    ...strips.map((strip) => strip.element)
  );
  viewport.append(consoleEl);
  container.append(viewport);

  const update = () => {
    strips.forEach((strip) => strip.update());
    touchscreen.update();
  };
  state.subscribe(update);

  // Skaliert nur, wenn der Container eine Größe hat; #app ist während des
  // Aufbaus display:none, ein früher Aufruf ergäbe sonst scale(0).
  function scale() {
    const style = getComputedStyle(container);
    const availableWidth = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const availableHeight = container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    if (availableWidth <= 0 || availableHeight <= 0) return;
    const factor = Math.min(availableWidth / CONSOLE.width, availableHeight / CONSOLE.height, 1);
    consoleEl.style.transform = `scale(${factor})`;
    viewport.style.width = `${CONSOLE.width * factor}px`;
    viewport.style.height = `${CONSOLE.height * factor}px`;
  }
  window.addEventListener('resize', scale);

  return { scale, update };
}
