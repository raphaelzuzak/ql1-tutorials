/**
 * rear/connectors.js – SVG-Zeichnungen der Rückseiten-Anschlüsse.
 * Jede Funktion gibt eine SVG-Gruppe zurück, die um (0,0) gezeichnet ist und
 * vom Aufrufer per transform an die Position aus rear/config.js gesetzt wird.
 * Proportionen innerhalb eines Steckers sind als Anteile des Radius bzw. der
 * Breite angegeben (benannte Konstanten oben).
 */
import { svg } from '../dom.js';
import { CONNECTOR } from './config.js';

/** XLR: Innenradius (Kontakteinsatz) relativ zum Außenradius. */
const XLR_INSERT_RATIO = 0.62;
/** XLR: Radius des Metallrings relativ zum Außenradius. */
const XLR_RING_RATIO = 0.82;
/** XLR-3: Lage der Kontakte (Anteil des Insert-Radius) und Kontaktgröße. */
const XLR_PIN_DISTANCE = 0.5;
const XLR_PIN_RATIO = 0.13;
/** Winkel der drei XLR-3-Kontakte (Grad, 0 = oben, im Uhrzeigersinn). */
const XLR3_PIN_ANGLES = [-120, 120, 180];
/** XLR-4: vier Kontakte. */
const XLR4_PIN_ANGLES = [-135, -45, 45, 135];
/** Schraubenschlitz relativ zum Schraubenradius. */
const SCREW_SLOT_RATIO = 0.7;

/** Kreuzschlitzschraube. */
export function screw(radius = CONNECTOR.screwRadius) {
  const g = svg('g', { class: 'rear-screw' });
  g.append(svg('circle', { r: radius }));
  const slot = radius * SCREW_SLOT_RATIO;
  g.append(svg('path', { d: `M ${-slot} 0 H ${slot} M 0 ${-slot} V ${slot}`, class: 'rear-screw__slot' }));
  return g;
}

function placed(node, x, y) {
  node.setAttribute('transform', `translate(${x} ${y})`);
  return node;
}

function pins(angles, insertRadius, className) {
  const g = svg('g');
  angles.forEach((angle) => {
    const rad = (angle * Math.PI) / 180;
    const r = insertRadius * XLR_PIN_DISTANCE;
    g.append(svg('circle', {
      cx: (Math.sin(rad) * r).toFixed(2),
      cy: (-Math.cos(rad) * r).toFixed(2),
      r: insertRadius * XLR_PIN_RATIO,
      class: className
    }));
  });
  return g;
}

/**
 * XLR-Anschluss.
 * @param {Object} o
 * @param {'male'|'female'} o.gender   male = Stifte (Ausgang), female = Buchsen (Eingang)
 * @param {number} [o.radius]
 * @param {number} [o.pinCount]        3 oder 4
 * @param {boolean} [o.pushTab]        PUSH-Lasche (bei Buchsen)
 * @param {boolean} [o.screws]         zwei diagonale Befestigungsschrauben
 */
export function xlr({ gender, radius = CONNECTOR.xlrRadius, pinCount = 3, pushTab = false, screws = true }) {
  const g = svg('g', { class: `rear-xlr rear-xlr--${gender}` });
  if (screws) {
    const offset = CONNECTOR.xlrScrewOffset * (radius / CONNECTOR.xlrRadius);
    g.append(placed(screw(), -offset, -offset), placed(screw(), offset, offset));
  }
  g.append(svg('circle', { r: radius, class: 'rear-xlr__flange' }));
  g.append(svg('circle', { r: radius * XLR_RING_RATIO, class: 'rear-xlr__ring' }));
  const insert = radius * XLR_INSERT_RATIO;
  g.append(svg('circle', { r: insert, class: 'rear-xlr__insert' }));
  const angles = pinCount === 4 ? XLR4_PIN_ANGLES : XLR3_PIN_ANGLES;
  g.append(pins(angles, insert, gender === 'male' ? 'rear-xlr__pin' : 'rear-xlr__socket'));
  if (pushTab) {
    const { offsetY, width, height, fontSize } = CONNECTOR.pushTab;
    const tab = svg('g', { class: 'rear-push', transform: `translate(0 ${offsetY * (radius / CONNECTOR.xlrRadius)})` });
    tab.append(svg('rect', { x: -width / 2, y: -height / 2, width, height, rx: height / 2 }));
    const text = svg('text', { 'font-size': fontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central' });
    text.textContent = 'PUSH';
    tab.append(text);
    g.append(tab);
  }
  return g;
}

/** DIN-5 (MIDI). */
const DIN_PIN_ANGLES = [-90, -45, 0, 45, 90];
const DIN_PIN_DISTANCE = 0.55;
const DIN_PIN_RATIO = 0.09;
const DIN_KEY_WIDTH = 0.18;
/** Führungsnut unten: Oberkante und Höhe relativ zum Radius. */
const DIN_KEY_TOP = 0.55;
const DIN_KEY_HEIGHT = 0.25;
export function din5(radius) {
  const g = svg('g', { class: 'rear-din' });
  g.append(svg('circle', { r: radius, class: 'rear-din__body' }));
  g.append(svg('circle', { r: radius * XLR_INSERT_RATIO * 1.2, class: 'rear-din__insert' }));
  DIN_PIN_ANGLES.forEach((angle) => {
    const rad = (angle * Math.PI) / 180;
    g.append(svg('circle', {
      cx: (Math.sin(rad) * radius * DIN_PIN_DISTANCE).toFixed(2),
      cy: (-Math.cos(rad) * radius * DIN_PIN_DISTANCE).toFixed(2),
      r: radius * DIN_PIN_RATIO,
      class: 'rear-xlr__socket'
    }));
  });
  g.append(svg('rect', { x: -radius * DIN_KEY_WIDTH / 2, y: radius * DIN_KEY_TOP, width: radius * DIN_KEY_WIDTH, height: radius * DIN_KEY_HEIGHT, class: 'rear-xlr__socket' }));
  return g;
}

/** BNC (Word Clock). */
const BNC_COLLAR_RATIO = 0.72;
const BNC_PIN_RATIO = 0.16;
const BNC_LUG_RATIO = 0.18;
/** Sechskant-Mutter hinter der Buchse. */
const BNC_NUT_SIDES = 6;
export function bnc(radius) {
  const g = svg('g', { class: 'rear-bnc' });
  g.append(svg('polygon', { points: hexPoints(radius * 1.15), class: 'rear-bnc__nut' }));
  g.append(svg('circle', { r: radius, class: 'rear-bnc__body' }));
  g.append(svg('circle', { r: radius * BNC_COLLAR_RATIO, class: 'rear-bnc__collar' }));
  g.append(svg('circle', { r: radius * BNC_PIN_RATIO, class: 'rear-bnc__pin' }));
  [-1, 1].forEach((side) => g.append(svg('circle', { cx: side * radius, cy: 0, r: radius * BNC_LUG_RATIO, class: 'rear-bnc__lug' })));
  return g;
}

function hexPoints(r) {
  const points = [];
  for (let i = 0; i < BNC_NUT_SIDES; i++) {
    const a = ((2 * Math.PI) / BNC_NUT_SIDES) * (i + 0.5);
    points.push(`${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`);
  }
  return points.join(' ');
}

/** D-Sub 15 (GPI), Buchse: 8 + 7 Kontakte. */
const DSUB_ROWS = [8, 7];
const DSUB_PIN_RADIUS = 1.4;
const DSUB_TAPER = 0.12;
/** Flanschecken, Schraubengrösse, Reihenabstand und Reihenbreite (Anteile). */
const DSUB_FLANGE_CORNER = 3;
const DSUB_SCREW_RATIO = 0.22;
const DSUB_ROW_OFFSET = 0.4;
const DSUB_ROW_SPAN = [0.78, 0.68];
export function dsub15({ shellWidth, shellHeight, flangeWidth, flangeHeight }) {
  const g = svg('g', { class: 'rear-dsub' });
  g.append(svg('rect', { x: -flangeWidth / 2, y: -flangeHeight / 2, width: flangeWidth, height: flangeHeight, rx: DSUB_FLANGE_CORNER, class: 'rear-dsub__flange' }));
  const sideOffset = (flangeWidth + shellWidth) / 4;
  [-1, 1].forEach((side) => g.append(placed(screw(flangeHeight * DSUB_SCREW_RATIO), side * sideOffset, 0)));
  const w = shellWidth / 2;
  const h = shellHeight / 2;
  const t = shellWidth * DSUB_TAPER;
  g.append(svg('path', { d: `M ${-w} ${-h} H ${w} L ${w - t} ${h} H ${-w + t} Z`, class: 'rear-dsub__shell' }));
  DSUB_ROWS.forEach((count, row) => {
    const y = row === 0 ? -h * DSUB_ROW_OFFSET : h * DSUB_ROW_OFFSET;
    const span = shellWidth * DSUB_ROW_SPAN[row];
    for (let i = 0; i < count; i++) {
      g.append(svg('circle', { cx: -span / 2 + (span / (count - 1)) * i, cy: y, r: DSUB_PIN_RADIUS, class: 'rear-xlr__socket' }));
    }
  });
  return g;
}

/** RJ-45-Buchse (NETWORK und Innenteil von etherCON). */
const RJ_OPENING = { width: 0.7, height: 0.55, tabWidth: 0.3, tabHeight: 0.18 };
const RJ_CONTACTS = 8;
const RJ_BODY_CORNER = 2;
/** Länge der Kontaktfedern relativ zur Öffnungshöhe. */
const RJ_CONTACT_LENGTH = 0.3;

/** etherCON-Gehäuse: Ecken, Rundung, Lage und Grösse der RJ-45-Buchse, Eckschrauben. */
const ETHERCON = { corner: 4, ringRatio: 0.42, socketOffsetY: 0.08, socketWidth: 1.15, socketHeight: 0.95, screwRatio: 0.6, screwInset: 6 };
export function rj45(width, height) {
  const g = svg('g', { class: 'rear-rj45' });
  g.append(svg('rect', { x: -width / 2, y: -height / 2, width, height, rx: RJ_BODY_CORNER, class: 'rear-rj45__body' }));
  const ow = width * RJ_OPENING.width;
  const oh = height * RJ_OPENING.height;
  const tw = width * RJ_OPENING.tabWidth;
  const th = height * RJ_OPENING.tabHeight;
  g.append(svg('path', {
    d: `M ${-ow / 2} ${-oh / 2} H ${ow / 2} V ${oh / 2} H ${tw / 2} V ${oh / 2 + th} H ${-tw / 2} V ${oh / 2} H ${-ow / 2} Z`,
    class: 'rear-rj45__opening'
  }));
  for (let i = 0; i < RJ_CONTACTS; i++) {
    const x = -ow / 2 + (ow / (RJ_CONTACTS + 1)) * (i + 1);
    g.append(svg('line', { x1: x, x2: x, y1: -oh / 2, y2: -oh / 2 + oh * RJ_CONTACT_LENGTH, class: 'rear-rj45__contact' }));
  }
  return g;
}

/** etherCON (Dante): silbernes Quadratgehäuse, runder Einsatz, PUSH-Lasche, RJ-45. */
export function etherCon(width, height) {
  const g = svg('g', { class: 'rear-ethercon' });
  g.append(svg('rect', { x: -width / 2, y: -height / 2, width, height, rx: ETHERCON.corner, class: 'rear-ethercon__housing' }));
  const r = width * ETHERCON.ringRatio;
  const cy = height * ETHERCON.socketOffsetY;
  g.append(svg('circle', { cx: 0, cy, r, class: 'rear-ethercon__insert' }));
  g.append(placed(rj45(r * ETHERCON.socketWidth, r * ETHERCON.socketHeight), 0, cy));
  const tab = svg('g', { class: 'rear-push', transform: `translate(0 ${-height / 2 + CONNECTOR.pushTab.height})` });
  tab.append(svg('rect', { x: -CONNECTOR.pushTab.width / 2, y: -CONNECTOR.pushTab.height / 2, width: CONNECTOR.pushTab.width, height: CONNECTOR.pushTab.height, rx: CONNECTOR.pushTab.height / 2 }));
  const text = svg('text', { 'font-size': CONNECTOR.pushTab.fontSize, 'text-anchor': 'middle', 'dominant-baseline': 'central' });
  text.textContent = 'PUSH';
  tab.append(text);
  g.append(tab);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => {
    g.append(placed(screw(CONNECTOR.screwRadius * ETHERCON.screwRatio), sx * (width / 2 - ETHERCON.screwInset), sy * (height / 2 - ETHERCON.screwInset)));
  });
  return g;
}

/** IEC-Kaltgerätebuchse (C14): Schraubenlage, Fase, Kontaktstifte (Anteile, Stiftbreite px). */
const AC = { screwOffset: 0.6, chamfer: 0.45, pinX: [-0.4, 0, 0.4], earthPinIndex: 1, pinWidth: 3, pinTop: 0.2, earthPinTop: 0.55, pinHeight: 0.6 };
/** Lüfter: Rahmenecken, Nabe relativ zum Radius, grössere Eckschrauben. */
const FAN = { frameCorner: 10, hubRatio: 0.32, screwRatio: 1.4 };
/** Wippschalter: Ecken, Wippe relativ zur Blende, heller Oberteil-Anteil. */
const ROCKER = { corner: 3, paddleWidth: 0.62, paddleHeight: 0.8, highlight: 0.45 };

/** IEC-Netzbuchse mit V-Lock-Flansch. */
export function acInlet({ flangeWidth, flangeHeight, socketWidth, socketHeight }) {
  const g = svg('g', { class: 'rear-ac' });
  const fw = flangeWidth / 2;
  const fh = flangeHeight / 2;
  g.append(svg('path', {
    d: `M ${-fw} 0 Q ${-fw} ${-fh} ${-fw + fh} ${-fh} H ${fw - fh} Q ${fw} ${-fh} ${fw} 0 Q ${fw} ${fh} ${fw - fh} ${fh} H ${-fw + fh} Q ${-fw} ${fh} ${-fw} 0 Z`,
    class: 'rear-ac__flange'
  }));
  [-1, 1].forEach((side) => g.append(placed(screw(), side * (fw - fh * AC.screwOffset), 0)));
  const sw = socketWidth / 2;
  const sh = socketHeight / 2;
  const chamfer = sh * AC.chamfer;
  g.append(svg('path', {
    d: `M ${-sw} ${-sh} H ${sw} V ${sh - chamfer} L ${sw - chamfer} ${sh} H ${-sw + chamfer} L ${-sw} ${sh - chamfer} Z`,
    class: 'rear-ac__socket'
  }));
  AC.pinX.forEach((fx, i) => {
    const earth = i === AC.earthPinIndex;
    g.append(svg('rect', { x: fx * socketWidth - AC.pinWidth / 2, y: earth ? -sh * AC.earthPinTop : -sh * AC.pinTop, width: AC.pinWidth, height: sh * AC.pinHeight, class: 'rear-ac__pin' }));
  });
  return g;
}

/** Lüfter mit Schutzgitter (konzentrische Ringe + Kreuzstreben). */
export function fan({ width, height, radius, rings, screwInset }) {
  const g = svg('g', { class: 'rear-fan' });
  g.append(svg('rect', { x: -width / 2, y: -height / 2, width, height, rx: FAN.frameCorner, class: 'rear-fan__frame' }));
  g.append(svg('circle', { r: radius, class: 'rear-fan__blade-area' }));
  g.append(svg('circle', { r: radius * FAN.hubRatio, class: 'rear-fan__hub' }));
  for (let i = 1; i <= rings; i++) g.append(svg('circle', { r: (radius / rings) * i, class: 'rear-fan__ring' }));
  const d = width / 2 - screwInset;
  g.append(svg('path', { d: `M ${-d} ${-d} L ${d} ${d} M ${d} ${-d} L ${-d} ${d}`, class: 'rear-fan__strut' }));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => g.append(placed(screw(CONNECTOR.screwRadius * FAN.screwRatio), sx * d, sy * (height / 2 - screwInset))));
  return g;
}

/** Wippschalter. */
export function rocker(width, height) {
  const g = svg('g', { class: 'rear-rocker' });
  g.append(svg('rect', { x: -width / 2, y: -height / 2, width, height, rx: ROCKER.corner, class: 'rear-rocker__bezel' }));
  const iw = width * ROCKER.paddleWidth;
  const ih = height * ROCKER.paddleHeight;
  g.append(svg('rect', { x: -iw / 2, y: -ih / 2, width: iw, height: ih, rx: ROCKER.corner, class: 'rear-rocker__paddle' }));
  g.append(svg('rect', { x: -iw / 2, y: -ih / 2, width: iw, height: ih * ROCKER.highlight, rx: ROCKER.corner, class: 'rear-rocker__paddle-top' }));
  return g;
}

export { placed };
