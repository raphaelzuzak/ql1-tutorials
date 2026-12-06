/**
 * zoom.js – Gemeinsamer Zoom-Zustand aller Ansichten.
 * 1 = Gesamtansicht (Anpassung an den Platz); größere Werte vergrößern über
 * die Anpassung hinaus. scaling.js liest den Wert, layout.js ändert ihn.
 */
import { LAYOUT } from './config.js';

const listeners = new Set();
let zoom = LAYOUT.zoom.min;

export const getZoom = () => zoom;

/** @returns {boolean} true, wenn sich der Wert geändert hat */
export function setZoom(value) {
  const next = Math.min(LAYOUT.zoom.max, Math.max(LAYOUT.zoom.min, value));
  if (Math.abs(next - zoom) < Number.EPSILON) return false;
  zoom = next;
  listeners.forEach((listener) => listener(zoom));
  return true;
}

export function onZoomChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
