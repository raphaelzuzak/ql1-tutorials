/**
 * yamaha/dm-common/components.js – Gemeinsame UI-Bausteine für Yamaha DM7 & DM3.
 *
 *  - ensureYamahaDmStylesheet()  lädt css/yamaha-dm.css einmalig
 *  - applyCssVars()              überträgt zentrale config.js-Maße als CSS-Variablen
 *  - dmButton()                  Hardware-Taste mit optionaler LED
 *  - dmEncoder()                 Drehregler (Selected Channel / Touch & Turn)
 *  - dmFaderStrip()              Motorfader-Kanalzug (SEL, CUE, ON, Scribble, Meter, Fader)
 *  - createDmScreens()           Touchscreen-Fenster-Ebene (Tutorial-Engine & Bedienung)
 *  - buildEqCurveSvg()           Schematische 4-Band-EQ + HPF Frequenzkurve als SVG
 */
import { DM_STYLESHEET, DM_TIMING, DM_FADER_MARKS } from './config.js';
import { createScreenWindows } from '../../av/screenWindows.js';
import { el } from '../../../dom.js';

export { el };

export function ensureYamahaDmStylesheet() {
  if (document.querySelector(`link[href="${DM_STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = DM_STYLESHEET;
  document.head.append(link);
}

/**
 * Setzt Maße als CSS-Variablen (Zahlen erhalten „px“).
 * @param {HTMLElement} node
 * @param {Record<string, number|string>} vars
 */
export function applyCssVars(node, vars) {
  Object.entries(vars).forEach(([name, value]) => {
    node.style.setProperty(`--${name}`, typeof value === 'number' ? `${value}px` : String(value));
  });
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Hardware-Taste mit Klick-Feedback und optionaler Status-LED.
 */
export function dmButton({
  label = '',
  sub = '',
  control,
  className = '',
  active = false,
  led = '',
  ariaLabel,
  onPress
}) {
  const btn = el('button', `dm-btn ${className}${active ? ' is-active' : ''}`.trim());
  btn.type = 'button';
  if (control) btn.dataset.control = control;
  btn.setAttribute('aria-label', ariaLabel ?? (label || control));

  if (led) {
    const dot = el('span', `dm-led dm-led-${led}`);
    btn.append(dot);
  }
  const main = el('span', 'dm-btn-label', label);
  btn.append(main);
  if (sub) btn.append(el('span', 'dm-btn-sub', sub));

  let timer = null;
  btn.addEventListener('click', (event) => {
    btn.classList.add('is-flash');
    clearTimeout(timer);
    timer = setTimeout(() => btn.classList.remove('is-flash'), DM_TIMING.clickFlashMs);
    onPress?.(event);
  });
  return btn;
}

/**
 * Drehregler (Rotary Encoder) mit LED-Kranz und Wertanzeige.
 */
export function dmEncoder({
  label,
  value = '',
  control,
  className = '',
  ringColor = '#00b4ff',
  large = false,
  ariaLabel,
  onTurn
}) {
  const wrap = el('button', `dm-encoder${large ? ' dm-encoder-lg' : ''} ${className}`.trim());
  wrap.type = 'button';
  if (control) wrap.dataset.control = control;
  wrap.setAttribute('aria-label', ariaLabel ?? label);
  wrap.style.setProperty('--ring-color', ringColor);

  const cap = el('span', 'dm-encoder-cap');
  cap.append(el('span', 'dm-encoder-pointer'));
  wrap.append(cap);
  wrap.append(el('span', 'dm-encoder-label', label));
  if (value !== '') wrap.append(el('span', 'dm-encoder-val', value));

  wrap.addEventListener('click', (event) => onTurn?.(event));
  return wrap;
}

/**
 * Schematischer Motorfader-Kanalzug im Yamaha-DM-Stil.
 */
export function dmFaderStrip({
  prefix,
  chId,
  chNumber,
  name,
  color = '#00b4ff',
  faderPct = 68,
  meterPct = 42,
  on = true,
  cue = false,
  sel = false,
  isMaster = false,
  onAction
}) {
  const strip = el('div', `dm-strip${isMaster ? ' dm-strip-master' : ''}${sel ? ' is-selected' : ''}`);
  strip.dataset.ch = String(chId);
  strip.style.setProperty('--ch-color', color);

  const selBtn = dmButton({
    label: 'SEL',
    control: `${prefix}-sel-${chId}`,
    className: 'dm-strip-btn dm-btn-sel',
    active: sel,
    ariaLabel: `Kanal ${name} auswählen (SEL)`,
    onPress: () => onAction?.('sel', chId)
  });

  const cueBtn = dmButton({
    label: 'CUE',
    control: `${prefix}-cue-${chId}`,
    className: 'dm-strip-btn dm-btn-cue',
    active: cue,
    ariaLabel: `Kanal ${name} vorhören (CUE)`,
    onPress: () => onAction?.('cue', chId)
  });

  const onBtn = dmButton({
    label: 'ON',
    control: `${prefix}-on-${chId}`,
    className: 'dm-strip-btn dm-btn-on',
    active: on,
    ariaLabel: `Kanal ${name} ein-/ausschalten (ON)`,
    onPress: () => onAction?.('on', chId)
  });

  const scribble = el('div', 'dm-scribble');
  scribble.dataset.control = `${prefix}-scribble-${chId}`;
  scribble.innerHTML = `
    <span class="dm-scribble-num">${escapeHtml(chNumber)}</span>
    <span class="dm-scribble-name">${escapeHtml(name)}</span>
  `;
  scribble.addEventListener('click', () => onAction?.('sel', chId));

  const faderArea = el('div', 'dm-fader-area');
  const scale = el('div', 'dm-fader-scale');
  DM_FADER_MARKS.forEach((mark) => scale.append(el('span', 'dm-fader-mark', mark)));

  const track = el('div', 'dm-fader-track');
  track.dataset.control = `${prefix}-fader-${chId}`;
  track.setAttribute('role', 'slider');
  track.setAttribute('aria-label', `Fader ${name}`);
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', '100');
  track.setAttribute('aria-valuenow', String(Math.round(faderPct)));

  const slot = el('div', 'dm-fader-slot');
  const cap = el('div', `dm-fader-cap${isMaster ? ' dm-fader-cap-master' : ''}`);
  cap.style.bottom = `${Math.max(4, Math.min(92, faderPct))}%`;
  track.append(slot, cap);
  track.addEventListener('click', (event) => {
    const rect = track.getBoundingClientRect();
    const rel = 1 - (event.clientY - rect.top) / rect.height;
    const pct = Math.max(4, Math.min(94, Math.round(rel * 100)));
    onAction?.('fader', chId, pct);
  });

  const meter = el('div', 'dm-meter');
  const meterFill = el('div', 'dm-meter-fill');
  meterFill.style.height = `${on ? meterPct : 4}%`;
  meter.append(meterFill);

  faderArea.append(scale, track, meter);
  strip.append(selBtn, scribble, onBtn, cueBtn, faderArea);
  return strip;
}

/**
 * Erzeugt eine schematische SVG-Frequenzkurve für 4-Band-EQ + HPF.
 */
export function buildEqCurveSvg({ hpfOn = false, hpfFreq = 80, eqOn = true, bands = [] }) {
  const width = 420;
  const height = 112;
  const midY = 56;
  const freqToX = (f) => {
    const clamped = Math.max(20, Math.min(20000, f));
    return ((Math.log10(clamped) - Math.log10(20)) / (Math.log10(20000) - Math.log10(20))) * width;
  };
  const gainToY = (db) => midY - (db / 18) * 42;

  const points = [];
  for (let i = 0; i <= 60; i++) {
    const x = (i / 60) * width;
    const freq = 20 * Math.pow(1000, i / 60);
    let db = 0;
    if (hpfOn && freq < hpfFreq * 1.4) {
      const ratio = freq / Math.max(20, hpfFreq);
      db -= Math.min(24, Math.max(0, -16 * Math.log2(Math.max(0.08, ratio))));
    }
    if (eqOn) {
      for (const b of bands) {
        const dist = Math.log2(freq / Math.max(20, b.freq));
        const widthFactor = Math.max(0.35, 1.4 / Math.max(0.4, b.q ?? 1));
        db += (b.gain ?? 0) * Math.exp(-(dist * dist) / (2 * widthFactor * widthFactor));
      }
    }
    const y = Math.max(6, Math.min(height - 6, gainToY(db)));
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const gridFreqs = [50, 100, 200, 500, 1000, 2000, 5000, 10000];
  const gridLines = gridFreqs
    .map((f) => `<line x1="${freqToX(f).toFixed(1)}" y1="0" x2="${freqToX(f).toFixed(1)}" y2="${height}" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>`)
    .join('');

  const bandDots = bands
    .map((b, idx) => {
      const cx = freqToX(b.freq).toFixed(1);
      const cy = Math.max(10, Math.min(height - 10, gainToY(eqOn ? b.gain : 0))).toFixed(1);
      const colors = ['#f59e0b', '#22c55e', '#00b4ff', '#a855f7'];
      return `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${colors[idx % colors.length]}" stroke="#0f172a" stroke-width="1.5"/>`;
    })
    .join('');

  const hpfMarker = hpfOn
    ? `<line x1="${freqToX(hpfFreq).toFixed(1)}" y1="0" x2="${freqToX(hpfFreq).toFixed(1)}" y2="${height}" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 3"/>`
    : '';

  return `
    <svg class="dm-eq-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      ${gridLines}
      <line x1="0" y1="${midY}" x2="${width}" y2="${midY}" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      ${hpfMarker}
      <polyline fill="none" stroke="${eqOn ? '#00b4ff' : '#64748b'}" stroke-width="2.4" points="${points.join(' ')}"/>
      ${bandDots}
    </svg>
  `;
}

/**
 * Fenster-Ebene für Touchscreen-Overlays (gleiche Schnittstelle wie software/shared).
 */
export function createDmScreens({ layer, screens, onScenario, onStep, onEnd }) {
  const base = createScreenWindows(layer, screens);
  let activeScenario = null;

  const engine = {
    show(id, params = {}) {
      if (params.scenario && params.scenario !== activeScenario) {
        activeScenario = params.scenario;
        onScenario?.(params.scenario, params);
      }
      onStep?.(params, id);
      base.show(id, params);
    },
    hide() {
      activeScenario = null;
      base.hide();
      onEnd?.();
    }
  };

  const user = {
    show(id, params = {}) {
      base.show(id, params);
    },
    hide() {
      base.hide();
    }
  };

  return { engine, user };
}
