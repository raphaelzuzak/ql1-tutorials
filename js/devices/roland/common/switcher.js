/**
 * roland/common/switcher.js – Gemeinsamer Zustand der Roland-Videomischer
 * (V-1HD, V-8HD, VR-120HD). Rein logisch, ohne DOM.
 *
 * Modell: zwei Busse A und B, einer davon ist „on air“ (Program). Die
 * Kreuzschienen-Reihen werden je nach Gerät gelesen:
 *  - 'ab'      Reihe A → Bus A, Reihe B → Bus B (V-1HD, A/B-Modus)
 *  - 'pgmpst'  Reihe PGM → Bus on air, Reihe PST → anderer Bus (V-8HD, Flip-Flop)
 *  - 'single'  eine Reihe legt auf Preset (PST), CUT/AUTO schalten (VR-120HD)
 * Ein Übergang (CUT, AUTO, Video-Fader) tauscht, welcher Bus on air ist.
 */
import { MS_PER_SECOND } from './config.js';

/** Takt der AUTO-Animation (ms). */
const AUTO_TICK_MS = 40;

/**
 * @param {{ mode: 'ab'|'pgmpst'|'single', inputs: number, bus?: { A: number, B: number },
 *           time?: number, effect?: string, extra?: Object }} options
 */
export function createSwitcher({ mode, inputs, bus = { A: 1, B: 2 }, time = 1, effect = 'mix', extra = {} }) {
  const state = {
    mode,
    inputs,
    bus: { ...bus },
    onAir: 'A',
    fader: 0,
    faderRest: 0,
    transition: null,
    effect,
    time,
    fade: 0.5,
    freeze: false,
    ...structuredClone(extra)
  };
  const listeners = new Set();
  let timer = null;

  const other = (side) => (side === 'A' ? 'B' : 'A');
  const emit = (reason = 'change') => listeners.forEach((fn) => fn(api.get(), reason));

  function finishTransition() {
    clearInterval(timer);
    timer = null;
    state.onAir = other(state.onAir);
    state.faderRest = state.onAir === 'A' ? 0 : 1;
    state.fader = state.faderRest;
    state.transition = null;
    emit('transition');
  }

  const actions = {
    /** Kreuzschienen-Taste: row = 'A'|'B'|'pgm'|'pst'. */
    select(row, input) {
      if (input < 1 || input > state.inputs) return;
      let side;
      if (row === 'A' || row === 'B') side = row;
      else if (row === 'pgm') side = state.onAir;
      else side = other(state.onAir);
      state.bus[side] = input;
      emit('select');
    },
    cut() {
      if (state.transition) return;
      state.onAir = other(state.onAir);
      state.faderRest = state.onAir === 'A' ? 0 : 1;
      state.fader = state.faderRest;
      emit('cut');
    },
    auto() {
      if (state.transition) return;
      if (state.effect === 'cut') { actions.cut(); return; }
      const duration = Math.max(state.time * MS_PER_SECOND, AUTO_TICK_MS);
      const started = performance.now();
      const from = state.faderRest;
      state.transition = { progress: 0 };
      emit('transition');
      timer = setInterval(() => {
        const progress = Math.min(1, (performance.now() - started) / duration);
        state.transition = { progress };
        state.fader = from === 0 ? progress : 1 - progress;
        if (progress >= 1) finishTransition(); else emit('tick');
      }, AUTO_TICK_MS);
    },
    /** Video-Fader bewegt (0 = oben/A-Ende … 1). */
    faderMove(value) {
      if (timer) return;
      state.fader = value;
      const progress = Math.abs(value - state.faderRest);
      state.transition = progress > 0 ? { progress } : null;
      if (progress >= 1) finishTransition(); else emit('tick');
    },
    /** Video-Fader losgelassen: über der Hälfte → Übergang abschließen, sonst zurück. */
    faderRelease(value, completeFraction = 0.5) {
      if (timer) return;
      if (Math.abs(value - state.faderRest) >= completeFraction) finishTransition();
      else { state.fader = state.faderRest; state.transition = null; emit('transition'); }
    },
    setEffect(name) { state.effect = name; emit('effect'); },
    setTime(seconds) { state.time = seconds; emit('effect'); },
    /** OUTPUT FADE: 0 = Schwarz, 0,5 = normal, 1 = Weiß. */
    setFade(value) { state.fade = value; emit('fade'); },
    /** Beliebigen Wert setzen (Pfad 'pinp.1.on'). */
    set(path, value) {
      const keys = path.split('.');
      let node = state;
      keys.slice(0, -1).forEach((key) => { node[key] ??= {}; node = node[key]; });
      node[keys.at(-1)] = value;
      emit(path);
    },
    toggle(path) {
      const keys = path.split('.');
      let node = state;
      keys.slice(0, -1).forEach((key) => { node[key] ??= {}; node = node[key]; });
      node[keys.at(-1)] = !node[keys.at(-1)];
      emit(path);
    }
  };

  const api = {
    actions,
    get: () => ({ ...state, program: state.bus[state.onAir], preview: state.bus[other(state.onAir)], offAir: other(state.onAir) }),
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
  };
  return api;
}
