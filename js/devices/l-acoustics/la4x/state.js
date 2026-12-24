/**
 * l-acoustics/la4x/state.js – Demo-Zustand des LA4X (ohne DOM).
 *
 * Bildschirme (screen):
 *   off · boot · main · menu · load-user · load-factory · confirm ·
 *   preset-params · confirm-reset · gain-quick · mute-info · input-info · locked-info
 */
import { FACTORY_PRESETS, MAIN_MENU, PRESET_PARAMS, INPUT_SELECTIONS, GAIN, INITIAL, TIMING, MODEL } from './config.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mod = (value, n) => ((value % n) + n) % n;

export function presetByMemory(memory) {
  return FACTORY_PRESETS.find((preset) => preset.memory === memory) ?? FACTORY_PRESETS[0];
}

function outputsFor(preset, allMuted) {
  return preset.outputs.map(([type, input]) => ({ type, input, muted: allMuted, gain: GAIN.initial }));
}

export function createLa4xState() {
  const listeners = new Set();
  let bootTimer = null;
  let muteTimer = null;

  const fresh = () => {
    const preset = presetByMemory(INITIAL.presetMemory);
    return {
      power: 'off',
      screen: 'off',
      presetMemory: preset.memory,
      outputs: outputsFor(preset, INITIAL.allMuted),
      menuIndex: 0,
      paramIndex: 0,
      listIndex: 0,
      pendingMemory: null,
      heldOut: null,          // 1–4, solange eine OUT-Taste für Gain/Parameter gehalten wird
      quickGainOuts: [],      // Ausgänge, deren Gain im Schnellzugriff angezeigt wird
      locked: false
    };
  };
  let state = fresh();

  const emit = () => listeners.forEach((fn) => fn(state));
  const clearTimers = () => { clearTimeout(bootTimer); clearTimeout(muteTimer); bootTimer = muteTimer = null; };

  function set(patch) { state = { ...state, ...patch }; emit(); }

  function showMain() {
    clearTimeout(muteTimer);
    set({ screen: 'main', heldOut: null });
  }

  const actions = {
    /** Kompletter Neustart: Gerät aus (Tutorial-Szenario „off“). */
    resetOff() { clearTimers(); state = fresh(); emit(); },
    /** Gerät eingeschaltet, Hauptbildschirm (Tutorial-Szenario „on“). */
    resetOn() { clearTimers(); state = { ...fresh(), power: 'on', screen: 'main' }; emit(); },

    power() {
      if (state.power === 'off') {
        set({ power: 'boot', screen: 'boot' });
        bootTimer = setTimeout(() => { if (state.power === 'boot') set({ power: 'on', screen: 'main' }); }, TIMING.bootMs);
      } else {
        clearTimers();
        state = { ...fresh() };
        emit();
      }
    },
    /** Startsequenz sofort beenden (für Tutorial-Schritte). */
    finishBoot() { if (state.power !== 'on') { clearTimers(); set({ power: 'on', screen: 'main' }); } },

    /** Encoder drücken. */
    encoderPress() {
      if (state.power !== 'on') return;
      switch (state.screen) {
        case 'main': set({ screen: 'menu', menuIndex: 0 }); break;
        case 'menu': actions.ok(); break;
        case 'load-factory': actions.ok(); break;
        case 'confirm': actions.ok(); break;
        case 'confirm-reset': actions.ok(); break;
        default: break;
      }
    },

    ok() {
      if (state.power !== 'on') return;
      switch (state.screen) {
        case 'menu': {
          const item = MAIN_MENU[state.menuIndex];
          if (item.id === 'load-factory') {
            const index = Math.max(0, FACTORY_PRESETS.findIndex((preset) => preset.memory === state.presetMemory));
            set({ screen: 'load-factory', listIndex: index });
          } else if (item.id === 'load-user') {
            set({ screen: 'load-user' });
          } else if (item.id === 'preset-params') {
            set({ screen: 'preset-params', paramIndex: 0 });
          }
          // Übrige Menüpunkte sind im ersten Stand nicht ausgebaut.
          break;
        }
        case 'load-factory': set({ screen: 'confirm', pendingMemory: FACTORY_PRESETS[state.listIndex].memory }); break;
        case 'confirm': actions.loadPreset(state.pendingMemory); break;
        case 'preset-params':
          if (PRESET_PARAMS[state.paramIndex].id === 'reset') set({ screen: 'confirm-reset' });
          break;
        case 'confirm-reset': {
          const preset = presetByMemory(state.presetMemory);
          set({ outputs: outputsFor(preset, true), screen: 'main' });
          break;
        }
        default: break;
      }
    },

    esc() {
      if (state.power !== 'on') return;
      switch (state.screen) {
        case 'menu': showMain(); break;
        case 'load-factory': case 'load-user': set({ screen: 'menu' }); break;
        case 'confirm': set({ screen: 'load-factory' }); break;
        case 'preset-params': set({ screen: 'menu' }); break;
        case 'confirm-reset': set({ screen: 'preset-params' }); break;
        default: break;
      }
    },

    /** Encoder drehen: direction +1 (rechts/im Uhrzeigersinn) oder −1; coarse = gedrückt drehen. */
    turn(direction, coarse = false) {
      if (state.power !== 'on' || !direction) return;
      const step = direction > 0 ? 1 : -1;
      switch (state.screen) {
        case 'menu': set({ menuIndex: clamp(state.menuIndex + step, 0, MAIN_MENU.length - 1) }); break; // je Seite 2 Einträge, letzter Eintrag OPTIONS
        case 'load-factory': set({ listIndex: mod(state.listIndex + step, FACTORY_PRESETS.length) }); break;
        case 'preset-params': set({ paramIndex: clamp(state.paramIndex + step, 0, PRESET_PARAMS.length - 2) }); break;
        case 'gain-quick': {
          const delta = (coarse ? GAIN.coarseStep : GAIN.step) * step;
          set({ outputs: state.outputs.map((out, i) => (state.quickGainOuts.includes(i + 1) ? { ...out, gain: Math.round(clamp(out.gain + delta, GAIN.min, GAIN.max) * 10) / 10 } : out)) });
          break;
        }
                default: break;
      }
      if (state.heldOut && state.screen === 'preset-params') actions.editHeld(step, coarse);
    },

    /** Gehaltene OUT-Taste + Encoder: Wert des gewählten Preset-Parameters ändern. */
    editHeld(step, coarse) {
      const param = PRESET_PARAMS[state.paramIndex].id;
      const target = state.heldOut;
      const outputs = state.outputs.map((out, i) => {
        if (i + 1 !== target) return out;
        if (param === 'gain') {
          const delta = (coarse ? GAIN.coarseStep : GAIN.step) * step;
          return { ...out, gain: Math.round(clamp(out.gain + delta, GAIN.min, GAIN.max) * 10) / 10 };
        }
        if (param === 'input-selection') {
          return { ...out, input: INPUT_SELECTIONS[mod(INPUT_SELECTIONS.indexOf(out.input) + step, INPUT_SELECTIONS.length)] };
        }
        return out;
      });
      set({ outputs });
    },

    /** Kurzer Druck auf OUT n (< 0,3 s): stumm / laut schalten. */
    outShort(n) {
      if (state.power !== 'on') return;
      if (!['main', 'mute-info'].includes(state.screen)) return;
      clearTimeout(muteTimer);
      const outputs = state.outputs.map((out, i) => (i + 1 === n ? { ...out, muted: !out.muted } : out));
      set({ outputs, screen: 'mute-info' });
      muteTimer = setTimeout(() => { if (state.screen === 'mute-info') set({ screen: 'main' }); }, TIMING.muteInfoMs);
    },

    /** OUT n gedrückt halten. */
    outHoldStart(n) {
      if (state.power !== 'on') return false;
      if (state.screen === 'main' || state.screen === 'mute-info' || state.screen === 'gain-quick') {
        clearTimeout(muteTimer);
        // Schnellzugriff Gain: alle Ausgänge, die einen Eingang mit OUT n gemeinsam haben (Handbuch S. 33).
        const inputsOf = (out) => {
          const sel = out.input;
          if (sel === 'X') return ['A', 'B', 'C', 'D'];
          if (sel.endsWith('+') || sel.endsWith('-')) return sel[0] === 'A' ? ['A', 'B'] : ['C', 'D'];
          return [sel];
        };
        const mine = inputsOf(state.outputs[n - 1]);
        const quick = state.outputs.map((out, i) => (inputsOf(out).some((x) => mine.includes(x)) ? i + 1 : null)).filter(Boolean);
        set({ screen: 'gain-quick', heldOut: n, quickGainOuts: quick });
        return true;
      }
      if (state.screen === 'preset-params') {
        set({ heldOut: n });
        return true;
      }
      return false;
    },

    outHoldEnd() {
      if (state.heldOut == null) return;
      if (state.screen === 'gain-quick') set({ screen: 'main', heldOut: null });
      else set({ heldOut: null });
    },

    /** ESC oder OK gedrückt halten: Eingangs-/Gruppeninfo. */
    infoStart() {
      if (state.power === 'on' && ['main', 'mute-info'].includes(state.screen)) { clearTimeout(muteTimer); set({ screen: 'input-info' }); }
    },
    infoEnd() { if (state.screen === 'input-info') set({ screen: 'main' }); },

    loadPreset(memory) {
      const preset = presetByMemory(memory);
      // Nach dem Laden eines Werks-Presets sind alle Ausgänge stumm (Handbuch S. 33).
      set({ presetMemory: preset.memory, outputs: outputsFor(preset, true), screen: 'main', pendingMemory: null });
    },

    /**
     * Tutorial-Zustand setzen. `view` beschreibt den Bildschirm, damit das Ziel
     * jedes Schritts existiert, auch wenn „Weiter“ statt der Aktion gedrückt wurde.
     */
    applyView(view = {}) {
      clearTimers();
      const base = view.power === 'off' ? fresh() : { ...fresh(), power: 'on', screen: 'main' };
      if (view.power === 'boot') Object.assign(base, { power: 'boot', screen: 'boot' });
      const preset = presetByMemory(view.preset ?? INITIAL.presetMemory);
      base.presetMemory = preset.memory;
      base.outputs = outputsFor(preset, true);
      if (view.inputs) base.outputs = base.outputs.map((out, i) => ({ ...out, input: view.inputs[i] ?? out.input }));
      if (view.gains) base.outputs = base.outputs.map((out, i) => ({ ...out, gain: view.gains[i] ?? out.gain }));
      if (view.unmuted) base.outputs = base.outputs.map((out, i) => ({ ...out, muted: !view.unmuted.includes(i + 1) }));
      if (view.screen && base.power === 'on') base.screen = view.screen;
      if (view.menu) base.menuIndex = Math.max(0, MAIN_MENU.findIndex((item) => item.id === view.menu));
      if (view.param) base.paramIndex = Math.max(0, PRESET_PARAMS.findIndex((item) => item.id === view.param));
      if (view.listPreset) base.listIndex = Math.max(0, FACTORY_PRESETS.findIndex((item) => item.memory === view.listPreset));
      if (view.pending) base.pendingMemory = view.pending;
      if (view.heldOut) {
        base.heldOut = view.heldOut;
        if (base.screen === 'gain-quick') {
          base.quickGainOuts = base.outputs.map((_, i) => i + 1); // ANNAHME: Anzeige aller Ausgänge, wenn alle denselben Eingang teilen (K2: alle IN A)
        }
      }
      state = base;
      emit();
      if (state.power === 'boot') bootTimer = setTimeout(() => { if (state.power === 'boot') set({ power: 'on', screen: 'main' }); }, TIMING.bootMs);
    }
  };

  return {
    get: () => state,
    actions,
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    outputCount: MODEL.outputs
  };
}
