/**
 * l-acoustics/la-network-manager/state.js – Demo-Zustand (ohne DOM).
 * Modus: offline → scanning → online.
 */
import { UNITS, GROUPS, GAIN, SCAN_MS } from './config.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const round1 = (v) => Math.round(v * 10) / 10;

export function createLnmState() {
  const listeners = new Set();
  let scanTimer = null;
  const fresh = () => ({
    mode: 'offline',
    units: UNITS.map((u) => ({ ...u, found: false, muted: [true, true, true, true], gain: 0 })),
    groups: GROUPS.map((g) => ({ ...g, muted: false, gain: 0 })),
    selected: null,
    selectedGroup: null,
    presetMenu: false,
    message: 'Offline – klicke auf „Go Online“, um Geräte im Netzwerk zu suchen.'
  });
  let state = fresh();
  const emit = () => listeners.forEach((fn) => fn(state));
  const set = (patch) => { state = { ...state, ...patch }; emit(); };

  const actions = {
    reset() { clearTimeout(scanTimer); state = fresh(); emit(); },
    goOnline() {
      if (state.mode !== 'offline') { set({ mode: 'offline', units: state.units.map((u) => ({ ...u, found: false })), message: 'Offline – Verbindung getrennt.' }); return; }
      set({ mode: 'scanning', message: 'Suche Geräte im L-NET-Netzwerk …' });
      clearTimeout(scanTimer);
      scanTimer = setTimeout(() => actions.finishScan(), SCAN_MS);
    },
    finishScan() {
      if (state.mode !== 'scanning') return;
      set({ mode: 'online', units: state.units.map((u) => ({ ...u, found: true })), message: `${state.units.length} Geräte gefunden – online.` });
    },
    select(id) { set({ selected: id, selectedGroup: null, presetMenu: false }); },
    selectGroup(id) { set({ selectedGroup: id, selected: null, presetMenu: false }); },
    togglePresetMenu() { if (state.selected) set({ presetMenu: !state.presetMenu }); },
    loadPreset(preset) {
      if (!state.selected) return;
      // Nach dem Laden eines Presets sind die Ausgänge stumm (wie am LA4X, Handbuch S. 33). // UNSICHER: ob LA Network Manager das identisch anzeigt
      set({ units: state.units.map((u) => (u.id === state.selected ? { ...u, preset, muted: [true, true, true, true] } : u)), presetMenu: false, message: `Preset ${preset} geladen.` });
    },
    toggleUnitMute(id, ch) {
      set({ units: state.units.map((u) => (u.id === id ? { ...u, muted: u.muted.map((m, i) => (i === ch ? !m : m)) } : u)) });
    },
    changeUnitGain(id, dir) {
      set({ units: state.units.map((u) => (u.id === id ? { ...u, gain: round1(clamp(u.gain + dir * GAIN.step, GAIN.min, GAIN.max)) } : u)) });
    },
    toggleGroupMute(id) {
      const group = state.groups.find((g) => g.id === id);
      const muted = !group.muted;
      set({
        groups: state.groups.map((g) => (g.id === id ? { ...g, muted } : g)),
        units: state.units.map((u) => (group.units.includes(u.id) ? { ...u, muted: u.muted.map(() => muted) } : u)),
        message: `Gruppe ${group.name} ${muted ? 'stumm' : 'laut'}.`
      });
    },
    changeGroupGain(id, dir) {
      set({ groups: state.groups.map((g) => (g.id === id ? { ...g, gain: round1(clamp(g.gain + dir * GAIN.step, GAIN.min, GAIN.max)) } : g)) });
    },
    /** Tutorial-Zustand setzen (screenParams.view). */
    applyView(view = {}) {
      clearTimeout(scanTimer);
      const base = fresh();
      if (view.mode === 'online' || view.mode === 'scanning') {
        base.mode = view.mode;
        base.units = base.units.map((u) => ({ ...u, found: view.mode === 'online' }));
        base.message = view.mode === 'online' ? `${base.units.length} Geräte gefunden – online.` : 'Suche Geräte im L-NET-Netzwerk …';
      }
      if (view.selected) base.selected = view.selected;
      if (view.selectedGroup) base.selectedGroup = view.selectedGroup;
      if (view.presetMenu) base.presetMenu = true;
      if (view.presets) base.units = base.units.map((u) => (view.presets[u.id] ? { ...u, preset: view.presets[u.id] } : u));
      if (view.unmuted) base.units = base.units.map((u) => (view.unmuted[u.id] ? { ...u, muted: u.muted.map((m, i) => !view.unmuted[u.id].includes(i + 1)) } : u));
      if (view.gains) base.units = base.units.map((u) => (view.gains[u.id] != null ? { ...u, gain: view.gains[u.id] } : u));
      if (view.groupMuted) base.groups = base.groups.map((g) => ({ ...g, muted: view.groupMuted.includes(g.id) }));
      if (view.groupGains) base.groups = base.groups.map((g) => (view.groupGains[g.id] != null ? { ...g, gain: view.groupGains[g.id] } : g));
      state = base;
      emit();
    }
  };
  return { get: () => state, actions, onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); } };
}
