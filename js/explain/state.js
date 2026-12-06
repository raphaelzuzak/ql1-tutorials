/**
 * explain/state.js – Schalter „Erklärungen an/aus“ (gespeichert im Browser).
 * Eigenes Modul ohne DOM, damit auch Ansichten (z. B. Rückseite) den Zustand lesen können.
 */
import { EXPLAIN } from './config.js';

const listeners = new Set();

function load() {
  try {
    const stored = localStorage.getItem(EXPLAIN.storageKey);
    return stored === null ? EXPLAIN.defaultEnabled : stored === 'true';
  } catch {
    return EXPLAIN.defaultEnabled; // z. B. Speicher gesperrt
  }
}

let enabled = load();

export const isExplainEnabled = () => enabled;

export function setExplainEnabled(value) {
  const next = Boolean(value);
  if (next === enabled) return;
  enabled = next;
  try { localStorage.setItem(EXPLAIN.storageKey, String(next)); } catch { /* nicht speichern */ }
  listeners.forEach((listener) => listener(enabled));
}

export function onExplainEnabledChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
