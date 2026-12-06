/**
 * rear/explanations.js – Erklärtexte der QL1-Rückseite (Format: js/explain/registry.js).
 * Die Texte stammen aus INFO (rear/config.js) – eine Quelle für Erklärfenster
 * und Hover-Label, keine doppelte Pflege.
 */
import { INFO } from './config.js';

const entry = (info, title = info.name) => ({ title, text: info.text });

export default {
  'rear-lamp': entry(INFO.lamp),
  'rear-omni-out-*': entry(INFO.omniOut, `${INFO.omniOut.name} {1}`),
  'rear-input-*': entry(INFO.input, `${INFO.input.name} {1}`),
  'rear-midi-*': entry(INFO.midi, 'MIDI {1}'),
  'rear-word-clock-*': entry(INFO.wordClock, 'WORD CLOCK {1}'),
  'rear-gpi': entry(INFO.gpi),
  'rear-digital-out': entry(INFO.digitalOut),
  'rear-ground': entry(INFO.ground),
  'rear-exhaust': entry(INFO.exhaust),
  'rear-power': entry(INFO.power),
  'rear-ac-in': entry(INFO.acIn),
  'rear-slot-*': entry(INFO.slot, `${INFO.slot.name} {1}`),
  'rear-dante-primary': entry(INFO.dante, `${INFO.dante.name} PRIMARY`),
  'rear-dante-secondary': entry(INFO.dante, `${INFO.dante.name} SECONDARY`),
  'rear-dante-*-link': entry(INFO.link),
  'rear-dante-*-1g': entry(INFO.gigabit),
  'rear-network': entry(INFO.network)
};
