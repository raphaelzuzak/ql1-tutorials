/**
 * atem-mini-pro/console.js – Baut die Draufsicht des ATEM Mini Pro, den
 * Multiview-Monitor und die Erklärungen aus den AV-Bausteinen. Alle Maße aus
 * ./config.js, die Logik steckt in ./state.js.
 */
import {
  BODY, SMALL_KEY, BIG_KEY, AUDIO, INPUTS, MIDDLE, EFFECTS, OUTPUTS, LEGEND, INFO, PORT_HDMI_OUT } from './config.js';
import { createSwitcherState } from './state.js';
import { createMultiview } from './multiview.js';
import { el, place } from '../../../dom.js';
import { createPanel, createLabel, createButton, createPort } from '../../av/components.js';

/** Wandelt eine Dauer (Sekunden) in einen ID-Teil: 1.5 → "1-5". */
export const durationId = (value) => value.toFixed(1).replace('.', '-');

function smallKey(parent, { x, y, label, control, ariaLabel, onPress }) {
  const node = createButton({ x, y, width: SMALL_KEY.width, height: SMALL_KEY.height, label, fontSize: SMALL_KEY.fontSize, control, ariaLabel, radius: SMALL_KEY.radius, variant: 'atem-small', onPress });
  parent.append(node);
  return node;
}

function bigKey(parent, { x, label, control, ariaLabel, fontSize, onPress }) {
  const node = createButton({ x, y: BIG_KEY.y, width: BIG_KEY.size, height: BIG_KEY.size, label, fontSize, control, ariaLabel, radius: BIG_KEY.radius, variant: 'atem-big', onPress });
  parent.append(node);
  return node;
}

/** Bereichsüberschrift über einer Tastengruppe. */
function caption(parent, { x, y, width, text }) {
  parent.append(createLabel({ x, y, width, height: SMALL_KEY.captionHeight, text, fontSize: SMALL_KEY.captionFontSize, className: 'atem-caption', align: 'left' }));
}

/** Tastenpaar nebeneinander (PIP, KEY, DISK, RECORD, STREAM …). */
function keyRow(parent, { x, y, keys, prefix, ariaPrefix, onPress }) {
  return keys.map((item, index) => smallKey(parent, {
    x: x + index * (SMALL_KEY.width + SMALL_KEY.gapX),
    y,
    label: item.label,
    control: `${prefix}-${item.key}`,
    ariaLabel: `${ariaPrefix} ${item.label}`,
    onPress: () => onPress(item.key)
  }));
}

function createLegend(parent) {
  const box = el('div', 'atem-legend');
  place(box, LEGEND.x, LEGEND.y, LEGEND.width);
  box.style.fontSize = `${LEGEND.fontSize}px`;
  box.style.setProperty('--atem-legend-line', `${LEGEND.lineHeight}px`);
  box.style.setProperty('--atem-legend-swatch', `${LEGEND.swatch}px`);
  LEGEND.items.forEach((item) => {
    const line = el('div', 'atem-legend__item');
    line.append(el('span', `atem-legend__swatch is-${item.color}`), el('span', '', item.text));
    box.append(line);
  });
  box.append(el('div', 'atem-legend__mode', LEGEND.mode));
  parent.append(box);
}

function createInfo(parent) {
  const box = el('div', 'atem-info');
  place(box, INFO.x, INFO.y, INFO.width);
  box.style.fontSize = `${INFO.fontSize}px`;
  box.style.lineHeight = `${INFO.lineHeight}px`;
  INFO.lines.forEach((line, index) => box.append(el(index === 0 ? 'strong' : 'div', '', line)));
  parent.append(box);
}

/**
 * @param {HTMLElement} content  Zeichenfläche (DESIGN-Größe)
 * @returns {{ windowLayer: HTMLElement, switcher: ReturnType<typeof createSwitcherState> }}
 */
export function buildAtemMiniPro(content) {
  content.classList.add('av-device', 'atem');
  const switcher = createSwitcherState();
  const { actions } = switcher;
  createInfo(content);
  createLegend(content);
  const multiview = createMultiview(content);

  const body = createPanel({ x: BODY.x, y: BODY.y, width: BODY.width, height: BODY.height, radius: BODY.radius, className: 'atem-body' });
  content.append(body);
  body.append(createLabel({ ...BODY.model, className: 'atem-model', align: 'left' }));
  body.append(createPort({ ...PORT_HDMI_OUT, control: 'atem-hdmi-out', ariaLabel: 'Anschluss HDMI OUT (zum Beamer oder Monitor)' }));

  // --- Audio: MIC 1, MIC 2, Eingänge 1–4 -----------------------------------
  const audioKeys = {};
  const audioColumn = (channel, centerX, title, skip = []) => {
    body.append(createLabel({ x: centerX - SMALL_KEY.width / 2, y: AUDIO.captionY, width: SMALL_KEY.width, height: SMALL_KEY.captionHeight, text: title, fontSize: SMALL_KEY.captionFontSize, className: 'atem-caption' }));
    audioKeys[channel] = {};
    AUDIO.rows.filter((row) => !skip.includes(row.key)).forEach((row) => {
      audioKeys[channel][row.key] = smallKey(body, {
        x: centerX - SMALL_KEY.width / 2,
        y: row.y,
        label: row.label,
        control: `atem-audio-${channel}-${row.key}`,
        ariaLabel: `${title}: ${row.ariaLabel}`,
        onPress: () => actions.audio(channel, row.key)
      });
    });
  };
  AUDIO.mics.forEach((mic) => audioColumn(mic.id, mic.centerX, mic.label, AUDIO.micSkip));

  // --- Eingänge 1–4 ----------------------------------------------------------
  const inputKeys = Array.from({ length: INPUTS.count }, (_, index) => {
    const number = index + 1;
    const x = INPUTS.firstX + index * BIG_KEY.pitch;
    audioColumn(`in${number}`, x + BIG_KEY.size / 2, String(number));
    return bigKey(body, { x, label: String(number), control: `atem-input-${number}`, ariaLabel: `Eingang ${number} (${INPUTS.names[index]})`, fontSize: BIG_KEY.fontSize, onPress: () => actions.pressInput(number) });
  });

  // --- Mitte: PIP, KEY, DURATION, CUT, AUTO -----------------------------------
  caption(body, { x: MIDDLE.x, y: MIDDLE.pip.captionY, width: SMALL_KEY.width * 3, text: MIDDLE.pip.caption });
  const pipKeys = keyRow(body, { x: MIDDLE.x, y: MIDDLE.pip.keyY, keys: MIDDLE.pip.keys, prefix: 'atem-pip', ariaPrefix: 'Picture in Picture', onPress: (key) => actions.setPip(key === 'on') });
  const pipPositionKeys = MIDDLE.pip.positions.map((item, index) => smallKey(body, {
    x: MIDDLE.x + index * (SMALL_KEY.width + SMALL_KEY.gapX),
    y: MIDDLE.pip.positionsY,
    label: item.label,
    control: `atem-pip-pos-${item.key}`,
    ariaLabel: `Picture in Picture Position ${item.name}`,
    onPress: () => actions.setPipPosition(item.key)
  }));
  caption(body, { x: MIDDLE.x, y: MIDDLE.key.captionY, width: SMALL_KEY.width * 2, text: MIDDLE.key.caption });
  const keyKeys = keyRow(body, { x: MIDDLE.x, y: MIDDLE.key.keyY, keys: MIDDLE.key.keys, prefix: 'atem-key', ariaPrefix: 'Key', onPress: (key) => actions.setKey(key === 'on') });
  caption(body, { x: MIDDLE.x, y: MIDDLE.duration.captionY, width: SMALL_KEY.width * 2, text: MIDDLE.duration.caption });
  const durationKeys = keyRow(body, {
    x: MIDDLE.x,
    y: MIDDLE.duration.keyY,
    keys: MIDDLE.duration.values.map((value) => ({ key: durationId(value), label: value.toFixed(1) })),
    prefix: 'atem-duration',
    ariaPrefix: 'Übergangsdauer (s)',
    onPress: (key) => actions.setDuration(Number(key.replace('-', '.')))
  });
  const cutKey = bigKey(body, { x: MIDDLE.cut.x, label: MIDDLE.cut.label, control: 'atem-cut', ariaLabel: 'CUT (harter Schnitt)', fontSize: BIG_KEY.wordFontSize, onPress: () => actions.cut() });
  const autoKey = bigKey(body, { x: MIDDLE.auto.x, label: MIDDLE.auto.label, control: 'atem-auto', ariaLabel: 'AUTO (Übergang)', fontSize: BIG_KEY.wordFontSize, onPress: () => actions.auto() });

  // --- EFFECT, STILL, FTB ----------------------------------------------------
  caption(body, { x: EFFECTS.x, y: EFFECTS.captionY, width: SMALL_KEY.width * 2, text: EFFECTS.caption });
  const effectKeys = EFFECTS.items.map((item, index) => smallKey(body, {
    x: EFFECTS.x + (index % EFFECTS.perRow) * (SMALL_KEY.width + SMALL_KEY.gapX),
    y: EFFECTS.rowsY[Math.floor(index / EFFECTS.perRow)],
    label: item.label,
    control: `atem-effect-${item.key}`,
    ariaLabel: `Übergang ${item.name}`,
    onPress: () => actions.setEffect(item.key)
  }));
  const stillKey = smallKey(body, { x: EFFECTS.x, y: EFFECTS.still.y, label: EFFECTS.still.label, control: 'atem-still', ariaLabel: 'Standbild (Media Player)', onPress: () => actions.toggleStill() });
  const ftbKey = bigKey(body, { x: EFFECTS.ftb.x, label: EFFECTS.ftb.label, control: 'atem-ftb', ariaLabel: 'FTB (Fade to Black)', fontSize: BIG_KEY.wordFontSize, onPress: () => actions.toggleFtb() });

  // --- DISK, RECORD, STREAM, VIDEO OUT ----------------------------------------
  const { disk, record, stream, videoOut } = OUTPUTS;
  caption(body, { x: OUTPUTS.x, y: disk.captionY, width: SMALL_KEY.width * 2, text: disk.caption });
  const diskKeys = keyRow(body, { x: OUTPUTS.x, y: disk.keyY, keys: disk.keys, prefix: 'atem-disk', ariaPrefix: 'Disk', onPress: (key) => actions.setDisk(key) });
  caption(body, { x: OUTPUTS.x, y: record.captionY, width: SMALL_KEY.width * 2, text: record.caption });
  const [recKey] = keyRow(body, { x: OUTPUTS.x, y: record.keyY, keys: record.keys, prefix: 'atem-record', ariaPrefix: 'Aufnahme', onPress: (key) => (key === 'rec' ? actions.record() : actions.stopRecord()) });
  caption(body, { x: OUTPUTS.x, y: stream.captionY, width: SMALL_KEY.width * 2, text: stream.caption });
  const [onAirKey] = keyRow(body, { x: OUTPUTS.x, y: stream.keyY, keys: stream.keys, prefix: 'atem-stream', ariaPrefix: 'Stream', onPress: (key) => actions.setStreaming(key === 'onair') });
  caption(body, { x: OUTPUTS.x, y: videoOut.captionY, width: SMALL_KEY.width * 2, text: videoOut.caption });
  const outKeys = videoOut.keys.map((item, index) => smallKey(body, {
    x: OUTPUTS.x + (index % 2) * (SMALL_KEY.width + SMALL_KEY.gapX),
    y: videoOut.rowsY[Math.floor(index / 2)],
    label: item.label,
    control: `atem-out-${item.key}`,
    ariaLabel: `Video Out ${item.label}`,
    onPress: () => actions.setVideoOut(item.key)
  }));

  /** Tasten-Beleuchtung aus dem Zustand. */
  function light(state, reason) {
    multiview.update(state, reason);
    if (reason === 'tick') return;
    const onAir = state.transition ? [state.transition.from, state.transition.to] : [state.program];
    inputKeys.forEach((key, index) => {
      const number = index + 1;
      key.classList.toggle('is-program', onAir.includes(number));
      key.classList.toggle('is-preview', !onAir.includes(number) && number === state.preview);
    });
    autoKey.classList.toggle('is-program', Boolean(state.transition));
    cutKey.classList.remove('is-program');
    ftbKey.classList.toggle('is-blink', state.ftb);
    effectKeys.forEach((key, index) => key.classList.toggle('is-on', EFFECTS.items[index].key === state.effect));
    durationKeys.forEach((key, index) => key.classList.toggle('is-on', MIDDLE.duration.values[index] === state.duration));
    pipKeys.forEach((key, index) => key.classList.toggle('is-on', (MIDDLE.pip.keys[index].key === 'on') === state.pip));
    pipPositionKeys.forEach((key, index) => key.classList.toggle('is-on', state.pip && MIDDLE.pip.positions[index].key === state.pipPosition));
    keyKeys.forEach((key, index) => key.classList.toggle('is-on', (MIDDLE.key.keys[index].key === 'on') === state.key));
    stillKey.classList.toggle('is-on', state.still);
    diskKeys.forEach((key, index) => key.classList.toggle('is-on', disk.keys[index].key === state.disk));
    recKey.classList.toggle('is-red', state.recording);
    onAirKey.classList.toggle('is-red', state.streaming);
    outKeys.forEach((key, index) => key.classList.toggle('is-on', videoOut.keys[index].key === state.videoOut));
    Object.entries(audioKeys).forEach(([channel, keys]) => {
      ['on', 'off', 'afv'].forEach((mode) => keys[mode]?.classList.toggle('is-on', state.audio[channel].mode === mode));
    });
  }
  switcher.onChange(light);
  light(switcher.get());

  return { windowLayer: multiview.windowLayer, switcher };
}
