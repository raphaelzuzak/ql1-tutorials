/**
 * cameo/moving-head/layout.js – Bildschirmabhängige Abstände der Cameo-Moving-Heads.
 * Auf niedrigen Querformat-Bildschirmen (Handy quer) bekommt nur der eigene
 * Geräte-Container unten einen Abstand, damit die Zoom-Leiste der App den
 * DMX-Kasten nicht überdeckt. Alle Werte stehen in RESPONSIVE (moving-head/config.js).
 */
import { RESPONSIVE } from './config.js';

const CAMEO_IDS = ['cameo-300', 'cameo-600'];

export function applyCameoLayout() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const { maxHeightPx, reserveBottomPx } = RESPONSIVE.shortLandscape;
  const query = window.matchMedia(`(max-height: ${maxHeightPx}px) and (orientation: landscape)`);

  const update = () => {
    let changed = false;
    CAMEO_IDS.forEach((id) => {
      const container = document.getElementById(`${id}-container`);
      if (!container) return;
      const value = query.matches ? `${reserveBottomPx}px` : '';
      if (container.style.paddingBottom !== value) {
        container.style.paddingBottom = value;
        changed = true;
      }
    });
    // Die Skalierung (js/scaling.js) rechnet bei resize neu und berücksichtigt den Abstand.
    if (changed) window.dispatchEvent(new Event('resize'));
  };

  // Die Geräte-Container entstehen erst nach dem Laden dieses Moduls.
  // Deshalb wird der Seitenaufbau beobachtet, bis beide Container da sind.
  update();
  if (CAMEO_IDS.some((id) => !document.getElementById(`${id}-container`))) {
    const observer = new MutationObserver(() => {
      update();
      if (CAMEO_IDS.every((id) => document.getElementById(`${id}-container`))) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  query.addEventListener('change', update);
  window.addEventListener('resize', update);
}
