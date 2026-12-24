/**
 * midas/m32/state.js – Demo-Zustand der Midas-M32-Konsole.
 */
import { DEMO_CHANNELS, DEMO_SCENES, ROUTING_DEFAULTS } from './config.js';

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
    mainFader: 75,
    currentSceneIndex: 1,
    scenes: DEMO_SCENES.map((s) => ({ ...s })),
    routing: { ...ROUTING_DEFAULTS },
    muteGroups: [false, false, false, false, false, false],
    channels: DEMO_CHANNELS.map((ch) => ({
      ...ch,
      solo: false,
      mute: false,
      phase: false,
      gateOn: false,
      compOn: ch.id === 1 || ch.id === 11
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
    toggleSolo(id) {
      const ch = getChannel(id);
      ch.solo = !ch.solo;
      notify();
    },
    toggleMute(id) {
      const ch = getChannel(id);
      ch.mute = !ch.mute;
      notify();
    },
    togglePhantom() {
      const ch = getChannel();
      ch.phantom = !ch.phantom;
      notify();
    },
    togglePhase() {
      const ch = getChannel();
      ch.phase = !ch.phase;
      notify();
    },
    toggleLowCut() {
      const ch = getChannel();
      ch.lowCut = !ch.lowCut;
      notify();
    },
    toggleGate() {
      const ch = getChannel();
      ch.gateOn = !ch.gateOn;
      notify();
    },
    toggleComp() {
      const ch = getChannel();
      ch.compOn = !ch.compOn;
      notify();
    },
    toggleEq() {
      const ch = getChannel();
      ch.eqOn = !ch.eqOn;
      notify();
    },
    setEqBand(bandId) {
      state.activeEqBand = bandId;
      notify();
    },
    setScreenTab(tabId) {
      state.screenTab = tabId;
      notify();
    },
    setInputLayer(layerId) {
      state.inputLayer = layerId;
      notify();
    },
    setBusLayer(layerId) {
      state.busLayer = layerId;
      notify();
    },
    toggleSendsOnFader() {
      state.sendsOnFader = !state.sendsOnFader;
      notify();
    },
    toggleMainMute() {
      state.mainMuted = !state.mainMuted;
      notify();
    },
    toggleMainSolo() {
      state.mainSolo = !state.mainSolo;
      notify();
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
