/**
 * logic-pro/state.js – Demo-Projekt (Spuren, Aux-Kanäle, Plugins, Sends,
 * Transport) und Oberflächenzustand (Mixer an/aus, gewählte Spur).
 */
import { AUTOMATION, PLUGIN_WINDOW, DEMO_TRACKS, DEFAULT_SELECTED, NEW_TRACK_COLOR, LEVELS, TRANSPORT, PLUGIN_MENU } from './config.js';

const PLUGIN_LABELS = Object.fromEntries(PLUGIN_MENU.categories.flatMap((cat) => cat.plugins.map((p) => [p.key, p.label])));
export const pluginLabel = (key) => PLUGIN_LABELS[key] ?? key;
export const formatDb = (db) => (db <= LEVELS.minDb ? '−∞' : `${db > 0 ? '+' : db < 0 ? '−' : ''}${Math.abs(db).toFixed(1)}`);

function defaultTracks() {
  return DEMO_TRACKS.map((track, index) => ({
    id: index + 1, name: track.name, type: track.type, input: track.input, output: 'Stereo Out', color: track.color,
    regions: track.regions.map(([start, length]) => ({ start, length })),
    automation: { parameter: AUTOMATION.defaultParameter, points: [] },
    fx: [], sends: [], volume: 0, pan: 0, mute: false, solo: false, rec: false, inputMonitor: false
  }));
}

export function createLogicState() {
  const listeners = new Set();
  const state = {
    tracks: defaultTracks(),
    auxes: [],
    selected: DEFAULT_SELECTED,
    ui: { mixer: false, inspector: true, playing: false, recording: false, cycle: false, metronome: false, position: 0, library: false, browser: false, menu: null, automation: false, editors: false },
    stereoOut: { id: "out", volume: 0, fx: [] },
    pluginKnobs: {}
  };
  let timer = null;
  let startedAt = 0;
  let startPos = 0;
  const emit = () => listeners.forEach((listener) => listener(state));
  const msPerBar = () => (TRANSPORT.msPerMinute / TRANSPORT.tempoBpm) * TRANSPORT.beatsPerBar;

  const track = (id) => state.tracks.find((t) => t.id === Number(id));
  const aux = (bus) => state.auxes.find((a) => a.bus === Number(bus));
  /** Strip-Objekt: 'track' (gewählte Spur), 'aux' (Ziel der ersten Send) oder 'aux<n>'. */
  function strip(ref) {
    if (ref === 'track') return track(state.selected);
    if (ref === 'aux') return aux(track(state.selected)?.sends[0]?.bus) ?? null;
    if (ref === 'out') return state.stereoOut;
    if (String(ref).startsWith('aux')) return aux(String(ref).slice(3));
    return track(ref);
  }

  function stopTimer() { clearInterval(timer); timer = null; }

  const actions = {
    select(id) { if (state.selected !== Number(id) && track(id)) { state.selected = Number(id); emit(); } },
    addTrack(type, input) {
      const id = Math.max(...state.tracks.map((t) => t.id)) + 1;
      const label = type === 'audio' ? 'Audio' : type === 'drummer' ? 'Drummer' : type === 'midi' ? 'MIDI' : 'Inst';
      state.tracks.push({ id, name: `${label} ${id}`, type, input: type === 'audio' ? input : '–', output: 'Stereo Out', color: NEW_TRACK_COLOR, regions: [], automation: { parameter: AUTOMATION.defaultParameter, points: [] }, fx: [], sends: [], volume: 0, pan: 0, mute: false, solo: false, rec: false, inputMonitor: false });
      state.selected = id;
      emit();
      return id;
    },
    toggleStripFlag(ref, flag) { const s = strip(ref); if (s && flag in s) { s[flag] = !s[flag]; emit(); } },
    toggleTrackFlag(id, flag) { const t = track(id); if (t) { t[flag] = !t[flag]; emit(); } },
    setTrackFlag(id, flag, value) { const t = track(id); if (t && t[flag] !== value) { t[flag] = value; emit(); } },
    insertPlugin(ref, slot, plugin) {
      const target = strip(ref);
      if (!target) return;
      const index = Math.min(Number(slot) - 1, target.fx.length);
      if (target.fx[index] === plugin) return;
      target.fx[index] = plugin;
      emit();
    },
    removePlugin(ref, slot) { const target = strip(ref); if (target) { target.fx.splice(Number(slot) - 1, 1); emit(); } },
    /** Send auf Bus anlegen; legt den Aux-Kanal automatisch an (wie Logic). */
    setSend(id, slot, bus) {
      const t = track(id);
      if (!t) return;
      const index = Math.min(Number(slot) - 1, t.sends.length);
      if (t.sends[index]?.bus === Number(bus)) return;
      t.sends[index] = { bus: Number(bus), level: t.sends[index]?.level ?? LEVELS.newSendDb };
      if (!aux(bus)) state.auxes.push({ id: `aux${bus}`, bus: Number(bus), name: `Aux ${bus}`, input: `Bus ${bus}`, output: 'Stereo Out', fx: [], sends: [], volume: 0, pan: 0, mute: false, solo: false });
      emit();
    },
    setSendLevel(id, slot, db) {
      const send = track(id)?.sends[Number(slot) - 1];
      if (!send) return;
      const value = Math.max(LEVELS.minDb, Math.min(LEVELS.maxDb, Number(db)));
      if (send.level === value) return;
      send.level = value;
      emit();
    },
    setVolume(ref, db) { const target = strip(ref); if (target) { target.volume = Math.max(LEVELS.minDb, Math.min(LEVELS.maxDb, db)); emit(); } },
    setPan(ref, value) { const target = strip(ref); if (target) { target.pan = Math.round(Math.max(LEVELS.panMin, Math.min(LEVELS.panMax, value))); emit(); } },
    /** Regler im Plugin-Fenster (0…100), Schlüssel Spur/Strip + Plugin. */
    pluginKnob(ref, plugin, index) {
      const target = strip(ref);
      const key = `${target?.id ?? ref}:${plugin}`;
      return state.pluginKnobs[key]?.[index] ?? PLUGIN_WINDOW.defaults[plugin]?.[index] ?? PLUGIN_WINDOW.defaultValue;
    },
    setPluginKnob(ref, plugin, index, value) {
      const target = strip(ref);
      const key = `${target?.id ?? ref}:${plugin}`;
      const names = PLUGIN_WINDOW.controls[plugin] ?? PLUGIN_WINDOW.controls.default;
      const list = state.pluginKnobs[key] ?? names.map((_, i) => PLUGIN_WINDOW.defaults[plugin]?.[i] ?? PLUGIN_WINDOW.defaultValue);
      list[index] = Math.round(Math.max(0, Math.min(100, value)));
      state.pluginKnobs[key] = list;
      emit();
    },
    setInput(id, input) { const t = track(id); if (t && t.input !== input) { t.input = input; emit(); } },
    setAutomation(on) { if (state.ui.automation !== on) { state.ui.automation = on; emit(); } },
    setAutomationParameter(id, parameter) { const t = track(id); if (t && t.automation.parameter !== parameter) { t.automation.parameter = parameter; emit(); } },
    /** Automationspunkt setzen; ein Punkt an derselben Stelle (Takt) wird ersetzt. */
    addAutomationPoint(id, bar, value) {
      const t = track(id);
      if (!t) return;
      const points = t.automation.points.filter((p) => Math.abs(p.bar - bar) > 0.01);
      points.push({ bar, value });
      points.sort((a, b) => a.bar - b.bar);
      t.automation.points = points;
      emit();
    },
    setMixer(on) { if (state.ui.mixer !== on) { state.ui.mixer = on; emit(); } },
    /** Menüleiste: Menü key öffnen/schließen, null = alle zu. */
    setMenu(key) { if (state.ui.menu !== key) { state.ui.menu = key; emit(); } },
    toggleUi(flag) { state.ui[flag] = !state.ui[flag]; emit(); },
    /** Library-Patch antippen: zeigt den Namen an der gewählten Spur (schematisch). */
    setPatch(name) { const t = track(state.selected); if (t && t.patch !== name) { t.patch = name; emit(); } },
    play({ record = false } = {}) {
      if (state.ui.playing) { if (record && !state.ui.recording) { state.ui.recording = true; emit(); } return; }
      state.ui.playing = true;
      state.ui.recording = record;
      startedAt = performance.now();
      startPos = state.ui.position;
      timer = setInterval(() => {
        state.ui.position = (startPos + (performance.now() - startedAt) / msPerBar()) % TRANSPORT.bars;
        emit();
      }, TRANSPORT.tickMs);
      emit();
    },
    stop() {
      if (state.ui.playing && state.ui.recording) {
        const armed = state.tracks.filter((t) => t.rec && t.type === 'audio');
        const start = Math.floor(startPos) + 1;
        const length = Math.max(1, Math.ceil(state.ui.position - startPos));
        armed.forEach((t) => t.regions.push({ start, length, recorded: true }));
      }
      stopTimer();
      if (!state.ui.playing) state.ui.position = 0;
      state.ui.playing = false;
      state.ui.recording = false;
      emit();
    },
    rewind() { state.ui.position = Math.max(0, Math.floor(state.ui.position) - 1); emit(); },
    forward() { state.ui.position = Math.min(TRANSPORT.bars - 1, Math.floor(state.ui.position) + 1); emit(); },
    reset() {
      stopTimer();
      state.tracks = defaultTracks();
      state.auxes = [];
      state.selected = DEFAULT_SELECTED;
      state.stereoOut = { id: "out", volume: 0, fx: [] };
      state.pluginKnobs = {};
      Object.assign(state.ui, { mixer: false, inspector: true, playing: false, recording: false, cycle: false, position: 0, library: false, browser: false, menu: null, automation: false, editors: false });
      emit();
    }
  };

  return { get: () => state, actions, track, aux, strip, onChange(listener) { listeners.add(listener); return () => listeners.delete(listener); } };
}
