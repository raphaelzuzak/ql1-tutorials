/**
 * eb-projector/projector.js – Baut Leinwand, Projektor (Draufsicht) und
 * Fernbedienung aus den AV-Bausteinen und simuliert das Grundverhalten:
 * Einschalten mit Aufwärmphase, Ausschalten mit Bestätigung, Quellensuche,
 * vertikale/horizontale Trapezkorrektur, Fokus, Zoom, A/V Mute, Freeze,
 * Seitenverhältnis. Alle Maße aus ./config.js.
 */
import {
  SCREEN, PROJECTION, BODY, LENS, H_KEYSTONE, CONTROL_PANEL, REMOTE, SIMULATION, INFO, PORT_HDMI_IN
} from './config.js';
import { renderProjection } from './projection.js';
import { el, place, clamp } from '../../../dom.js';
import { createPanel, createLabel, createButton, createLed, createRing, createSlider, createPort } from '../../av/components.js';

/**
 * @param {HTMLElement} content  Zeichenfläche (DESIGN-Größe)
 * @returns {{ windowLayer: HTMLElement }}
 */
export function buildProjector(content) {
  content.classList.add('av-device', 'eb');
  const state = {
    power: 'off',
    sourceIndex: 0,
    signal: true,
    searching: false,
    kv: SIMULATION.keystoneVStart,
    kh: H_KEYSTONE.start,
    focus: LENS.focusStart,
    zoom: LENS.zoomStart,
    avMute: false,
    freeze: false,
    aspectIndex: 0,
    menu: null,
    menuItem: 'v',
    message: '',
    confirmOff: false
  };
  const timers = {};
  const later = (name, ms, fn) => { clearTimeout(timers[name]); timers[name] = setTimeout(fn, ms); };

  // --- Info + Leinwand ---------------------------------------------------------
  const info = el('div', 'atem-info');
  place(info, INFO.x, INFO.y, INFO.width);
  info.style.fontSize = `${INFO.fontSize}px`;
  info.style.lineHeight = `${INFO.lineHeight}px`;
  INFO.lines.forEach((line, index) => info.append(el(index === 0 ? 'strong' : 'div', '', line)));
  content.append(info);

  // Lichtkegel vom Objektiv zur Leinwand (hinter allem).
  const barrelLeft = BODY.x + LENS.barrel.x;
  const barrelTop = BODY.y + LENS.barrel.y;
  const screenBottom = SCREEN.y + SCREEN.height;
  const beam = el('div', 'eb-beam');
  place(beam, SCREEN.x, screenBottom, SCREEN.width, barrelTop - screenBottom);
  const left = ((barrelLeft - SCREEN.x) / SCREEN.width) * 100;
  const right = ((barrelLeft + LENS.barrel.width - SCREEN.x) / SCREEN.width) * 100;
  beam.style.clipPath = `polygon(0 0, 100% 0, ${right}% 100%, ${left}% 100%)`;
  beam.style.setProperty('--eb-beam-opacity', String(LENS.beamOpacity));
  content.append(beam);

  const screen = createPanel({ x: SCREEN.x, y: SCREEN.y, width: SCREEN.width, height: SCREEN.height, className: 'eb-screen', control: 'eb-screen', ariaLabel: 'Leinwand' });
  screen.style.borderWidth = `${SCREEN.border}px`;
  const live = el('div', 'eb-screen__live');
  const windowLayer = el('div', 'av-window-layer eb-screen__window');
  windowLayer.hidden = true;
  screen.append(live, windowLayer);
  content.append(screen, createLabel({ x: SCREEN.x, y: screenBottom + SCREEN.caption.gap, width: SCREEN.width, height: SCREEN.caption.height, text: SCREEN.caption.text, fontSize: SCREEN.caption.fontSize, className: 'atem-caption-dim' }));

  // --- Projektor ---------------------------------------------------------------
  const body = createPanel({ x: BODY.x, y: BODY.y, width: BODY.width, height: BODY.height, radius: BODY.radius, className: 'eb-body' });
  content.append(body);
  const barrel = createPanel({ ...LENS.barrel, className: 'eb-barrel' });
  body.append(barrel);
  body.append(createPanel({ ...BODY.vents, className: 'eb-vents' }));
  body.append(createPort({ ...PORT_HDMI_IN, control: 'eb-hdmi-in', ariaLabel: 'Anschluss HDMI IN (vom ATEM oder Laptop)' }));
  body.append(createLabel({ ...BODY.model, className: 'eb-model', align: 'left' }));

  const ringCaption = (ring, text) => createLabel({ x: ring.x - LENS.captionWidth - LENS.captionGap, y: ring.y, width: LENS.captionWidth, height: ring.height, text, fontSize: LENS.ringCaptionFontSize, className: 'atem-caption', align: 'right' });
  const focusRing = createRing({ ...LENS.focusRing, value: state.focus, control: 'eb-focus-ring', ariaLabel: 'Fokusring', onChange: (value) => { state.focus = value; render(); } });
  const zoomRing = createRing({ ...LENS.zoomRing, value: state.zoom, control: 'eb-zoom-ring', ariaLabel: 'Zoomring', onChange: (value) => { state.zoom = value; render(); } });
  body.append(zoomRing.element, focusRing.element, ringCaption(LENS.focusRing, 'FOKUS'), ringCaption(LENS.zoomRing, 'ZOOM'));

  const hSlider = createSlider({ ...H_KEYSTONE, value: state.kh, control: 'eb-h-keystone', ariaLabel: 'H-Keystone-Regler', onChange: (value) => { state.kh = value; render(); } });
  body.append(hSlider.element, createLabel({ x: H_KEYSTONE.x, y: H_KEYSTONE.y + H_KEYSTONE.height + H_KEYSTONE.caption.gap, width: H_KEYSTONE.width, height: H_KEYSTONE.caption.height, text: H_KEYSTONE.caption.text, fontSize: H_KEYSTONE.caption.fontSize, className: 'atem-caption' }));

  const cp = CONTROL_PANEL;
  body.append(createPanel({ ...cp.frame, className: 'eb-panel-frame' }));
  const panelKey = (pos, label, key, ariaLabel) => {
    const node = createButton({ x: pos.x, y: pos.y, width: cp.key.width, height: cp.key.height, label, fontSize: cp.key.fontSize, radius: cp.key.radius, control: `eb-body-${key}`, ariaLabel, variant: 'eb', onPress: () => press(key, 'body') });
    body.append(node);
  };
  body.append(createButton({ x: cp.power.x, y: cp.power.y, width: cp.power.size, height: cp.power.size, label: '⏻', fontSize: cp.power.fontSize, radius: cp.power.size, control: 'eb-body-power', ariaLabel: 'Power (Gerät)', variant: 'eb-power', onPress: () => press('power', 'body') }));
  panelKey(cp.sourceSearch, 'Source Search', 'source-search', 'Source Search (Gerät)');
  panelKey(cp.menu, 'Menu', 'menu', 'Menu (Gerät)');
  panelKey(cp.esc, 'Esc', 'esc', 'Esc (Gerät)');
  const { cx, cy, pitch } = cp.pad;
  const half = cp.arrow.size / 2;
  [
    { key: 'up', label: '▲ ⏢', dx: 0, dy: -1, aria: '▲ (vertikale Trapezkorrektur)' },
    { key: 'down', label: '▼ ⏢', dx: 0, dy: 1, aria: '▼ (vertikale Trapezkorrektur)' },
    { key: 'left', label: '◀', dx: -1, dy: 0, aria: '◀' },
    { key: 'right', label: '▶', dx: 1, dy: 0, aria: '▶' },
    { key: 'enter', label: '⏎', dx: 0, dy: 0, aria: 'Enter' }
  ].forEach(({ key, label, dx, dy, aria }) => {
    body.append(createButton({ x: cx + dx * pitch - half, y: cy + dy * pitch - half, width: cp.arrow.size, height: cp.arrow.size, label, fontSize: cp.arrow.fontSize, radius: cp.arrow.radius, control: `eb-body-${key}`, ariaLabel: `${aria} (Gerät)`, variant: 'eb', onPress: () => press(key, 'body') }));
  });
  const leds = {};
  cp.leds.forEach((led) => {
    leds[led.key] = createLed({ cx: led.cx, cy: led.cy, size: cp.ledSize, control: `eb-led-${led.key}`, ariaLabel: `Anzeige ${led.label}` });
    body.append(leds[led.key].element, createLabel({ x: led.cx + cp.ledCaption.offsetX, y: led.cy - cp.ledCaption.height / 2, width: cp.ledCaption.width, height: cp.ledCaption.height, text: led.label, fontSize: cp.ledCaption.fontSize, className: 'atem-caption', align: 'left' }));
  });

  // --- Fernbedienung -------------------------------------------------------------
  const remote = createPanel({ x: REMOTE.x, y: REMOTE.y, width: REMOTE.width, height: REMOTE.height, radius: REMOTE.radius, className: 'eb-remote' });
  content.append(remote);
  REMOTE.keys.forEach((item) => {
    const span = item.span ?? 1;
    const width = REMOTE.key.width * span + REMOTE.gap * (span - 1);
    const x = REMOTE.columns[item.column] - REMOTE.key.width / 2;
    remote.append(createButton({ x, y: item.y, width, height: REMOTE.key.height, label: item.label, fontSize: REMOTE.key.fontSize, radius: REMOTE.key.radius, control: `eb-remote-${item.key}`, ariaLabel: `${item.label} (Fernbedienung)`, variant: item.variant ? `eb-${item.variant}` : 'eb-remote', onPress: () => press(item.key, 'remote') }));
  });
  remote.append(createLabel({ x: 0, y: REMOTE.caption.y, width: REMOTE.width, height: REMOTE.caption.height, text: REMOTE.caption.text, fontSize: REMOTE.caption.fontSize, className: 'atem-caption' }));

  // --- Verhalten -----------------------------------------------------------------
  const isOn = () => state.power === 'on';
  function flash(message) {
    state.message = message;
    later('message', SIMULATION.messageMs, () => { state.message = ''; render(); });
  }

  function press(key, origin) {
    if (key === 'power') {
      if (state.power === 'off') {
        state.power = 'warmup';
        later('power', SIMULATION.warmupMs, () => { state.power = 'on'; render(); });
      } else if (isOn() && !state.confirmOff) {
        state.confirmOff = true;
        flash('Ausschalten? Power-Taste erneut drücken.');
        later('confirm', SIMULATION.powerConfirmMs, () => { state.confirmOff = false; render(); });
      } else if (isOn()) {
        state.confirmOff = false;
        state.message = '';
        state.power = 'cooldown';
        later('power', SIMULATION.cooldownMs, () => { state.power = 'off'; render(); });
      }
      render();
      return;
    }
    if (!isOn()) return;
    const sources = PROJECTION.sources;
    switch (key) {
      case 'source-search':
        state.searching = true;
        later('search', SIMULATION.messageMs, () => { state.searching = false; state.sourceIndex = 0; state.signal = true; render(); });
        break;
      case 'hdmi': state.sourceIndex = sources.indexOf('HDMI'); state.signal = true; break;
      case 'computer': state.sourceIndex = sources.indexOf('Computer'); state.signal = false; break;
      case 'usb': state.sourceIndex = sources.indexOf('USB'); state.signal = false; break;
      case 'menu': state.menu = state.menu ? null : 'keystone'; break;
      case 'esc': state.menu = null; break;
      case 'up':
      case 'down':
        if (state.menu === 'keystone') state.menuItem = state.menuItem === 'v' ? 'h' : 'v';
        else if (origin === 'body') {
          state.kv = clamp(state.kv + (key === 'up' ? SIMULATION.keystoneStep : -SIMULATION.keystoneStep), -1, 1);
          flash(`V-Keystone ${Math.round(state.kv * 100)}`);
        }
        break;
      case 'left':
      case 'right':
        if (state.menu === 'keystone') {
          const step = key === 'right' ? SIMULATION.keystoneStep : -SIMULATION.keystoneStep;
          if (state.menuItem === 'v') state.kv = clamp(state.kv + step, -1, 1);
          else { state.kh = clamp(state.kh + step, -1, 1); hSlider.set(state.kh, false); }
        }
        break;
      case 'aspect':
        state.aspectIndex = (state.aspectIndex + 1) % PROJECTION.aspects.length;
        flash(`Seitenverhältnis: ${PROJECTION.aspects[state.aspectIndex]}`);
        break;
      case 'av-mute': state.avMute = !state.avMute; break;
      case 'freeze': state.freeze = !state.freeze; break;
      case 'vol-up': case 'vol-down': flash(key === 'vol-up' ? 'Lautstärke +' : 'Lautstärke −'); break;
      case 'zoom-in': case 'zoom-out': flash(key === 'zoom-in' ? 'E-Zoom +' : 'E-Zoom −'); break;
      case 'color-mode': flash('Farbmodus: Dynamisch → Präsentation → Kino'); break;
      default: break;
    }
    render();
  }

  function liveParams() {
    let mode = 'off';
    if (state.power === 'warmup') mode = 'warmup';
    else if (state.power === 'cooldown') mode = 'cooldown';
    else if (isOn()) {
      if (state.searching) mode = 'search';
      else if (state.avMute) mode = 'black';
      else mode = state.signal ? 'image' : 'nosignal';
    }
    return {
      mode,
      kv: state.kv,
      kh: state.kh,
      blur: clamp(Math.abs(state.focus - LENS.focusSharp) * 2, 0, 1),
      scale: state.zoom,
      source: PROJECTION.sources[state.sourceIndex],
      aspect: PROJECTION.aspects[state.aspectIndex],
      message: state.message,
      menu: state.menu,
      menuItem: state.menuItem,
      freeze: state.freeze
    };
  }

  function render() {
    const params = liveParams();
    live.innerHTML = renderProjection(params);
    beam.classList.toggle('is-on', ['image', 'nosignal', 'search'].includes(params.mode));
    leds.power.setState({ off: 'orange', warmup: 'blink-green', on: 'green', cooldown: 'blink-orange' }[state.power]);
    leds.status.setState(isOn() ? 'green' : null);
  }
  render();

  return { windowLayer };
}
