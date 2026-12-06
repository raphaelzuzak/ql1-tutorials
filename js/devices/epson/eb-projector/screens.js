/**
 * eb-projector/screens.js – Tutorial-Fenster des Beamers: das Bild auf der
 * Leinwand in einem festen Zustand (z. B. „Trapez verzerrt, unscharf“), damit
 * jeder Schritt das passende Bild zeigt. Gleicher Renderer wie das Live-Bild.
 */
import { renderProjection } from './projection.js';

export const SCREENS = {
  projection: {
    title: 'Bild auf der Leinwand',
    render: (params) => renderProjection(params)
  }
};

/**
 * Häufige Bildzustände für die Tutorials (screenParams). Werte −1..1 bzw.
 * 0..1 wie in projection.js; 0 = korrigiert/scharf.
 */
export const PICTURE = {
  off: { mode: 'off' },
  warmup: { mode: 'warmup' },
  search: { mode: 'search' },
  nosignal: { mode: 'nosignal' },
  black: { mode: 'black' },
  /** Frisch aufgestellt: Trapez in beide Richtungen, zu klein, unscharf. */
  raw: { mode: 'image', kv: 0.5, kh: 0.45, blur: 0.6, scale: 0.4 },
  vFixed: { mode: 'image', kv: 0, kh: 0.45, blur: 0.6, scale: 0.4 },
  hFixed: { mode: 'image', kv: 0, kh: 0, blur: 0.6, scale: 0.4 },
  zoomed: { mode: 'image', kv: 0, kh: 0, blur: 0.6, scale: 1 },
  sharp: { mode: 'image', kv: 0, kh: 0, blur: 0, scale: 1 }
};
