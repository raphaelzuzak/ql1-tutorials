/**
 * scaling.js – Gemeinsame Skalierung für Ansichten mit festem
 * Design-Koordinatensystem (Rückseite, StageMix).
 *
 * Gleiches Prinzip wie in console.js (Vorderseite, dort bewusst unverändert
 * gelassen): Es wird nur skaliert, wenn der Container sichtbar ist und eine
 * Größe hat. Ein versteckter Container (display:none / hidden) hat die
 * Größe 0; ein Aufruf würde sonst scale(0) setzen.
 */

/**
 * @param {Object} options
 * @param {HTMLElement} options.container  sichtbarer Bereich (mit Padding)
 * @param {HTMLElement} options.viewport   Hülle, die die skalierte Größe erhält
 * @param {HTMLElement} options.content    Element in Design-Größe, wird per transform skaliert
 * @param {number} options.width           Designbreite
 * @param {number} options.height          Designhöhe
 * @param {number} [options.maxScale]      Obergrenze (Standard 1 = nie vergrößern)
 * @returns {() => void} scale-Funktion
 */
export function createScaler({ container, viewport, content, width, height, maxScale = 1 }) {
  return function scale() {
    const style = getComputedStyle(container);
    const availableWidth = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const availableHeight = container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    if (availableWidth <= 0 || availableHeight <= 0) return;
    const factor = Math.min(availableWidth / width, availableHeight / height, maxScale);
    content.style.transform = `scale(${factor})`;
    viewport.style.width = `${width * factor}px`;
    viewport.style.height = `${height * factor}px`;
  };
}
