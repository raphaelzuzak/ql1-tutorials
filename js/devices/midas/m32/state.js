/**
 * midas/m32/state.js – Demo-Zustand der Midas-M32-Konsole inkl. Fader- und Reglerwerte.
 */
import {
  DEMO_CHANNELS, DEMO_BUSES, DEMO_SCENES, ROUTING_DEFAULTS,
  EQ_BANDS, FADER_CFG, KNOB_RANGES, MONITOR_DEFAULTS
} from './config.js';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const snap = (v, step) => (step ? Math.round(v / step) * step : v);

function cloneEqBands() {
  return Object.fromEntries(EQ_BANDS.map((b) => [b.id, { ...b }]));
}

export function createM32State() {
  const listeners = new Set();
  const state = {
    selectedChannel: 1,
    inputLayer: 'ch1-16',
    busLayer: 'dca1-8',
    screenTab: 'home',
    activeEqBand: 'lomid',
    sendsOnFader: false,
    mainMuted: false,
    mainSolo: false,
    mainFader: FADER_CFG.zeroPos,
    phonesLevel: MONITOR_DEFAULTS.phones,
    monLevel: MONITOR_DEFAULTS.monitor,
    screenEncoders: [...MONITOR_DEFAULTS.screenEncoders],
    currentSceneIndex: 1,
    scenes: DEMO_SCENES.map((s) => ({ ...s })),
    routing: { ...ROUTING_DEFAULTS },
    muteGroups: [false, false, false, false, false, false],
    buses: Object.fromEntries(
      Object.entries(DEMO_BUSES).map(([layer, list]) => [
        layer,
        list.map((b) => ({ ...b, solo: false, mute: false }))
      ])
    ),
    channels: DEMO_CHANNELS.map((ch) => ({
      ...ch,
      solo: false,
      mute: false,
      phase: false,
      gateOn: false,
      compOn: ch.id === 1 || ch.id === 11,
      eqBands: cloneEqBands()
    }))
  };

  const notify = () => listeners.forEach((fn) => fn(state));
  const getChannel = (id = state.selectedChannel) =>
    state.channels.find((c) => c.id === Number(id)) ?? state.channels[0];

  const actions = {
    selectChannel(id) {
      const ch = Number(id);
      if (ch >= 1 && ch <= state.channels.length) {
        state.selectedChannel = ch;
        notify();
      }
    },
    toggleSolo(id) { const ch = getChannel(id); ch.solo = !ch.solo; notify(); },
    toggleMute(id) { const ch = getChannel(id); ch.mute = !ch.mute; notify(); },
    togglePhantom() { const ch = getChannel(); ch.phantom = !ch.phantom; notify(); },
    togglePhase() { const ch = getChannel(); ch.phase = !ch.phase; notify(); },
    toggleLowCut() { const ch = getChannel(); ch.lowCut = !ch.lowCut; notify(); },
    toggleGate() { const ch = getChannel(); ch.gateOn = !ch.gateOn; notify(); },
    toggleComp() { const ch = getChannel(); ch.compOn = !ch.compOn; notify(); },
    toggleEq() { const ch = getChannel(); ch.eqOn = !ch.eqOn; notify(); },
    setEqBand(bandId) { state.activeEqBand = bandId; notify(); },
    setScreenTab(tabId) { state.screenTab = tabId; notify(); },
    setInputLayer(layerId) { state.inputLayer = layerId; notify(); },
    setBusLayer(layerId) { state.busLayer = layerId; notify(); },
    toggleSendsOnFader() { state.sendsOnFader = !state.sendsOnFader; notify(); },
    toggleMainMute() { state.mainMuted = !state.mainMuted; notify(); },
    toggleMainSolo() { state.mainSolo = !state.mainSolo; notify(); },

    setChannelFader(id, pos) {
      const ch = getChannel(id);
      ch.fader = Math.round(clamp(pos, FADER_CFG.min, FADER_CFG.max));
      notify();
    },
    setBusFader(layerId, index, pos) {
      const item = state.buses[layerId]?.[index];
      if (!item) return;
      item.fader = Math.round(clamp(pos, FADER_CFG.min, FADER_CFG.max));
      notify();
    },
    toggleBusMute(layerId, index) {
      const item = state.buses[layerId]?.[index];
      if (!item) return;
      item.mute = !item.mute;
      notify();
    },
    toggleBusSolo(layerId, index) {
      const item = state.buses[layerId]?.[index];
      if (!item) return;
      item.solo = !item.solo;
      notify();
    },
    setMainFader(pos) {
      state.mainFader = Math.round(clamp(pos, FADER_CFG.min, FADER_CFG.max));
      notify();
    },

    setGain(val) {
      const r = KNOB_RANGES.gain;
      getChannel().gain = snap(clamp(val, r.min, r.max), r.step);
      notify();
    },
    setLowCutFreq(val) {
      const r = KNOB_RANGES.lowCutFreq;
      getChannel().lowCutFreq = snap(clamp(val, r.min, r.max), r.step);
      notify();
    },
    setGateThresh(val) {
      const r = KNOB_RANGES.gateThresh;
      getChannel().gateThresh = snap(clamp(val, r.min, r.max), r.step);
      notify();
    },
    setCompThresh(val) {
      const r = KNOB_RANGES.compThresh;
      getChannel().compThresh = snap(clamp(val, r.min, r.max), r.step);
      notify();
    },
    setEqGain(val) {
      const r = KNOB_RANGES.eqGain;
      const band = getChannel().eqBands[state.activeEqBand];
      if (!band) return;
      band.gain = snap(clamp(val, r.min, r.max), r.step);
      notify();
    },
    setEqFreq(val) {
      const r = KNOB_RANGES.eqFreq;
      const band = getChannel().eqBands[state.activeEqBand];
      if (!band) return;
      band.freq = Math.round(clamp(val, r.min, r.max));
      notify();
    },
    setEqQ(val) {
      const r = KNOB_RANGES.eqQ;
      const band = getChannel().eqBands[state.activeEqBand];
      if (!band) return;
      band.q = Number(snap(clamp(val, r.min, r.max), r.step).toFixed(1));
      notify();
    },
    setBusSend(busNum, val) {
      const r = KNOB_RANGES.busSend;
      const key = busNum === 2 ? 'bus2' : 'bus1';
      getChannel()[key] = Math.round(clamp(val, r.min, r.max));
      notify();
    },
    setPhonesLevel(val) {
      const r = KNOB_RANGES.monLevel;
      state.phonesLevel = Math.round(clamp(val, r.min, r.max));
      notify();
    },
    setMonLevel(val) {
      const r = KNOB_RANGES.monLevel;
      state.monLevel = Math.round(clamp(val, r.min, r.max));
      notify();
    },
    setScreenEncoder(idx, val) {
      const r = KNOB_RANGES.screenEnc;
      if (idx >= 0 && idx < state.screenEncoders.length) {
        state.screenEncoders[idx] = Math.round(clamp(val, r.min, r.max));
        notify();
      }
    },

    stepScene(delta) {
      const next = Math.max(0, Math.min(state.scenes.length - 1, state.currentSceneIndex + delta));
      state.currentSceneIndex = next;
      notify();
    },
    toggleMuteGroup(idx) {
      if (idx >= 0 && idx < state.muteGroups.length) {
        state.muteGroups[idx] = !state.muteGroups[idx];
        notify();
      }
    }
  };

  return {
    get: () => state,
    selected: () => getChannel(),
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    actions
  };
}
