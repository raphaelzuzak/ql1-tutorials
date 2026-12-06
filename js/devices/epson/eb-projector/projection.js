/**
 * eb-projector/projection.js – Bild auf der Leinwand als HTML.
 *
 * Eine reine Funktion für Live-Zustand und Tutorial-Fenster: Modus (aus,
 * Aufwärmen, Quellensuche, Bild …), Trapezverzerrung (kv/kh), Unschärfe
 * (Fokus), Bildgröße (Zoom), Meldungen und das Keystone-Menü.
 * Darstellungswerte: PROJECTION in config.js.
 */
import { PROJECTION } from './config.js';

/**
 * @typedef {Object} ProjectionParams
 * @property {'off'|'warmup'|'cooldown'|'nosignal'|'search'|'image'|'black'} mode
 * @property {number} [kv]     vertikale Trapezverzerrung −1..1 (0 = korrigiert)
 * @property {number} [kh]     horizontale Trapezverzerrung −1..1
 * @property {number} [blur]   Unschärfe 0..1 (0 = scharf)
 * @property {number} [scale]  Zoom 0..1 (1 = füllt die Leinwand)
 * @property {string} [source] aktive Quelle (Beschriftung im Testbild)
 * @property {string} [aspect] Seitenverhältnis
 * @property {string} [message] Meldung oben links (z. B. „Quellensuche …“)
 * @property {'keystone'|'aspect'|null} [menu]  eingeblendetes Menü
 * @property {string} [menuItem] markierter Menüpunkt
 * @property {boolean} [freeze]
 */

const escape = (text) => String(text).replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));

function testImage({ kv = 0, kh = 0, blur = 0, scale = 1, source = PROJECTION.sources[0], aspect = PROJECTION.aspects[0] }) {
  const size = PROJECTION.minScale + (1 - PROJECTION.minScale) * scale;
  const widthFactor = PROJECTION.aspectWidth[aspect] ?? 1;
  const transform = `rotateX(${-kv * PROJECTION.maxRotateXDeg}deg) rotateY(${kh * PROJECTION.maxRotateYDeg}deg) scale(${size * widthFactor}, ${size})`;
  return `<div class="eb-image" style="transform:${transform};filter:blur(${blur * PROJECTION.maxBlurPx}px)">
      <div class="eb-image__grid"></div>
      <div class="eb-image__circle"></div>
      <div class="eb-image__bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="eb-image__label" style="font-size:${PROJECTION.messageFontSize}px">${escape(source)} · Testbild</div>
    </div>`;
}

function menu({ menu: kind, menuItem, kv = 0, kh = 0, aspect }) {
  if (kind === 'keystone') {
    const row = (key, label, value) => `<div class="eb-menu__row ${menuItem === key ? 'is-selected' : ''}"><span>${label}</span><span class="eb-menu__bar"><i style="left:${((value + 1) / 2) * 100}%"></i></span></div>`;
    return `<div class="eb-menu" style="font-size:${PROJECTION.menuFontSize}px">
        <div class="eb-menu__title">Einstellungen ▸ Keystone ▸ H/V-Keystone</div>
        ${row('v', 'V-Keystone', kv)}${row('h', 'H-Keystone', kh)}
        <div class="eb-menu__hint">[▲▼] Auswahl · [◀▶] Einstellen · [Esc] Zurück</div>
      </div>`;
  }
  if (kind === 'aspect') {
    const items = PROJECTION.aspects.map((item) => `<div class="eb-menu__row ${item === aspect ? 'is-selected' : ''}"><span>${item === aspect ? '● ' : '○ '}${item}</span></div>`).join('');
    return `<div class="eb-menu eb-menu--small" style="font-size:${PROJECTION.menuFontSize}px"><div class="eb-menu__title">Seitenverhältnis</div>${items}</div>`;
  }
  return '';
}

/** @param {ProjectionParams} params */
export function renderProjection(params) {
  const { mode = 'off', message, freeze } = params;
  let inner = '';
  if (mode === 'image') inner = testImage(params);
  else if (mode === 'nosignal') inner = `<div class="eb-blue" style="font-size:${PROJECTION.messageFontSize}px">Kein Signal</div>`;
  else if (mode === 'search') inner = `<div class="eb-blue" style="font-size:${PROJECTION.messageFontSize}px">Quellensuche …</div>`;
  else if (mode === 'warmup') inner = `<div class="eb-warmup" style="font-size:${PROJECTION.messageFontSize}px">Projektor wärmt auf …</div>`;
  else if (mode === 'cooldown') inner = `<div class="eb-warmup" style="font-size:${PROJECTION.messageFontSize}px">Abkühlen …</div>`;
  const overlays = [
    message ? `<div class="eb-message" style="font-size:${PROJECTION.menuFontSize}px">${escape(message)}</div>` : '',
    freeze && mode === 'image' ? `<div class="eb-badge" style="font-size:${PROJECTION.menuFontSize}px">❄ Freeze</div>` : '',
    mode === 'image' || mode === 'nosignal' ? menu(params) : ''
  ].join('');
  return `<div class="eb-proj eb-proj--${mode}" style="perspective:${PROJECTION.perspectivePx}px">${inner}${overlays}</div>`;
}
