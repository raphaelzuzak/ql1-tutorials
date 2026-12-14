/**
 * atem-mini-pro/multiview.js – Monitor am HDMI-Ausgang des ATEM Mini Pro.
 *
 * Zeigt je nach VIDEO OUT das Multiview (M/V), das Programmbild (PGM) oder
 * einen Eingang (1–4). Multiview laut Handbuch „Using the Multiview“:
 * oben PREVIEW (grüner Rahmen) und PROGRAM (roter Rahmen), darunter die vier
 * Eingänge mit Tally, darunter Media Player, Streaming, Disk/Aufnahme, Audio.
 * Die Kacheln werden einmal gebaut und danach nur aktualisiert (stabile
 * data-control-Ziele für Tutorials). Maße: MONITOR in config.js.
 */
import { MONITOR, INPUTS, EFFECTS, AUDIO, SOFTWARE_WINDOW, OVERLAY } from './config.js';
import { AUDIO_CHANNELS } from './state.js';
import { el, place } from '../../../dom.js';
import { createPanel, createLabel } from '../../av/components.js';

/** Beschriftete Überlagerung (Standbild, Key-Grafik). */
function overlay(className, text, fontSize) {
  const node = el('div', className, text);
  node.style.fontSize = `${fontSize}px`;
  return node;
}

/** Name eines Audiokanals für die Anzeige („MIC 1“, „Eingang 2“). */
const channelName = (id) => AUDIO.mics.find((mic) => mic.id === id)?.label ?? `Eingang ${id.replace('in', '')}`;

/** Platzhalterbild einer Quelle (Farbfläche mit Name). */
function picture(number, fontSize = MONITOR.sourceFontSize) {
  const node = el('div', 'atem-pic');
  node.style.setProperty('--atem-src', INPUTS.colors[number - 1]);
  const text = el('span', 'atem-pic__name', `${number} · ${INPUTS.names[number - 1]}`);
  text.style.fontSize = `${fontSize}px`;
  node.append(text);
  return node;
}

const formatTime = (seconds) => {
  const pad = (value) => String(value).padStart(2, '0');
  const minutesPerHour = 60;
  return `${pad(Math.floor(seconds / (minutesPerHour * minutesPerHour)))}:${pad(Math.floor(seconds / minutesPerHour) % minutesPerHour)}:${pad(seconds % minutesPerHour)}`;
};

/**
 * @param {HTMLElement} parent  Zeichenfläche (Designkoordinaten)
 * @returns {{ update: (state: Object, reason?: string) => void, windowLayer: HTMLElement }}
 */
export function createMultiview(parent) {
  const { x, y, width, height, bezel, radius, stand, caption } = MONITOR;
  const monitor = createPanel({ x, y, width, height, radius, className: 'atem-monitor', control: 'atem-monitor', ariaLabel: 'Monitor am HDMI-Ausgang' });
  const neck = createPanel({ x: x + width / 2 - stand.neckWidth / 2, y: y + height, width: stand.neckWidth, height: stand.neckHeight, className: 'atem-monitor-stand' });
  const foot = createPanel({ x: x + width / 2 - stand.width / 2, y: y + height + stand.neckHeight, width: stand.width, height: stand.height - stand.neckHeight, radius: stand.height, className: 'atem-monitor-stand' });
  const label = createLabel({ x, y: y + height + stand.height + caption.gap, width, height: caption.height, text: caption.text, fontSize: caption.fontSize, className: 'atem-caption-dim' });
  parent.append(neck, foot, monitor, label);

  const screenWidth = width - 2 * bezel;
  const screenHeight = height - 2 * bezel;
  const screen = el('div', 'atem-screen');
  place(screen, bezel, bezel, screenWidth, screenHeight);
  monitor.append(screen);

  const { topRowFraction, rowFraction, columns } = MONITOR.grid;
  const topHeight = screenHeight * topRowFraction;
  const rowHeight = screenHeight * rowFraction;
  const cellWidth = screenWidth / columns;
  const halfWidth = screenWidth / 2;

  /** Kachel mit Beschriftung unten links; content = Bildbereich. */
  function tile({ left, top, w, h, text, control, ariaLabel }) {
    const node = el('div', 'atem-tile');
    place(node, left, top, w, h);
    node.dataset.control = control;
    node.setAttribute('aria-label', ariaLabel);
    node.style.setProperty('--atem-tally-width', `${MONITOR.tallyWidth}px`);
    const content = el('div', 'atem-tile__content');
    const tag = el('span', 'atem-tile__label', text);
    tag.style.fontSize = `${MONITOR.labelFontSize}px`;
    node.append(content, tag);
    screen.append(node);
    return { node, content, tag };
  }

  const preview = tile({ left: 0, top: 0, w: halfWidth, h: topHeight, text: 'PREVIEW', control: 'atem-mv-preview', ariaLabel: 'Multiview: Preview' });
  const program = tile({ left: halfWidth, top: 0, w: halfWidth, h: topHeight, text: 'PROGRAM', control: 'atem-mv-program', ariaLabel: 'Multiview: Program' });
  const inputs = Array.from({ length: INPUTS.count }, (_, index) => {
    const number = index + 1;
    const entry = tile({ left: index * cellWidth, top: topHeight, w: cellWidth, h: rowHeight, text: String(number), control: `atem-mv-input-${number}`, ariaLabel: `Multiview: Eingang ${number}` });
    entry.content.append(picture(number));
    return entry;
  });
  const statusTop = topHeight + rowHeight;
  const status = (index, text, control, ariaLabel) => {
    const entry = tile({ left: index * cellWidth, top: statusTop, w: cellWidth, h: rowHeight, text, control, ariaLabel });
    entry.node.classList.add('atem-tile--status');
    entry.content.style.fontSize = `${MONITOR.tileLabelFontSize}px`;
    return entry;
  };
  const media = status(0, 'MP 1', 'atem-mv-media', 'Multiview: Media Player');
  const stream = status(1, 'STREAM', 'atem-mv-stream', 'Multiview: Streaming');
  const disk = status(2, 'DISK', 'atem-mv-disk', 'Multiview: Disk / Aufnahme');
  const audio = status(3, 'AUDIO', 'atem-mv-audio', 'Multiview: Audio');
  const readout = el('span', 'atem-audio-readout');
  readout.style.fontSize = `${MONITOR.tileLabelFontSize}px`;
  audio.content.append(readout);
  const meters = AUDIO_CHANNELS.map((id) => {
    const bar = el('span', 'atem-meter');
    bar.title = id;
    audio.content.append(bar);
    return bar;
  });

  // Vollbild (VIDEO OUT = PGM oder 1–4) über dem Multiview.
  const full = el('div', 'atem-full');
  place(full, 0, 0, screenWidth, screenHeight);
  full.hidden = true;
  const fullContent = el('div', 'atem-tile__content');
  const fullTag = el('span', 'atem-tile__label');
  fullTag.style.fontSize = `${MONITOR.labelFontSize}px`;
  full.append(fullContent, fullTag);
  screen.append(full);

  // Dialog-Ebene für Tutorial-Fenster (ATEM Software Control).
  const windowLayer = el('div', 'av-window-layer atem-window-layer');
  place(windowLayer, SOFTWARE_WINDOW.x, SOFTWARE_WINDOW.y, SOFTWARE_WINDOW.width, SOFTWARE_WINDOW.height);
  windowLayer.hidden = true;
  parent.append(windowLayer);

  /** Programmbild inkl. laufendem Übergang und FTB. */
  function renderProgram(target, state) {
    target.replaceChildren();
    if (state.transition) {
      target.append(picture(state.transition.from));
      const incoming = picture(state.transition.to);
      incoming.classList.add('atem-pic--incoming', `atem-anim--${state.effect}`);
      incoming.style.animationDuration = `${state.transition.durationMs}ms`;
      target.append(incoming);
    } else {
      target.append(picture(state.program));
    }
    if (state.still) target.append(overlay('atem-still', OVERLAY.stillLabel, OVERLAY.stillFontSize));
    if (state.key) target.append(overlay('atem-keylayer', OVERLAY.keyLabel, OVERLAY.keyFontSize));
    if (state.pip) {
      const box = picture(INPUTS.pipSource, OVERLAY.pipFontSize);
      box.classList.add('atem-pip', `atem-pip--${state.pipPosition}`);
      box.style.setProperty('--atem-pip-width', `${OVERLAY.pipWidthFraction * 100}%`);
      box.style.setProperty('--atem-pip-margin', `${OVERLAY.pipMargin}px`);
      box.style.setProperty('--atem-pip-border', `${OVERLAY.pipBorder}px`);
      target.append(box);
    }
    if (state.ftb) target.append(el('div', 'atem-black'));
  }

  function updateRecord(state) {
    disk.content.textContent = state.recording
      ? `● REC ${formatTime(state.recordSeconds)}`
      : `DISK ${state.disk} · bereit`;
    disk.node.classList.toggle('is-recording', state.recording);
  }

  function update(state, reason) {
    if (reason === 'tick') { updateRecord(state); return; }
    preview.content.replaceChildren(picture(state.preview));
    renderProgram(program.content, state);
    preview.node.classList.add('is-preview');
    program.node.classList.add('is-program');
    const onAir = state.transition ? [state.transition.from, state.transition.to] : [state.program];
    inputs.forEach((entry, index) => {
      const number = index + 1;
      entry.node.classList.toggle('is-program', onAir.includes(number));
      entry.node.classList.toggle('is-preview', !onAir.includes(number) && number === state.preview);
    });
    const effectName = EFFECTS.items.find((item) => item.key === state.effect)?.name ?? state.effect;
    program.tag.textContent = `PROGRAM · ${effectName} ${state.duration.toFixed(1)} s${state.ftb ? ' · FTB' : ''}`;
    media.content.textContent = state.still ? 'Standbild aktiv' : 'Standbild bereit';
    stream.content.textContent = state.streaming ? '● ON AIR' : 'OFF';
    stream.node.classList.toggle('is-recording', state.streaming);
    updateRecord(state);
    readout.textContent = state.lastAudio
      ? `${channelName(state.lastAudio)}: ${state.audio[state.lastAudio].levelDb > 0 ? '+' : ''}${state.audio[state.lastAudio].levelDb} dB`
      : '';
    meters.forEach((bar, index) => {
      const entry = state.audio[AUDIO_CHANNELS[index]];
      const range = AUDIO.level.maxDb - AUDIO.level.minDb;
      bar.style.setProperty('--atem-meter-level', String((entry.levelDb - AUDIO.level.minDb) / range));
      bar.dataset.mode = entry.mode;
    });

    const out = state.videoOut;
    full.hidden = out === 'mv';
    if (out === 'pgm') {
      renderProgram(fullContent, state);
      fullTag.textContent = 'PGM';
    } else if (out !== 'mv') {
      fullContent.replaceChildren(picture(Number(out)));
      fullTag.textContent = `Eingang ${out}`;
    }
    monitor.dataset.videoOut = out;
  }

  return { update, windowLayer };
}
