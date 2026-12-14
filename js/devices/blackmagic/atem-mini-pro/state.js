/**
 * atem-mini-pro/state.js – Zustand und Logik der Videoregie (Simulation).
 *
 * Bildet den Program/Preview-Modus nach (Handbuch „Switching your
 * Production“, „Program Preview“): Eingangstaste → Preview (grün), CUT
 * schaltet sofort, AUTO mit der gewählten Übergangsart und -dauer; während
 * des Übergangs leuchten beide Eingänge rot. FTB blendet das Programmbild
 * auf Schwarz. REC/STOP nimmt auf USB-Disk auf, ON AIR/OFF streamt.
 */
import { INPUTS, AUDIO, MIDDLE, EFFECTS, OUTPUTS, SIMULATION } from './config.js';
import { clamp } from '../../../dom.js';

/** Kanal-IDs der Audio-Spalten (MIC 1, MIC 2, Eingänge 1–4). */
export const AUDIO_CHANNELS = [
  ...AUDIO.mics.map((mic) => mic.id),
  ...Array.from({ length: INPUTS.count }, (_, index) => `in${index + 1}`)
];

export function createSwitcherState() {
  const listeners = new Set();
  const audio = Object.fromEntries(AUDIO_CHANNELS.map((id) => [id, {
    mode: id.startsWith('mic') ? AUDIO.defaultMode[id] : AUDIO.defaultMode.input,
    levelDb: AUDIO.level.defaultDb
  }]));
  const state = {
    program: INPUTS.program,
    preview: INPUTS.preview,
    /** Laufender AUTO-Übergang oder null: { from, to, durationMs }. */
    transition: null,
    effect: EFFECTS.defaultKey,
    duration: MIDDLE.duration.defaultValue,
    ftb: false,
    pip: false,
    pipPosition: MIDDLE.pip.defaultPosition,
    key: false,
    still: false,
    disk: OUTPUTS.disk.keys[0].key,
    recording: false,
    recordSeconds: 0,
    streaming: false,
    videoOut: OUTPUTS.videoOut.defaultKey,
    /** Zuletzt bedienter Audiokanal (für die dB-Anzeige im Multiview). */
    lastAudio: null,
    audio
  };
  let transitionTimer = null;
  let recordTimer = null;

  /** @param {string} [reason] 'tick' = nur Aufnahmezeit geändert */
  const emit = (reason = 'change') => listeners.forEach((listener) => listener(state, reason));

  function finishTransition() {
    if (!state.transition) return;
    const { from, to } = state.transition;
    state.still = false;
    state.program = to;
    state.preview = from;
    state.transition = null;
    emit();
  }

  const actions = {
    /** Program/Preview-Modus: Eingangstaste legt die Quelle auf Preview. */
    pressInput(number) {
      if (state.transition) return;
      state.preview = number;
      emit();
    },
    cut() {
      if (state.transition) finishTransition();
      state.still = false;
      [state.program, state.preview] = [state.preview, state.program];
      emit();
    },
    auto() {
      if (state.transition) return;
      const durationMs = state.duration * SIMULATION.msPerSecond;
      state.transition = { from: state.program, to: state.preview, durationMs };
      emit();
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(finishTransition, durationMs);
    },
    setEffect(key) { state.effect = key; emit(); },
    setDuration(value) { state.duration = value; emit(); },
    toggleFtb() { state.ftb = !state.ftb; emit(); },
    setPip(on) { state.pip = on; emit(); },
    /** Positionstaste: schaltet das Bild-in-Bild ein und setzt die Ecke (Handbuch: Positionstaste). */
    setPipPosition(position) { state.pip = true; state.pipPosition = position; emit(); },
    setKey(on) { state.key = on; emit(); },
    toggleStill() { state.still = !state.still; emit(); },
    setDisk(key) { state.disk = key; emit(); },
    record() {
      if (state.recording) return;
      state.recording = true;
      state.recordSeconds = 0;
      emit();
      clearInterval(recordTimer);
      recordTimer = setInterval(() => { state.recordSeconds += 1; emit('tick'); }, SIMULATION.recordTickMs);
    },
    stopRecord() {
      state.recording = false;
      clearInterval(recordTimer);
      emit();
    },
    setStreaming(on) { state.streaming = on; emit(); },
    setVideoOut(key) { state.videoOut = key; emit(); },
    /** Audio-Taste einer Spalte: up/down ändern den Pegel, on/off/afv den Modus. */
    audio(channel, row) {
      const entry = state.audio[channel];
      state.lastAudio = channel;
      if (row === 'up' || row === 'down') {
        const step = row === 'up' ? AUDIO.level.stepDb : -AUDIO.level.stepDb;
        entry.levelDb = clamp(entry.levelDb + step, AUDIO.level.minDb, AUDIO.level.maxDb);
      } else {
        entry.mode = row;
      }
      emit();
    }
  };

  return {
    get: () => state,
    actions,
    onChange(listener) { listeners.add(listener); return () => listeners.delete(listener); }
  };
}
