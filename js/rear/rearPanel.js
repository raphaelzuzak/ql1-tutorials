/**
 * rear/rearPanel.js – Rückansicht des QL1 als eine SVG-Zeichnung im
 * Design-Koordinatensystem (rear/config.js). Jeder Anschluss ist eine
 * fokussierbare Gruppe mit data-control-ID; Antippen, Hover oder Fokus
 * zeigt Name und Funktion in einem gut lesbaren Info-Label (HTML außerhalb
 * der Skalierung).
 */
import { el, svg } from '../dom.js';
import { isExplainEnabled } from '../explain/state.js';
import { createScaler } from '../scaling.js';
import {
  REAR, FEET, PANEL_SCREWS, REAR_BRANDING, CONNECTOR, LAMP, OMNI_OUT, INPUT, MIDI,
  WORD_CLOCK, GPI, DIGITAL_OUT, GROUND_SCREW, NOTICE, EXHAUST, POWER_SWITCH, AC_IN,
  SLOTS, SLOT_STYLE, DANTE, NETWORK, INFO, INFO_LABEL
} from './config.js';
import {
  screw, xlr, din5, bnc, dsub15, rj45, etherCon, acInlet, fan, rocker, placed
} from './connectors.js';

/** Zusätzlicher Rand der Tippfläche um die Zeichnung (Design-Pixel). */
const HIT_PADDING = 6;
/** Abstand der Gruppenbeschriftung über der Rahmenlinie. */
const GROUP_LABEL_PADDING_X = 5;
/** Geschätzte Zeichenbreite relativ zur Schriftgrösse (für die Etikettbreite). */
const APPROX_CHAR_WIDTH = 0.62;
/** Eckenradius der Beschriftungsfelder. */
const LABEL_BOX_CORNER = 2;
/** Vertikale Lage der zwei Textzeilen im OMNI-OUT-Feld (Anteil der Höhe). */
const TWO_LINE_Y = [0.3, 0.75];
/** Netzwerk-Symbol über dem NETWORK-Port (Pfad in px um den Mittelpunkt). */
const NETWORK_ICON_PATH = 'M -14 6 V 0 H 14 V 6 M 0 0 V -6 M -6 -6 H 6';

function text(content, attrs) {
  const node = svg('text', attrs);
  node.textContent = content;
  return node;
}

/** Rahmen einer Anschlussgruppe mit Beschriftung oben mittig (Foto). */
function groupFrame({ x, y, width, height }, label) {
  const g = svg('g', { class: 'rear-group' });
  g.append(svg('rect', {
    x, y, width, height, rx: CONNECTOR.groupFrameRadius,
    'stroke-width': CONNECTOR.groupFrameLineWidth, class: 'rear-group__frame'
  }));
  if (label) {
    const labelText = text(label, {
      x: x + width / 2, y, 'font-size': CONNECTOR.groupLabelFontSize,
      'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-group__label'
    });
    // Hintergrund hinter der Beschriftung unterbricht die Rahmenlinie.
    const approxWidth = label.length * CONNECTOR.groupLabelFontSize * APPROX_CHAR_WIDTH + GROUP_LABEL_PADDING_X * 2;
    g.append(svg('rect', {
      x: x + width / 2 - approxWidth / 2, y: y - CONNECTOR.groupLabelFontSize / 2,
      width: approxWidth, height: CONNECTOR.groupLabelFontSize, class: 'rear-group__label-bg'
    }), labelText);
  }
  return g;
}

function numberTab(cx, y, number) {
  const { width, height, fontSize } = CONNECTOR.numberTab;
  const g = svg('g', { class: 'rear-number-tab' });
  g.append(svg('rect', { x: cx - width / 2, y, width, height, rx: LABEL_BOX_CORNER }));
  g.append(text(String(number), { x: cx, y: y + height / 2, 'font-size': fontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central' }));
  return g;
}

export function createRearView(container) {
  container.innerHTML = '';
  const viewport = el('div', 'ql1-viewport');
  const content = el('div', 'rear-panel');
  content.style.width = `${REAR.width}px`;
  content.style.height = `${REAR.height}px`;

  const root = svg('svg', { viewBox: `0 0 ${REAR.width} ${REAR.height}`, width: REAR.width, height: REAR.height, class: 'rear-svg' });
  const info = el('div', 'rear-info');
  info.setAttribute('role', 'status');
  info.setAttribute('aria-live', 'polite');
  info.hidden = true;

  // --- Interaktivität -------------------------------------------------------
  let active = null;
  let hideTimer = 0;
  const showInfo = (node, pinned) => {
    clearTimeout(hideTimer);
    if (active && active !== node) active.classList.remove('is-active');
    active = node;
    node.classList.add('is-active');
    info.innerHTML = '';
    info.append(el('strong', '', node.dataset.name), el('span', '', node.dataset.info));
    info.hidden = false;
    info.dataset.pinned = String(pinned);
  };
  const hideInfo = () => {
    if (info.dataset.pinned === 'true') return;
    hideTimer = setTimeout(() => {
      active?.classList.remove('is-active');
      active = null;
      info.hidden = true;
    }, INFO_LABEL.hideDelayMs);
  };

  /**
   * Macht eine Zeichnung zu einem bedienbaren Anschluss.
   * @param {SVGGElement} drawing  Zeichnung (bereits positioniert)
   * @param {{control:string, name:string, info:string}} meta
   */
  const connector = (drawing, meta) => {
    const g = svg('g', {
      class: 'rear-connector', tabindex: 0, role: 'button',
      'data-control': meta.control, 'data-name': meta.name, 'data-info': meta.info,
      'aria-label': `${meta.name}: ${meta.info}`
    });
    g.append(drawing);
    root.append(g);
    g.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') showInfo(g, false); });
    g.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') hideInfo(); });
    // Antippen/Fokus: mit eingeschaltetem Erklärfenster (js/explain/) zeigt dieses den
    // Text (Quelle: INFO, rear/explanations.js); sonst wie bisher das angeheftete Label.
    g.addEventListener('click', () => { if (!isExplainEnabled()) showInfo(g, true); });
    g.addEventListener('focus', () => { if (!isExplainEnabled()) showInfo(g, true); });
    g.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (isExplainEnabled()) g.dispatchEvent(new MouseEvent('click', { bubbles: true })); // Tastatur → Erklärfenster
      else showInfo(g, true);
    });
    return g;
  };
  /** Unsichtbares Rechteck als Mindest-Tippfläche. */
  const hitArea = (cx, cy, width, height) => {
    const w = Math.max(width + HIT_PADDING * 2, CONNECTOR.minHitSize);
    const h = Math.max(height + HIT_PADDING * 2, CONNECTOR.minHitSize);
    return svg('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, class: 'rear-hit' });
  };
  const at = (node, x, y) => placed(node, x, y);
  const group = (...children) => { const g = svg('g'); g.append(...children); return g; };

  // --- Gehäuse --------------------------------------------------------------
  root.append(svg('rect', { x: 0, y: 0, width: REAR.width, height: REAR.bodyBottom, rx: REAR.cornerRadius, class: 'rear-body' }));
  root.append(svg('rect', { x: 0, y: 0, width: REAR.width, height: REAR.topRimHeight, rx: REAR.cornerRadius, class: 'rear-rim' }));
  [0, REAR.width - REAR.sideCheekWidth].forEach((x) => {
    root.append(svg('rect', { x, y: 0, width: REAR.sideCheekWidth, height: REAR.bodyBottom, rx: REAR.cornerRadius / 2, class: 'rear-cheek' }));
  });
  const up = REAR.upperPanel;
  root.append(svg('rect', { ...up, class: 'rear-upper-panel' }));
  root.append(svg('line', { x1: up.x, x2: up.x + up.width, y1: up.y + up.height, y2: up.y + up.height, class: 'rear-step' }));
  FEET.xs.forEach((x) => root.append(svg('rect', { x, y: FEET.y, width: FEET.width, height: FEET.height, rx: FEET.cornerRadius, class: 'rear-foot' })));
  PANEL_SCREWS.xs.forEach((x) => root.append(at(screw(PANEL_SCREWS.radius), x, PANEL_SCREWS.cy)));

  // --- Branding -------------------------------------------------------------
  const { emblem, wordmark, model, modelSubtitle } = REAR_BRANDING;
  const emblemGroup = svg('g', { class: 'rear-emblem', transform: `translate(${emblem.cx} ${emblem.cy})` });
  // UNSICHER: Das echte Markenemblem wird bewusst nicht nachgebildet; neutraler Doppelring als Platzhalter.
  emblemGroup.append(svg('circle', { r: emblem.radius }));
  emblemGroup.append(svg('circle', { r: emblem.radius * emblem.innerRatio }));
  root.append(emblemGroup);
  root.append(text('YAMAHA', { x: wordmark.x, y: wordmark.cy, 'font-size': wordmark.fontSize, 'dominant-baseline': 'central', class: 'rear-wordmark' }));
  root.append(text('QL1', { x: model.x, y: model.cy, 'font-size': model.fontSize, 'dominant-baseline': 'central', class: 'rear-model' }));
  root.append(text('DIGITAL MIXING CONSOLE', { x: modelSubtitle.x, y: modelSubtitle.cy, 'font-size': modelSubtitle.fontSize, 'dominant-baseline': 'central', class: 'rear-print' }));

  // --- LAMP -----------------------------------------------------------------
  const lampTab = svg('g', { class: 'rear-push', transform: `translate(0 ${LAMP.pushTabOffsetY})` });
  lampTab.append(svg('rect', { x: -CONNECTOR.pushTab.width / 2, y: -CONNECTOR.pushTab.height / 2, width: CONNECTOR.pushTab.width, height: CONNECTOR.pushTab.height, rx: CONNECTOR.pushTab.height / 2 }));
  lampTab.append(text('PUSH', { 'font-size': CONNECTOR.pushTab.fontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central' }));
  const lampDrawing = at(group(hitArea(0, 0, LAMP.radius * 2, LAMP.radius * 2), xlr({ gender: 'female', radius: LAMP.radius, pinCount: 4, screws: false }), lampTab), LAMP.cx, LAMP.cy);
  connector(lampDrawing, { control: 'rear-lamp', ...INFO.lamp });
  root.append(text('LAMP', { x: LAMP.label.x, y: LAMP.label.y, 'font-size': LAMP.label.fontSize, 'dominant-baseline': 'central', class: 'rear-print rear-print--bold' }));
  LAMP.subLabel.forEach((line, i) => root.append(text(line, {
    x: LAMP.label.x, y: LAMP.label.y + LAMP.label.fontSize + i * LAMP.subLabelFontSize * 1.2,
    'font-size': LAMP.subLabelFontSize, 'dominant-baseline': 'central', class: 'rear-print'
  })));

  // --- OMNI OUT 1–8 ---------------------------------------------------------
  root.append(groupFrame(OMNI_OUT.frame));
  OMNI_OUT.centersX.forEach((cx, i) => {
    const number = OMNI_OUT.numbers[i];
    root.append(numberTab(cx, OMNI_OUT.numberTabY, number));
    const drawing = at(group(hitArea(0, 0, CONNECTOR.xlrRadius * 2, CONNECTOR.xlrRadius * 2), xlr({ gender: 'male' })), cx, OMNI_OUT.cy);
    connector(drawing, { control: `rear-omni-out-${number}`, name: `${INFO.omniOut.name} ${number}`, info: INFO.omniOut.text });
  });
  const omniLabel = svg('g', { class: 'rear-label-box' });
  const ol = OMNI_OUT.label;
  omniLabel.append(svg('rect', { x: ol.x, y: ol.y, width: ol.width, height: ol.height, rx: LABEL_BOX_CORNER }));
  omniLabel.append(text('OMNI OUT', { x: ol.x + ol.width / 2, y: ol.y + ol.height * TWO_LINE_Y[0], 'font-size': CONNECTOR.panelLabelFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central' }));
  omniLabel.append(text('+4dBu', { x: ol.x + ol.width / 2, y: ol.y + ol.height * TWO_LINE_Y[1], 'font-size': CONNECTOR.panelSubLabelFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central' }));
  root.append(omniLabel);

  // --- INPUT 1–16 -----------------------------------------------------------
  root.append(groupFrame(INPUT.frame));
  INPUT.rows.forEach((row) => {
    INPUT.centersX.forEach((cx, i) => {
      const number = row.numbers[i];
      const tab = numberTab(cx, row.numberTabY, number);
      root.append(tab);
      const drawing = at(group(hitArea(0, 0, CONNECTOR.xlrRadius * 2, CONNECTOR.xlrRadius * 2), xlr({ gender: 'female', pushTab: true })), cx, row.cy);
      connector(drawing, { control: `rear-input-${number}`, name: `${INFO.input.name} ${number}`, info: INFO.input.text });
    });
  });
  const il = INPUT.label;
  const inputLabel = svg('g', { class: 'rear-label-box' });
  inputLabel.append(svg('rect', { x: il.x, y: il.y, width: il.width, height: il.height, rx: LABEL_BOX_CORNER }));
  inputLabel.append(text('INPUT', { x: il.x + il.width / 2, y: il.y + il.height / 2, 'font-size': CONNECTOR.panelLabelFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central' }));
  root.append(inputLabel);

  // --- MIDI / WORD CLOCK / GPI / DIGITAL OUT --------------------------------
  root.append(groupFrame(MIDI.frame, MIDI.label));
  MIDI.ports.forEach((port) => {
    root.append(text(port.label, { x: port.cx, y: port.cy + MIDI.portLabelOffsetY, 'font-size': CONNECTOR.groupLabelFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print rear-print--bold' }));
    connector(at(group(hitArea(0, 0, MIDI.radius * 2, MIDI.radius * 2), din5(MIDI.radius)), port.cx, port.cy),
      { control: `rear-midi-${port.id}`, name: `MIDI ${port.label}`, info: INFO.midi.text });
  });
  root.append(groupFrame(WORD_CLOCK.frame, WORD_CLOCK.label));
  WORD_CLOCK.ports.forEach((port) => {
    root.append(text(port.label, { x: port.cx, y: port.cy + WORD_CLOCK.portLabelOffsetY, 'font-size': CONNECTOR.groupLabelFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print rear-print--bold' }));
    connector(at(group(hitArea(0, 0, WORD_CLOCK.radius * 2, WORD_CLOCK.radius * 2), bnc(WORD_CLOCK.radius)), port.cx, port.cy),
      { control: `rear-word-clock-${port.id}`, name: `WORD CLOCK ${port.label}`, info: INFO.wordClock.text });
  });
  const term = WORD_CLOCK.terminationLabel;
  root.append(text('75Ω TERMINATED', { x: term.cx, y: term.cy, 'font-size': term.fontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print' }));

  root.append(groupFrame(GPI.frame, GPI.label));
  connector(at(group(hitArea(0, 0, GPI.flangeWidth, GPI.flangeHeight), dsub15(GPI)), GPI.cx, GPI.cy), { control: 'rear-gpi', ...INFO.gpi });

  root.append(groupFrame(DIGITAL_OUT.frame, DIGITAL_OUT.label));
  connector(at(group(hitArea(0, 0, DIGITAL_OUT.radius * 2, DIGITAL_OUT.radius * 2), xlr({ gender: 'male', radius: DIGITAL_OUT.radius, screws: false })), DIGITAL_OUT.cx, DIGITAL_OUT.cy),
    { control: 'rear-digital-out', ...INFO.digitalOut });
  const dsl = DIGITAL_OUT.subLabel;
  root.append(text(dsl.text, { x: dsl.cx, y: dsl.cy, 'font-size': dsl.fontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print' }));

  // --- Erdung, Hinweis, Lüfter, Netz ----------------------------------------
  connector(at(group(hitArea(0, 0, GROUND_SCREW.radius * 2, GROUND_SCREW.radius * 2), screw(GROUND_SCREW.radius)), GROUND_SCREW.cx, GROUND_SCREW.cy),
    { control: 'rear-ground', ...INFO.ground });
  for (let i = 0; i < NOTICE.lines; i++) {
    root.append(svg('rect', { x: NOTICE.x, y: NOTICE.y + i * NOTICE.lineHeight, width: NOTICE.width * NOTICE.lineWidths[i], height: NOTICE.lineHeight * 0.45, class: 'rear-notice' }));
  }
  const fanDrawing = fan({
    width: EXHAUST.width, height: EXHAUST.height,
    radius: EXHAUST.fan.radius, rings: EXHAUST.fan.rings, screwInset: EXHAUST.cornerScrewInset
  });
  connector(at(group(fanDrawing), EXHAUST.fan.cx, EXHAUST.fan.cy), { control: 'rear-exhaust', ...INFO.exhaust });

  const ps = POWER_SWITCH;
  connector(at(group(hitArea(0, 0, ps.width, ps.height), rocker(ps.width, ps.height)), ps.x + ps.width / 2, ps.y + ps.height / 2), { control: 'rear-power', ...INFO.power });
  root.append(text('I', { x: ps.onSymbol.cx, y: ps.onSymbol.cy, 'font-size': ps.symbolFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print' }));
  root.append(text('⏻', { x: ps.standbySymbol.cx, y: ps.standbySymbol.cy, 'font-size': ps.symbolFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print' }));

  connector(at(group(hitArea(0, 0, AC_IN.flangeWidth, AC_IN.flangeHeight), acInlet(AC_IN)), AC_IN.cx, AC_IN.cy), { control: 'rear-ac-in', ...INFO.acIn });

  // --- SLOTS ----------------------------------------------------------------
  SLOTS.forEach((slot) => {
    const c = slot.cover;
    const cover = svg('g');
    cover.append(svg('rect', { x: 0, y: 0, width: c.width, height: c.height, rx: LABEL_BOX_CORNER, class: 'rear-slot' }));
    [SLOT_STYLE.screwInset, c.width - SLOT_STYLE.screwInset].forEach((x) => cover.append(at(screw(), x, c.height / 2)));
    connector(at(cover, c.x, c.y), { control: `rear-slot-${slot.id}`, name: `${INFO.slot.name} ${slot.id}`, info: INFO.slot.text });
    root.append(text('SLOT', { x: slot.label.cx, y: slot.label.cy - SLOT_STYLE.labelFontSize / 2, 'font-size': SLOT_STYLE.labelFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print rear-print--bold' }));
    root.append(svg('rect', { x: slot.label.cx - SLOT_STYLE.numberBoxWidth / 2, y: slot.label.cy + SLOT_STYLE.numberBoxGap, width: SLOT_STYLE.numberBoxWidth, height: SLOT_STYLE.numberBoxHeight, class: 'rear-label-box-plain' }));
    root.append(text(String(slot.id), { x: slot.label.cx, y: slot.label.cy + SLOT_STYLE.numberBoxGap + SLOT_STYLE.numberBoxHeight / 2, 'font-size': SLOT_STYLE.numberBoxHeight - SLOT_STYLE.numberTextInset, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-label-box-text' }));
  });

  // --- Dante ----------------------------------------------------------------
  root.append(groupFrame(DANTE.frame));
  DANTE.ports.forEach((port) => {
    root.append(text(port.label, { x: port.cx, y: port.cy + DANTE.portLabelOffsetY, 'font-size': DANTE.portLabelFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print rear-print--bold' }));
    connector(at(group(etherCon(DANTE.etherConWidth, DANTE.etherConHeight)), port.cx, port.cy),
      { control: `rear-dante-${port.id}`, name: `${INFO.dante.name} ${port.label}`, info: INFO.dante.text });
  });
  root.append(text('Dante', { x: DANTE.logo.x, y: DANTE.logo.cy, 'font-size': DANTE.logo.fontSize, 'dominant-baseline': 'central', class: 'rear-dante-logo' }));
  DANTE.ledGroupLabels.forEach((l) => root.append(text(l.text, { x: l.cx, y: DANTE.ledGroupLabelY, 'font-size': DANTE.smallFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print' })));
  DANTE.leds.forEach((led) => {
    root.append(text(led.kind === 'link' ? 'LINK/' : '', { x: led.cx, y: DANTE.ledLabelY - DANTE.smallFontSize, 'font-size': DANTE.smallFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print' }));
    root.append(text(led.kind === 'link' ? 'ACT' : '1G', { x: led.cx, y: DANTE.ledLabelY, 'font-size': DANTE.smallFontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rear-print' }));
    const meta = INFO[led.kind];
    const port = led.id.startsWith('primary') ? 'PRIMARY' : 'SECONDARY';
    const drawing = group(
      hitArea(led.cx, DANTE.ledCy, DANTE.ledRadius * 2, DANTE.ledRadius * 2),
      svg('circle', { cx: led.cx, cy: DANTE.ledCy, r: DANTE.ledRadius, class: `rear-led rear-led--${led.kind}` })
    );
    connector(drawing, { control: `rear-dante-${led.id}`, name: `${meta.name} (${port})`, info: meta.text });
  });

  // --- NETWORK --------------------------------------------------------------
  root.append(groupFrame(NETWORK.frame));
  const icon = svg('g', { class: 'rear-network-icon', transform: `translate(${NETWORK.icon.cx} ${NETWORK.icon.cy})` });
  icon.append(svg('path', { d: NETWORK_ICON_PATH }));
  root.append(icon);
  connector(at(group(hitArea(0, 0, NETWORK.width, NETWORK.height), rj45(NETWORK.width, NETWORK.height)), NETWORK.cx, NETWORK.cy), { control: 'rear-network', ...INFO.network });

  // Öffnet das Erklärfenster, tritt das Hover-Label zurück (nie zwei Texte zugleich).
  document.addEventListener('explain:open', () => {
    clearTimeout(hideTimer);
    info.dataset.pinned = 'false';
    active?.classList.remove('is-active');
    active = null;
    info.hidden = true;
  });

  // Antippen auf leere Fläche schließt das Info-Label.
  root.addEventListener('click', (event) => {
    if (!event.target.closest('.rear-connector')) {
      info.dataset.pinned = 'false';
      active?.classList.remove('is-active');
      active = null;
      info.hidden = true;
    }
  });

  content.append(root);
  content.dataset.tutRoot = ''; // Bezugsrahmen für Tutorial-Highlights
  viewport.append(content);
  container.append(viewport, info);

  const scale = createScaler({ container, viewport, content, width: REAR.width, height: REAR.height });
  window.addEventListener('resize', scale);
  return { scale };
}
