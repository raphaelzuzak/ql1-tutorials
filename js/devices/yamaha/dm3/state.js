/**
 * yamaha/dm3/state.js – Reaktiver Demo-Zustand der Yamaha DM3.
 */
import { DM_EQ_BANDS } from '../dm-common/config.js';
import { DM3_CHANNELS, DM3_MASTER, DM3_INITIAL_SCENES } from './config.js';

function cloneInitial() {
  return {
    selectedCh: 6, // Vox Lead als praxisnahes Startbeispiel
    activeBank: 'ch1-8',
    activeTab: 'home',
    sofActive: false,
    eqBandIndex: 2, // HI-MID
    tntTarget: 'gain', // 'gain' | 'hpf' | 'eq-gain' | 'eq-freq'
    selectedScene: 4,
    activeScene: 1,
    danteDevice: 'Tio1608-D2',
    phonesLevel: 65,
    channels: DM3_CHANNELS.map((ch) => ({
      ...ch,
      on: true,
      cue: false,
      eqOn: true,
      eq: DM_EQ_BANDS.map((b) => ({ id: b.id, label: b.label, freq: b.defaultFreq, gain: b.defaultGain, q: b.defaultQ }))
    })),
    master: { ...DM3_MASTER, on: true, cue: false },
    scenes: DM3_INITIAL_SCENES.map((s) => ({ ...s })),
    dantePatch: { 1: 1, 2: 2, 3: 3, 4: 4 }
  };
}

export function createDm3State() {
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
    setTntTarget(target) { state.tntTarget = target; emit(); },
    toggleSof() { state.sofActive = !state.sofActive; emit(); },
    toggleOn(id) {
      const item = id === 'st' ? state.master : state.channels.find((c) => String(c.id) === String(id));
      if (item) { item.on = !item.on; emit(); }
    },
    toggleCue(id) {
      const item = id === 'st' ? state.master : state.channels.find((c) => String(c.id) === String(id));
      if (item) { item.cue = !item.cue; emit(); }
    },
    setFader(id, pct) {
      const item = id === 'st' ? state.master : state.channels.find((c) => String(c.id) === String(id));
      if (item) { item.fader = pct; emit(); }
    },
    adjustGain(delta) {
      const ch = getCh();
      state.tntTarget = 'gain';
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
      state.tntTarget = 'hpf';
      ch.hpfOn = !ch.hpfOn;
      emit();
    },
    adjustHpfFreq(delta) {
      const ch = getCh();
      state.tntTarget = 'hpf';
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
      state.tntTarget = 'eq-gain';
      emit();
    },
    adjustEqBand(field, delta) {
      const ch = getCh();
      const band = ch.eq[state.eqBandIndex];
      if (!band) return;
      state.tntTarget = field === 'freq' ? 'eq-freq' : 'eq-gain';
      if (field === 'gain') band.gain = Math.max(-18, Math.min(18, Number((band.gain + delta).toFixed(1))));
      if (field === 'freq') band.freq = Math.max(20, Math.min(20000, Math.round(band.freq * (delta > 0 ? 1.15 : 0.87))));
      emit();
    },
    turnTnt() {
      if (state.tntTarget === 'hpf') { actions.adjustHpfFreq(10); return; }
      if (state.tntTarget === 'eq-gain') { actions.adjustEqBand('gain', 1.5); return; }
      if (state.tntTarget === 'eq-freq') { actions.adjustEqBand('freq', 1); return; }
      actions.adjustGain(2);
    },
    turnPhones() {
      state.phonesLevel = state.phonesLevel >= 90 ? 40 : state.phonesLevel + 10;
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
    setDantePatch(chId, tioCh) {
      state.dantePatch[Number(chId)] = Number(tioCh);
      const ch = getCh(chId);
      if (ch) ch.source = `Dante ${tioCh} (Tio ${tioCh})`;
      emit();
    }
  };

  const getTntReadout = () => {
    const ch = getCh();
    const band = ch.eq[state.eqBandIndex] ?? ch.eq[0];
    if (state.tntTarget === 'hpf') return `HPF: ${ch.hpfFreq} Hz`;
    if (state.tntTarget === 'eq-gain') return `${band.label}: ${band.gain >= 0 ? '+' : ''}${band.gain.toFixed(1)} dB`;
    if (state.tntTarget === 'eq-freq') return `${band.label}: ${band.freq >= 1000 ? `${(band.freq / 1000).toFixed(1)} kHz` : `${band.freq} Hz`}`;
    return `HA GAIN: ${ch.gain > 0 ? '+' : ''}${ch.gain} dB`;
  };

  return {
    get: () => state,
    getSelectedChannel: () => getCh(),
    getTntReadout,
    actions,
    onChange: (fn) => { listeners.add(fn); return () => listeners.delete(fn); }
  };
}
