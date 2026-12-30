/**
 * astera/zoomReserve.js – Freiraum unten für die Zoom-Leiste der App.
 *
 * Die Zoom-Leiste (css/app.css, .zoom-bar) liegt unten rechts über der Ansicht.
 * Auf großen Desktops und niedrigen Querformat-Bildschirmen reichte die
 * Astera-Oberfläche bis unter die Leiste. css/astera-zoom.css hält dort unten
 * im Gerätebereich Platz frei und richtet die Oberfläche oben aus; die Werte
 * stehen hier und werden als CSS-Variablen auf den Gerätebereich geschrieben.
 */
export const ZOOM_RESERVE = {
  stylesheet: 'css/astera-zoom.css',
  /** Klasse am Gerätebereich (#<id>-container), auf die das Stylesheet zielt. */
  containerClass: 'astera-zoom-reserve',
  /** Freiraum unten (Bildschirmpixel): Höhe der Zoom-Leiste plus ihr Abstand zum Rand und etwas Luft. */
  desktopPx: 64,
  /** Dasselbe auf niedrigen Bildschirmen (Handy quer): dort sitzt die Zoom-Leiste
   * (durch eine Regel für Capture) unten links und etwas höher, über der
   * Gesamtansicht der Leuchten bzw. der Vorschau der App. */
  shortPx: 90
};

/** Lädt css/astera-zoom.css einmalig und markiert den Gerätebereich. */
export function applyZoomReserve(content) {
  const cfg = ZOOM_RESERVE;
  if (!document.querySelector(`link[href="${cfg.stylesheet}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cfg.stylesheet;
    document.head.append(link);
  }
  const container = content.closest('.view-container') ?? content.parentElement?.parentElement;
  if (!container) return;
  container.classList.add(cfg.containerClass);
  container.style.setProperty('--astera-zoom-reserve-desktop', `${cfg.desktopPx}px`);
  container.style.setProperty('--astera-zoom-reserve-short', `${cfg.shortPx}px`);
}
