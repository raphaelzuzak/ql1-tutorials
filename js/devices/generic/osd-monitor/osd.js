/**
 * osd-monitor/osd.js – Bildinhalt des Monitors als HTML: Testbild (Desktop
 * oder Kalibrierbild mit Grau- und Farbfeldern), darauf das OSD-Menü bzw.
 * die Eingangsliste. Reine Funktion für Live-Zustand und Tutorial-Fenster.
 * Menübaum, Startwerte und Darstellung: config.js (MENU, DEFAULTS, OSD, PICTURE).
 */
import { MENU, DEFAULTS, OSD, PICTURE } from './config.js';

/**
 * @typedef {Object} ScreenParams
 * @property {boolean} [off]          Monitor aus
 * @property {'desktop'|'calib'} [pattern]
 * @property {null|'menu'|'input'} [osd]
 * @property {string} [cat]           aktive Kategorie (MENU[].key)
 * @property {string} [item]          markierter Menüpunkt (items[].key)
 * @property {boolean} [editing]      Wert wird gerade eingestellt
 * @property {string} [inputCursor]   markierter Eingang in der Eingangsliste
 * @property {string} [banner]        Einblendung oben links
 * Dazu alle Werte aus DEFAULTS (input, mode, brightness …).
 */

const escape = (text) => String(text).replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
const percent = (fraction) => `${fraction * 100}%`;
const box = ({ left, top, width, height }) => `left:${percent(left)};top:${percent(top)};width:${percent(width)};height:${percent(height)}`;

/** Grau-Stufen 0–100 % und Schwarz-/Weißfelder für Helligkeit/Kontrast. */
const GREY_STEPS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const BLACK_PATCHES = [1, 2, 3, 4, 5];
const WHITE_PATCHES = [95, 96, 97, 98, 99];
const grey = (value) => `hsl(0 0% ${value}%)`;

function pattern(values) {
  const filterValue = (value) => 1 + ((value - PICTURE.neutral) / PICTURE.neutral) * PICTURE.filterStrength;
  const brightness = filterValue(values.brightness);
  const contrast = filterValue(values.contrast);
  const [tintColor, tintOpacity] = PICTURE.tint[values.colorTemp] ?? PICTURE.tint.Benutzer;
  const [scaleX, scaleY] = PICTURE.scalingSize[values.scaling] ?? PICTURE.scalingSize.Vollbild;
  const overscan = values.overscan === 'Ein' ? PICTURE.overscanScale : 1;
  const transform = `scale(${scaleX * overscan}, ${scaleY * overscan})`;
  const filter = `brightness(${brightness}) contrast(${contrast})`;
  let inner;
  if (values.pattern === 'calib') {
    inner = `
      <div class="mon-calib__steps">${GREY_STEPS.map((value) => `<i style="background:${grey(value)}"><b>${value}</b></i>`).join('')}</div>
      <div class="mon-calib__patches mon-calib__patches--black">${BLACK_PATCHES.map((value) => `<i style="background:${grey(value)}"><b>${value}%</b></i>`).join('')}</div>
      <div class="mon-calib__patches mon-calib__patches--white">${WHITE_PATCHES.map((value) => `<i style="background:${grey(value)}"><b>${value}%</b></i>`).join('')}</div>
      <div class="mon-calib__bars"><i></i><i></i><i></i><i></i><i></i><i></i></div>`;
  } else {
    inner = `
      <div class="mon-desktop__bar"></div>
      <div class="mon-desktop__window"><div class="mon-desktop__title">Präsentation.pdf</div><div class="mon-desktop__photo"></div></div>
      <div class="mon-desktop__window mon-desktop__window--small"><div class="mon-desktop__title">Video</div><div class="mon-desktop__bars"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`;
  }
  return `<div class="mon-picture mon-picture--${values.pattern}" style="transform:${transform};filter:${filter}">${inner}
      <div class="mon-tint" style="background:${tintColor};opacity:${tintOpacity}"></div></div>`;
}

function valueText(item, values) {
  return item.type === 'range' ? String(values[item.key]) : escape(values[item.key]);
}

function menu(values) {
  const cat = MENU.find((entry) => entry.key === values.cat) ?? MENU[0];
  const categories = MENU.map((entry) => `<div class="mon-osd__cat ${entry.key === cat.key ? 'is-active' : ''}">${entry.label}</div>`).join('');
  const rows = cat.items.map((item) => {
    const selected = item.key === values.item;
    const editing = selected && values.editing;
    let value = valueText(item, values);
    if (item.type === 'range') {
      const fraction = (values[item.key] - item.min) / (item.max - item.min);
      value = `<span class="mon-osd__bar"><i style="width:${percent(fraction)}"></i></span><span class="mon-osd__num">${value}</span>`;
    }
    let list = '';
    if (editing && item.type === 'list') {
      list = `<div class="mon-osd__list">${item.values.map((entry) => `<div class="${entry === values[item.key] ? 'is-active' : ''}">${entry === values[item.key] ? '● ' : '○ '}${escape(entry)}</div>`).join('')}</div>`;
    }
    return `<div class="mon-osd__row ${selected ? 'is-selected' : ''} ${editing ? 'is-editing' : ''}"><span>${item.label}</span><span class="mon-osd__value">${editing ? '◂ ' : ''}${value}${editing ? ' ▸' : ''}</span></div>${list}`;
  }).join('');
  return `<div class="mon-osd" style="${box(OSD.menu)};font-size:${OSD.fontSize}px">
      <div class="mon-osd__title" style="font-size:${OSD.titleFontSize}px">${escape(values.input)} · ${escape(values.resolution)}</div>
      <div class="mon-osd__body"><div class="mon-osd__cats">${categories}</div><div class="mon-osd__items">${rows}</div></div>
      <div class="mon-osd__hint">▲▼ Auswahl · OK Ändern/Bestätigen · ↩ Zurück · MENU Schließen</div>
    </div>`;
}

function inputList(values) {
  const inputs = MENU[0].items[0].values;
  const cursor = values.inputCursor ?? values.input;
  return `<div class="mon-osd mon-osd--input" style="${box(OSD.inputList)};font-size:${OSD.fontSize}px">
      <div class="mon-osd__title" style="font-size:${OSD.titleFontSize}px">Eingang</div>
      ${inputs.map((entry) => `<div class="mon-osd__row ${entry === cursor ? 'is-selected' : ''}"><span>${entry === values.input ? '● ' : '○ '}${entry}</span></div>`).join('')}
    </div>`;
}

/** @param {ScreenParams} params */
export function renderMonitor(params) {
  const values = { ...DEFAULTS, pattern: 'desktop', osd: null, ...params };
  if (values.off) return '<div class="mon-screen-content is-off"></div>';
  const overlays = [
    values.osd === 'menu' ? menu(values) : '',
    values.osd === 'input' ? inputList(values) : '',
    values.banner ? `<div class="mon-banner" style="font-size:${OSD.bannerFontSize}px">${escape(values.banner)}</div>` : ''
  ].join('');
  return `<div class="mon-screen-content">${pattern(values)}${overlays}</div>`;
}
