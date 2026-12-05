/**
 * state.js – Zentraler, beobachtbarer Zustand der simulierten Konsole.
 * Komponenten lesen den Zustand und abonnieren Änderungen; Tutorials können
 * später denselben Zustand prüfen ("Hat der User Kanal 3 selektiert?").
 */
import {
  STRIPS, FADER, DEMO_CHANNEL_COLOR_PAIRS, DEMO_MASTER_COLOR, DEMO_STATE
} from './config.js';

/** Kanäle pro Farbpaar (1/2, 3/4, …). */
const CHANNELS_PER_COLOR = 2;

/**
 * @typedef {Object} ChannelState
 * @property {string} id        z. B. "1" … "16", "A", "B"
 * @property {string} name      Anzeigename im Kanal-Display
 * @property {string} color     Schlüssel aus CHANNEL_COLORS
 * @property {boolean} on
 * @property {boolean} cue
 * @property {number} faderDb
 * @property {boolean} isMaster
 */

function createInitialChannels() {
  const channels = [];
  for (let index = 0; index < STRIPS.channelCount; index++) {
    const number = index + 1;
    channels.push({
      id: String(number),
      name: `ch ${number}`,
      color: DEMO_CHANNEL_COLOR_PAIRS[Math.floor(index / CHANNELS_PER_COLOR)],
      on: DEMO_STATE.allOn,
      cue: DEMO_STATE.cueChannels.includes(number),
      faderDb: FADER.defaultDb,
      isMaster: false
    });
  }
  STRIPS.masterLabels.forEach((label, index) => {
    channels.push({
      id: label,
      name: STRIPS.masterNames[index],
      color: DEMO_MASTER_COLOR,
      on: DEMO_STATE.allOn,
      cue: false,
      faderDb: FADER.defaultDb,
      isMaster: true
    });
  });
  return channels;
}

export function createState() {
  const listeners = new Set();
  const data = {
    selectedId: String(DEMO_STATE.selectedChannel),
    channels: createInitialChannels(),
    /** Werte der Selected-Channel-Regler (0..1), Schlüssel = Regler-ID. */
    knobs: {}
  };

  const notify = (change) => listeners.forEach((listener) => listener(data, change));

  return {
    get: () => data,
    channel: (id) => data.channels.find((channel) => channel.id === id),
    selected: () => data.channels.find((channel) => channel.id === data.selectedId),
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    select(id) {
      data.selectedId = id;
      notify({ type: 'select', id });
    },
    updateChannel(id, patch) {
      Object.assign(this.channel(id), patch);
      notify({ type: 'channel', id, patch });
    },
    setKnob(id, value) {
      data.knobs[id] = value;
      notify({ type: 'knob', id, value });
    }
  };
}
