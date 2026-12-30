/**
 * scaling.js – Gemeinsame Skalierung für alle Ansichten mit festem
 * Design-Koordinatensystem (Vorderseite, Rückseite, StageMix).
 *
 * Es wird nur skaliert, wenn der Container sichtbar ist und eine Größe hat.
 * Ein versteckter Container (display:none / hidden) hat die Größe 0; ein
 * Aufruf würde sonst scale(0) setzen.
 *
 * Gesamtfaktor = Anpassung an den Platz (Seitenverhältnis bleibt erhalten,
 * nie verzerrt) × Zoom (js/zoom.js), begrenzt durch LAYOUT.scale.
 * Der Container scrollt, wenn der gezoomte Inhalt größer ist.
 */
import { LAYOUT } from './config.js';
import { getZoom } from './zoom.js';

/**
 * @param {Object} options
 * @param {HTMLElement} options.container  sichtbarer Bereich (mit Padding)
 * @param {HTMLElement} options.viewport   Hülle, die die skalierte Größe erhält
 * @param {HTMLElement} options.content    Element in Design-Größe, wird per transform skaliert
 * @param {number} options.width           Designbreite
 * @param {number} options.height          Designhöhe
 * @param {number} [options.maxScale]      Obergrenze der Anpassung (ohne Zoom)
 * @returns {(() => void) & { info: () => { fit: number, factor: number } }} scale-Funktion
 */
export function createScaler({ container, viewport, content, width, height, maxScale = LAYOUT.scale.fitMax, designFor }) {
  let fit = 1;
  let factor = 1;

  function scale() {
    const style = getComputedStyle(container);
    const availableWidth = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const availableHeight = container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    if (availableWidth <= 0 || availableHeight <= 0) return;
    if (designFor) {
      const design = designFor({ width: availableWidth, height: availableHeight });
      if (design && (design.width !== width || design.height !== height)) {
        width = design.width;
        height = design.height;
        content.style.width = `${width}px`;
        content.style.height = `${height}px`;
      }
    }
    fit = Math.max(LAYOUT.scale.min, Math.min(availableWidth / width, availableHeight / height, maxScale));
    factor = Math.min(fit * getZoom(), Math.max(fit, LAYOUT.scale.totalMax));
    content.style.transform = `scale(${factor})`;
    viewport.style.width = `${width * factor}px`;
    viewport.style.height = `${height * factor}px`;
    // Anzeige-Skalierung für Elemente, die eine feste Bildschirmgröße behalten
    // sollen (Highlight-Rahmen, siehe css/tutorial.css).
    document.documentElement.style.setProperty('--ui-scale', String(factor));
  }
  scale.info = () => ({ fit, factor });
  return scale;
}
