/**
 * soundbase/state.js – Demo-Projekt (Funkkanäle, Koordination, Übertragung)
 * und Oberflächenzustand (App, Ansicht).
 */
import { DEMO_CHANNELS, MODELS, DEMO_FREQUENCIES } from './config.js';

const model = (key) => MODELS.find((m) => m.key === key);

function defaultChannels() {
  return DEMO_CHANNELS.map((c, i) => ({ id: i + 1, name: c.name, model: c.model, freq: null, status: 'new' }));
}

export function createSoundbaseState() {
  const listeners = new Set();
  const state = { channels: defaultChannels(), app: 'coord', view: 'inventory', discovered: false, added: [] };
  const emit = () => listeners.forEach((listener) => listener(state));
  const actions = {
    setApp(key) { if (state.app !== key) { state.app = key; emit(); } },
    setView(key) { if (state.view !== key) { state.view = key; emit(); } },
    addDevice(key) {
      const m = model(key);
      if (!m) return;
      const start = state.channels.length;
      for (let i = 0; i < m.channels; i++) state.channels.push({ id: start + i + 1, name: `${m.prefix} ${start + i + 1}`, model: key, freq: null, status: 'new' });
      state.added.push(key);
      emit();
    },
    coordinate() {
      state.channels.forEach((c, i) => { c.freq = DEMO_FREQUENCIES[i] ?? null; c.status = c.freq ? 'coordinated' : 'new'; });
      emit();
    },
    discover() { if (!state.discovered) { state.discovered = true; emit(); } },
    deploy() {
      state.discovered = true;
      state.channels.forEach((c) => { if (c.freq) c.status = 'deployed'; });
      emit();
    },
    reset() { Object.assign(state, { channels: defaultChannels(), app: 'coord', view: 'inventory', discovered: false, added: [] }); emit(); }
  };
  return { get: () => state, actions, model, onChange(listener) { listeners.add(listener); return () => listeners.delete(listener); } };
}
