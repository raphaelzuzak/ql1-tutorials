/**
 * l-acoustics/la4x/panel.js – schematische Frontplatte des LA4X (HTML/CSS).
 *
 * Eigene Nachbildung ohne kopierte Logos/Grafiken. Alle Maße kommen aus
 * config.js und werden als CSS-Variablen bzw. Inline-Positionen gesetzt.
 * Bedienung:
 *   POWER          Klick = 1 s drücken (ein/aus)
 *   Encoder        Klick = drücken (Menü), Ziehen/Mausrad/Pfeiltasten = drehen
 *   ◀ ▶            Dreh-Hilfen der Simulation (ANNAHME)
 *   ESC / OK       Klick = kurz drücken, gedrückt halten = Eingangsinfo
 *   OUT1–OUT4      kurz = stumm/laut, halten (≥ holdMs) = Gain bzw. Parameter
 */
import { el } from '../../../dom.js';
import {
  DESIGN, CHASSIS, LEFT, METERS, LCD, ENCODER, MENU_KEYS, OUT_KEYS, GRILLE, TIMING,
  MAIN_MENU, PRESET_PARAMS, FACTORY_PRESETS, INITIAL, DEMO_LEVELS, MODEL, cssVariables
} from './config.js';
import { presetByMemory } from './state.js';

const STYLESHEET = 'css/l-acoustics.css';

function ensureStylesheet() {
  if (document.querySelector(`link[href="${STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = STYLESHEET;
  document.head.append(link);
}

const pad2 = (n) => String(n).padStart(3, '0');
const cols = (items, width = 6) => items.map((item) => String(item).padEnd(width)).join('').slice(0, LCD.columns);

/** Zwei LCD-Zeilen für den aktuellen Zustand. */
export function lcdLines(state) {
  const preset = presetByMemory(state.presetMemory);
  const outs = state.outputs;
  switch (state.screen) {
    case 'off': return ['', ''];
    case 'boot': return ['Initializing', ' Controller'];
    case 'main': {
      const head = `${pad2(preset.memory)}:${preset.name}`;
      const ip = String(INITIAL.ipLast);
      return [head + ' '.repeat(Math.max(1, LCD.columns - head.length - ip.length)) + ip,
        cols(outs.map((out) => `${out.type}_${out.input}`))];
    }
    case 'mute-info': return ['MUTE OUT', cols(outs.map((out) => (out.muted ? 'ON' : 'OFF')))];
    case 'gain-quick': {
      const line = outs.map((out, i) => (state.quickGainOuts.includes(i + 1) ? out.gain.toFixed(1) : '')).map((v) => v.padStart(5)).join(' ');
      const sel = outs[state.heldOut - 1]?.input ?? '';
      return [`GAIN OUT(dB)${' '.repeat(7)}${sel}`.slice(0, LCD.columns), line];
    }
    case 'input-info': return ['[ ANALOG  ][ ANALOG  ]', cols(outs.map(() => ''))]; // ANNAHME: Eingangsmodus ANALOG für beide Paare, keine Gruppen
    case 'menu': {
      const top = MAIN_MENU[state.menuIndex];
      const next = MAIN_MENU[state.menuIndex + 1];
      // ASCII-Marken statt der Handbuch-Pfeile ‾/‽/‿, die in der Monospace-Schrift mit dem Text kollidieren.
      const marker = state.menuIndex === 0 ? '^' : state.menuIndex >= MAIN_MENU.length - 2 ? 'v' : ':';
      const row = (item, first) => (item ? `${first ? marker : ' '} ${item.label}`.padEnd(LCD.columns - 2) + (item.submenu ? '►' : ' ') : '');
      return [row(top, true), row(next, false)];
    }
    case 'load-user': return ['NO PRESETS', 'AVAILABLE!']; // ANNAHME: keine User-Presets gespeichert
    case 'load-factory': {
      const item = FACTORY_PRESETS[state.listIndex];
      return [`LOAD PRESET ${item.family}`, `${pad2(item.memory)}:${item.name}`];
    }
    case 'confirm': case 'confirm-reset': return ['LOAD PRESET', 'ARE YOU SURE?'];
    case 'preset-params': {
      const param = PRESET_PARAMS[state.paramIndex];
      const marker = state.paramIndex === 0 ? '^' : state.paramIndex >= PRESET_PARAMS.length - 2 ? 'v' : ':';
      let values;
      if (param.id === 'gain') values = cols(outs.map((out) => out.gain.toFixed(1)));
      else if (param.id === 'delay') values = cols(outs.map(() => '0.00'));
      else if (param.id === 'polarity') values = cols(outs.map(() => '+'));
      else if (param.id === 'input-selection') values = cols(outs.map((out) => out.input));
      else values = '';
      return [`${marker} ${param.label}`.padEnd(LCD.columns - 2) + (param.id === 'reset' ? ' ' : '►'), values];
    }
    default: return ['', ''];
  }
}

function place(node, box) {
  node.style.left = `${box.x}px`;
  node.style.top = `${box.y}px`;
  if (box.width != null) node.style.width = `${box.width}px`;
  if (box.height != null) node.style.height = `${box.height}px`;
}

function control(tag, className, id, label) {
  const node = el(tag, className);
  if (tag === 'button') node.type = 'button';
  node.dataset.control = id;
  if (label) node.setAttribute('aria-label', label);
  return node;
}

export function buildLa4xPanel(content, store) {
  ensureStylesheet();
  content.classList.add('la-root');
  Object.entries(cssVariables()).forEach(([name, value]) => content.style.setProperty(`--${name}`, `${value}px`));
  content.style.setProperty('--la-design-w', `${DESIGN.width}px`);

  const chassis = el('div', 'la-chassis');
  content.append(chassis);
  chassis.append(el('div', 'la-ear la-ear--left'), el('div', 'la-ear la-ear--right'));
  [0, 1].forEach((side) => {
    [0, 1].forEach((row) => {
      const screw = el('span', 'la-screw');
      screw.style.left = `${side ? CHASSIS.width - CHASSIS.earWidth / 2 : CHASSIS.earWidth / 2}px`;
      screw.style.top = `${row ? CHASSIS.height - 30 : 14}px`;
      chassis.append(screw);
    });
  });

  const local = (box) => ({ ...box, x: box.x - CHASSIS.x, y: box.y - CHASSIS.y });

  // STATUS-LED
  const status = control('div', 'la-status', 'la4x-status-led', 'STATUS-LED');
  place(status, local(LEFT.statusLed));
  status.append(el('span', 'la-led'), el('span', 'la-small-label', 'STATUS'));
  chassis.append(status);

  // Schriftzug (eigener Text, kein Logo)
  const logo = control('div', 'la-logo', 'la4x-logo', 'L-Acoustics LA4X');
  place(logo, local(LEFT.logo));
  logo.style.fontSize = `${LEFT.logo.fontPx}px`;
  logo.textContent = MODEL.name;
  chassis.append(logo);

  // POWER
  const power = control('button', 'la-key la-power', 'la4x-power', 'POWER-Taste');
  place(power, local(LEFT.power));
  const powerLed = el('span', 'la-power__led');
  powerLed.style.width = `${LEFT.power.ledWidth}px`;
  powerLed.style.height = `${LEFT.power.ledHeight}px`;
  power.append(powerLed);
  const powerLabel = el('span', 'la-key-label', 'POWER');
  power.append(powerLabel);
  chassis.append(power);

  // LED-Meter
  const meters = [];
  for (let c = 0; c < MODEL.outputs; c += 1) {
    const column = [];
    METERS.segments.forEach((segment, s) => {
      const led = el('span', `la-meter la-meter--${s === 0 ? 'limit' : segment === 'LOAD' ? 'load' : 'level'}`);
      led.dataset.control = `la4x-meter-${c + 1}`;
      led.style.left = `${METERS.x - CHASSIS.x + c * METERS.columnPitch}px`;
      led.style.top = `${METERS.y - CHASSIS.y + s * (METERS.ledHeight + METERS.ledGap)}px`;
      led.style.width = `${METERS.ledWidth}px`;
      led.style.height = `${METERS.ledHeight}px`;
      chassis.append(led);
      column.push(led);
    });
    meters.push(column);
  }
  METERS.segments.forEach((segment, s) => {
    const label = el('span', 'la-meter-label', segment);
    label.style.left = `${METERS.labelX - CHASSIS.x}px`;
    label.style.top = `${METERS.y - CHASSIS.y + s * (METERS.ledHeight + METERS.ledGap) - 2}px`;
    label.style.fontSize = `${METERS.labelFontPx}px`;
    label.style.width = `${METERS.x - METERS.labelX - 6}px`;
    chassis.append(label);
  });
  const lnet = control('div', 'la-lnet', 'la4x-lnet-led', 'L-NET-LED');
  lnet.style.left = `${METERS.x - CHASSIS.x + METERS.lnet.column * METERS.columnPitch - METERS.lnet.width / 2}px`;
  lnet.style.top = `${METERS.y - CHASSIS.y + 4 * (METERS.ledHeight + METERS.ledGap)}px`;
  lnet.style.width = `${METERS.lnet.width}px`;
  lnet.style.height = `${METERS.lnet.height}px`;
  lnet.append(el('span', 'la-led'), el('span', 'la-small-label', 'L-NET'));
  chassis.append(lnet);

  // LCD
  const lcd = control('div', 'la-lcd', 'la4x-display', 'LCD-Display');
  place(lcd, local(LCD));
  lcd.style.fontSize = `${LCD.fontPx}px`;
  const lcdRow1 = el('div', 'la-lcd__row');
  const lcdRow2 = el('div', 'la-lcd__row');
  lcd.append(lcdRow1, lcdRow2);
  chassis.append(lcd);

  // Encoder
  const encoder = control('button', 'la-encoder', 'la4x-encoder', 'Encoder (drehen und drücken)');
  place(encoder, { x: ENCODER.cx - CHASSIS.x - ENCODER.radius, y: ENCODER.cy - CHASSIS.y - ENCODER.radius, width: ENCODER.radius * 2, height: ENCODER.radius * 2 });
  const knob = el('span', 'la-encoder__knob');
  knob.style.width = `${ENCODER.knobRadius * 2}px`;
  knob.style.height = `${ENCODER.knobRadius * 2}px`;
  encoder.append(knob);
  chassis.append(encoder);
  const menuLabel = el('span', 'la-menu-label', 'MENU');
  menuLabel.style.left = `${ENCODER.menuLabel.x - CHASSIS.x}px`;
  menuLabel.style.top = `${ENCODER.menuLabel.y - CHASSIS.y}px`;
  menuLabel.style.fontSize = `${ENCODER.menuLabel.fontPx}px`;
  chassis.append(menuLabel);

  // ESC / OK
  const esc = control('button', 'la-key la-rocker la-rocker--left', 'la4x-esc', 'ESC-Taste');
  const ok = control('button', 'la-key la-rocker la-rocker--right', 'la4x-ok', 'OK-Taste');
  const half = (MENU_KEYS.width - MENU_KEYS.gap) / 2;
  place(esc, { ...local(MENU_KEYS), width: half });
  place(ok, { x: MENU_KEYS.x - CHASSIS.x + half + MENU_KEYS.gap, y: MENU_KEYS.y - CHASSIS.y, width: half, height: MENU_KEYS.height });
  chassis.append(esc, ok);
  [['ESC', MENU_KEYS.x + half / 2], ['OK', MENU_KEYS.x + half + MENU_KEYS.gap + half / 2]].forEach(([text, cx]) => {
    const label = el('span', 'la-key-label', text);
    label.style.left = `${cx - CHASSIS.x}px`;
    label.style.top = `${MENU_KEYS.y - CHASSIS.y + MENU_KEYS.height + 4}px`;
    chassis.append(label);
  });

  // OUT-Tasten
  const outKeys = [];
  for (let i = 0; i < MODEL.outputs; i += 1) {
    const x = OUT_KEYS.x + i * OUT_KEYS.pitch;
    const key = control('button', 'la-key la-out', `la4x-out-${i + 1}`, `OUT${i + 1}-Taste`);
    place(key, { x: x - CHASSIS.x, y: OUT_KEYS.y - CHASSIS.y, width: OUT_KEYS.width, height: OUT_KEYS.height });
    const led = el('span', 'la-out__led');
    led.style.width = `${OUT_KEYS.ledWidth}px`;
    led.style.height = `${OUT_KEYS.ledHeight}px`;
    key.append(led);
    const label = el('span', 'la-out__label', `OUT ${i + 1}`);
    label.style.fontSize = `${OUT_KEYS.labelFontPx}px`;
    key.append(label);
    chassis.append(key);
    outKeys.push({ key, led });
  }

  // Lüftungsgitter
  const grille = control('div', 'la-grille', 'la4x-grille', 'Lüftungsgitter');
  place(grille, local(GRILLE));
  chassis.append(grille);

  // Dreh-Hilfen (Simulation)
  const tb = ENCODER.turnButtons;
  const turnLeft = control('button', 'la-turn', 'la4x-enc-left', 'Encoder nach links drehen');
  const turnRight = control('button', 'la-turn', 'la4x-enc-right', 'Encoder nach rechts drehen');
  const tbLeft = ENCODER.cx - tb.gap / 2 - tb.width;
  place(turnLeft, { x: tbLeft, y: tb.y, width: tb.width, height: tb.height });
  place(turnRight, { x: ENCODER.cx + tb.gap / 2, y: tb.y, width: tb.width, height: tb.height });
  turnLeft.style.fontSize = `${tb.fontPx}px`;
  turnRight.style.fontSize = `${tb.fontPx}px`;
  turnLeft.textContent = '◀ drehen';
  turnRight.textContent = 'drehen ▶';
  const turnHint = el('div', 'la-turn-hint', 'Encoder drehen (Hilfe der Simulation)');
  turnHint.style.top = `${tb.y + tb.height + 6}px`;
  content.append(turnLeft, turnRight, turnHint);

  // ---------- Bedienung ----------
  const { actions } = store;
  power.addEventListener('click', () => actions.power());
  turnLeft.addEventListener('click', () => actions.turn(-1));
  turnRight.addEventListener('click', () => actions.turn(1));

  // Encoder: Klick = drücken, Ziehen = drehen
  let drag = null;
  encoder.addEventListener('pointerdown', (event) => { drag = { y: event.clientY, x: event.clientX, moved: 0, acc: 0 }; });
  encoder.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const delta = (drag.y - event.clientY) + (event.clientX - drag.x);
    drag.moved = Math.max(drag.moved, Math.abs(delta));
    const diff = delta - drag.acc;
    const steps = Math.trunc(diff / ENCODER.dragPxPerStep);
    if (steps) {
      drag.acc += steps * ENCODER.dragPxPerStep;
      for (let i = 0; i < Math.abs(steps); i += 1) actions.turn(Math.sign(steps));
    }
  });
  encoder.addEventListener('pointerup', () => {
    if (drag && drag.moved < ENCODER.dragPxPerStep / 2) actions.encoderPress();
    drag = null;
  });
  encoder.addEventListener('pointercancel', () => { drag = null; });
  encoder.addEventListener('wheel', (event) => { event.preventDefault(); actions.turn(event.deltaY < 0 ? 1 : -1); }, { passive: false });
  encoder.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') { event.preventDefault(); actions.turn(1); }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') { event.preventDefault(); actions.turn(-1); }
  });

  // Kurzer Druck vs. Halten
  /**
   * Kurzer Druck vs. Halten.
   * latch = true: Nach dem Halten bleibt der „gehalten“-Zustand bestehen, bis
   * dieselbe Taste erneut angetippt wird. So lässt sich am Touchscreen mit einer
   * Hand „halten + Encoder drehen“ bedienen.
   * // ANNAHME: Am echten LA4X muss die Taste tatsächlich gehalten bleiben.
   */
  function pressHold(node, { onShort, onHoldStart, onHoldEnd, latch = false }) {
    let timer = null;
    let held = false;
    let down = false;
    let latched = false;
    node.addEventListener('pointerdown', (event) => {
      if (event.button != null && event.button !== 0) return;
      if (latched) { latched = false; onHoldEnd?.(); node.dataset.skipRelease = '1'; return; }
      down = true;
      held = false;
      timer = setTimeout(() => { if (down) { held = onHoldStart ? onHoldStart() !== false : false; } }, TIMING.holdMs);
    });
    const release = () => {
      if (node.dataset.skipRelease) { delete node.dataset.skipRelease; return; }
      if (!down) return;
      down = false;
      clearTimeout(timer);
      if (held) {
        if (latch) latched = true;
        else onHoldEnd?.();
      } else onShort?.();
      held = false;
    };
    node.addEventListener('pointerup', release);
    node.addEventListener('pointerleave', release);
    node.addEventListener('pointercancel', release);
    node.addEventListener('keydown', (event) => { if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) { event.preventDefault(); onShort?.(); } });
    node.laResetLatch = () => { latched = false; };
  }

  pressHold(esc, { onShort: () => actions.esc(), onHoldStart: () => actions.infoStart(), onHoldEnd: () => actions.infoEnd() });
  pressHold(ok, { onShort: () => actions.ok(), onHoldStart: () => actions.infoStart(), onHoldEnd: () => actions.infoEnd() });
  outKeys.forEach(({ key }, i) => pressHold(key, {
    onShort: () => actions.outShort(i + 1),
    onHoldStart: () => actions.outHoldStart(i + 1),
    onHoldEnd: () => actions.outHoldEnd(),
    latch: true
  }));

  // ---------- Anzeige ----------
  let tick = 0;
  function renderMeters(state) {
    meters.forEach((column, c) => {
      const out = state.outputs[c];
      const on = state.power === 'on';
      const inputInfo = state.screen === 'input-info';
      // Simulierter Pegel: leicht schwankend, bei stummem Ausgang kein Signal.
      const live = on && (inputInfo || !out.muted);
      const level = live ? DEMO_LEVELS[c] + 0.08 * Math.sin(tick / 3 + c) : 0;
      const thresholds = [0.97, 0.85, 0.7, 0.5, 0.12];
      column.forEach((led, s) => {
        let lit = false;
        if (s < 5) lit = live && level >= thresholds[s];
        else lit = on && (inputInfo ? true : state.outputs.some((o) => o.input.includes(['A', 'B', 'C', 'D'][c])));
        led.classList.toggle('is-lit', lit);
      });
    });
  }

  function render() {
    const state = store.get();
    if (state.heldOut == null) outKeys.forEach(({ key }) => key.laResetLatch?.());
    content.dataset.power = state.power;
    content.dataset.screen = state.screen;
    status.classList.toggle('is-green', state.power === 'on');
    power.dataset.led = state.power === 'off' ? 'red' : state.power === 'boot' ? 'orange' : 'green';
    lcd.classList.toggle('is-off', state.power === 'off');
    const [line1, line2] = lcdLines(state);
    lcdRow1.textContent = line1;
    lcdRow2.textContent = line2;
    lcd.dataset.line1 = line1.trim();
    lcd.dataset.line2 = line2.trim();
    outKeys.forEach(({ key, led }, i) => {
      const muted = state.outputs[i].muted;
      led.classList.toggle('is-lit', state.power === 'on' && muted);
      key.classList.toggle('is-held', state.heldOut === i + 1);
    });
    renderMeters(state);
  }

  setInterval(() => { tick += 1; if (store.get().power === 'on') renderMeters(store.get()); }, TIMING.meterTickMs);

  return { render };
}
