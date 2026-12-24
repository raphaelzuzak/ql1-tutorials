/**
 * yamaha/dm7/state.js – Reaktiver Demo-Zustand der Yamaha DM7.
 */
import { DM_EQ_BANDS } from '../dm-common/config.js';
import { DM7_CHANNELS, DM7_MASTERS, DM7_INITIAL_SCENES } from './config.js';

function cloneInitial() {
  return {
    selectedCh: 1,
    activeBank: 'ch1-12',
    activeTab: 'ch-view',
    sofActive: false,
    eqBandIndex: 2, // HI-MID
    selectedScene: 4,
    activeScene: 1,
    danteDevice: 'Rio3224-D2',
    channels: DM7_CHANNELS.map((ch) => ({
      ...ch,
      on: true,
      cue: false,
      eqOn: true,
      eq: DM_EQ_BANDS.map((b) => ({ id: b.id, label: b.label, freq: b.defaultFreq, gain: b.defaultGain, q: b.defaultQ }))
    })),
    masters: DM7_MASTERS.map((m) => ({ ...m, on: true, cue: false })),
    scenes: DM7_INITIAL_SCENES.map((s) => ({ ...s })),
    dantePatch: { 1: 1, 2: 2, 3: 3, 4: 4 } // CH -> Rio Ch
  };
}

export function createDm7State() {
  let state = cloneInitial();
  const listeners = new Set();
  const emit = () => listeners.forEach((fn) => fn(state));

  const getCh = (id = state.selectedCh) => state.channels.find((c) => c.id === Number(id)) ?? state.channels[0];

  const actions = {
    reset() { state = cloneInitial(); emit(); },
    selectChannel(id) {
      const ch = state.channels.find((c) => c.id === Number(id));
      if (!ch) return;
      state.selectedCh = ch.id;
      emit();
    },
    setBank(bankId) { state.activeBank = bankId; emit(); },
    setTab(tabId) { state.activeTab = tabId; emit(); },
    toggleSof() { state.sofActive = !state.sofActive; emit(); },
    toggleOn(id) {
      const item = state.channels.find((c) => String(c.id) === String(id)) ?? state.masters.find((m) => m.id === id);
      if (item) { item.on = !item.on; emit(); }
    },
    toggleCue(id) {
      const item = state.channels.find((c) => String(c.id) === String(id)) ?? state.masters.find((m) => m.id === id);
      if (item) { item.cue = !item.cue; emit(); }
    },
    setFader(id, pct) {
      const item = state.channels.find((c) => String(c.id) === String(id)) ?? state.masters.find((m) => m.id === id);
      if (item) { item.fader = pct; emit(); }
    },
    adjustGain(delta) {
      const ch = getCh();
      ch.gain = Math.max(-6, Math.min(66, ch.gain + delta));
      emit();
    },
    togglePhantom() {
      const ch = getCh();
      ch.phantom = !ch.phantom;
      emit();
    },
    toggleHpf() {
      const ch = getCh();
      ch.hpfOn = !ch.hpfOn;
      emit();
    },
    adjustHpfFreq(delta) {
      const ch = getCh();
      ch.hpfFreq = Math.max(20, Math.min(600, ch.hpfFreq + delta));
      emit();
    },
    toggleEq() {
      const ch = getCh();
      ch.eqOn = !ch.eqOn;
      emit();
    },
    selectEqBand(index) {
      state.eqBandIndex = Math.max(0, Math.min(3, Number(index)));
      emit();
    },
    adjustEqBand(field, delta) {
      const ch = getCh();
      const band = ch.eq[state.eqBandIndex];
      if (!band) return;
      if (field === 'gain') band.gain = Math.max(-18, Math.min(18, Number((band.gain + delta).toFixed(1))));
      if (field === 'freq') band.freq = Math.max(20, Math.min(20000, Math.round(band.freq * (delta > 0 ? 1.15 : 0.87))));
      if (field === 'q') band.q = Math.max(0.3, Math.min(10, Number((band.q + delta).toFixed(1))));
      emit();
    },
    selectScene(num) {
      state.selectedScene = Number(num);
      emit();
    },
    storeScene(num = state.selectedScene, title = 'Show-Stand gespeichert') {
      const slot = state.scenes.find((s) => s.num === Number(num));
      if (slot) {
        slot.title = title;
        slot.note = 'Gespeichert';
        state.activeScene = slot.num;
        emit();
      }
    },
    recallScene(num = state.selectedScene) {
      state.activeScene = Number(num);
      emit();
    },
    setDantePatch(chId, rioCh) {
      state.dantePatch[Number(chId)] = Number(rioCh);
      const ch = getCh(chId);
      if (ch) ch.danteIn = `Dante ${rioCh} (Rio ${rioCh})`;
      emit();
    }
  };

  return {
    get: () => state,
    getSelectedChannel: () => getCh(),
    actions,
    onChange: (fn) => { listeners.add(fn); return () => listeners.delete(fn); }
  };
}
