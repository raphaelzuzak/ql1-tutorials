/**
 * channelStrip.js – Ein Channel Strip (Handbuch S. 12):
 * Nummer, [SEL], [CUE], Meter-LEDs, [ON], Kanalname-Display,
 * Kanalfarb-Anzeige, Fader, Nummer unten.
 * Wird auch für die Master-Sektion (A/B) verwendet.
 */
import { STRIPS, STRIP_LAYOUT, CHANNEL_COLORS, DEMO_STATE } from '../config.js';
import { el, place, placeCentered } from '../dom.js';
import { createKey } from './button.js';
import { createMeter } from './meter.js';
import { createFader, formatDb } from './fader.js';

/** Linker Abstand der Meter-LEDs innerhalb des Strips (Foto). */
const METER_INSET_X = 8;
/** Rechter Rand rechts neben der Meter-Beschriftung. */
const METER_RIGHT_MARGIN = 1;

/**
 * @param {Object} options
 * @param {number} options.x         linke Kante (absolut)
 * @param {import('../state.js').ChannelState} options.channel
 * @param {ReturnType<import('../state.js').createState>} options.state
 */
export function createChannelStrip({ x, channel, state }) {
  const pitch = STRIPS.pitch;
  const centerX = pitch / 2;
  const prefix = channel.isMaster ? `master-${channel.id}` : `strip-${channel.id}`;

  const root = el('div', `ql1-strip${channel.isMaster ? ' ql1-strip--master' : ''}`);
  root.dataset.control = prefix;
  place(root, x, STRIPS.frameTop, pitch, STRIPS.frameBottom - STRIPS.frameTop);

  const number = el('span', 'ql1-strip__number', channel.id);
  number.style.fontSize = `${STRIP_LAYOUT.numberFontSize}px`;
  placeCentered(number, centerX, STRIP_LAYOUT.numberCenterY, pitch, STRIP_LAYOUT.numberFontSize);

  const selBand = el('span', 'ql1-strip__sel-band');
  place(selBand, 0, STRIP_LAYOUT.selBandY, pitch, STRIP_LAYOUT.selBandHeight);

  const sel = createKey({
    cx: centerX, cy: STRIP_LAYOUT.selCenterY, variant: 'sel', label: 'SEL',
    control: `${prefix}-sel`, ariaLabel: `SEL ${channel.name}`,
    onPress: () => state.select(channel.id)
  });
  const cue = createKey({
    cx: centerX, cy: STRIP_LAYOUT.cueCenterY, variant: 'cue', label: 'CUE', small: true,
    control: `${prefix}-cue`, ariaLabel: `CUE ${channel.name}`,
    onPress: (lit) => state.updateChannel(channel.id, { cue: lit })
  });
  const meter = createMeter({
    x: METER_INSET_X,
    width: pitch - METER_INSET_X - METER_RIGHT_MARGIN,
    control: `${prefix}-meter`
  });
  const on = createKey({
    cx: centerX, cy: STRIP_LAYOUT.onCenterY, variant: 'on', label: 'ON',
    control: `${prefix}-on`, ariaLabel: `ON ${channel.name}`,
    onPress: (lit) => state.updateChannel(channel.id, { on: lit })
  });

  // Kanalname-Display (Handbuch Nr. 5) mit kleiner Zweitzeile (Faderwert).
  const display = el('div', 'ql1-strip__display');
  display.dataset.control = `${prefix}-name`;
  place(
    display,
    STRIP_LAYOUT.nameDisplayInset,
    STRIP_LAYOUT.nameDisplayTop,
    pitch - STRIP_LAYOUT.nameDisplayInset * 2,
    STRIP_LAYOUT.nameDisplayHeight
  );
  const nameText = el('span', 'ql1-strip__name');
  nameText.style.fontSize = `${STRIP_LAYOUT.nameFontSize}px`;
  const subText = el('span', 'ql1-strip__sub');
  subText.style.fontSize = `${STRIP_LAYOUT.nameSubFontSize}px`;
  display.append(nameText, subText);

  // Kanalfarb-Anzeige (Handbuch Nr. 6).
  const colorBar = el('span', 'ql1-strip__color');
  colorBar.dataset.control = `${prefix}-color`;
  place(
    colorBar,
    STRIP_LAYOUT.colorBarInset,
    STRIP_LAYOUT.colorBarTop,
    pitch - STRIP_LAYOUT.colorBarInset * 2,
    STRIP_LAYOUT.colorBarHeight
  );

  const fader = createFader({
    centerX,
    db: channel.faderDb,
    control: `${prefix}-fader`,
    label: `Fader ${channel.name}`,
    isMaster: channel.isMaster,
    onChange: (db) => state.updateChannel(channel.id, { faderDb: db })
  });

  const bottomNumber = el('span', 'ql1-strip__number', channel.id);
  bottomNumber.style.fontSize = `${STRIP_LAYOUT.numberFontSize}px`;
  placeCentered(bottomNumber, centerX, STRIP_LAYOUT.channelNumberBottomY, pitch, STRIP_LAYOUT.numberFontSize);

  root.append(
    number, selBand, ...sel.nodes, ...cue.nodes, meter.element, ...on.nodes,
    display, colorBar, fader.element, bottomNumber
  );

  /** Synchronisiert die Darstellung mit dem Zustand. */
  const update = () => {
    const current = state.channel(channel.id);
    sel.setLit(state.get().selectedId === channel.id);
    cue.setLit(current.cue);
    on.setLit(current.on);
    fader.setDb(current.faderDb);
    meter.setLevel(current.on ? current.faderDb - DEMO_STATE.meterOffsetDb : -Infinity);
    nameText.textContent = current.name;
    subText.textContent = formatDb(current.faderDb);
    colorBar.style.background = CHANNEL_COLORS[current.color];
    root.classList.toggle('is-off', !current.on);
  };
  update();
  return { element: root, update };
}
