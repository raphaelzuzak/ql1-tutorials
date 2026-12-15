/**
 * software/objektiv-simulator/config.js – Konfiguration des Geräts „Objektiv-Simulator“.
 *
 * Der Simulator ist die bestehende, eigenständige Seite objektiv-simulator.html
 * im Repo-Root. Sie wird unverändert per iframe eingebettet und füllt den
 * Gerätebereich. Deshalb gibt es hier kein festes Design-Koordinatensystem:
 * die Fläche richtet sich nach dem verfügbaren Platz (siehe embed.css).
 */

export const EMBED = {
  /** Einzubettende Seite, relativ zu index.html. */
  src: 'objektiv-simulator.html',
  title: 'Objektiv-Simulator – Brennweite, Blende, Fokus und Schärfentiefe',
  /** Stylesheet der Einbettung (nur Regeln für dieses Gerät). */
  stylesheet: 'js/devices/software/objektiv-simulator/embed.css',
  /** CSS-Klasse am Geräte-Container, an der embed.css die Einbettung erkennt. */
  containerClass: 'device-embed'
};

export const FILL_STYLE_ID = 'objektiv-simulator-fill';

/**
 * Füll-Regeln (gleich wie embed.css), von device.js als <style> eingefügt.
 * Nur für Container mit der Klasse .device-embed.
 */
EMBED.fillCss = `
.view-container.device-view.device-embed { padding: 0; }
.device-embed .device-viewport {
  flex: 1 1 auto;
  align-self: stretch;
  margin: 0;
  width: 100% !important;
  height: 100% !important;
}
.device-embed .device-console {
  width: 100% !important;
  height: 100% !important;
  transform: none !important;
}
.device-embed__frame {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  touch-action: auto;
}
body:has(.device-embed:not([hidden])) .device-panel,
body:has(.device-embed:not([hidden])) .zoom-bar,
body:has(.device-embed:not([hidden])) .zoom-overview {
  display: none !important;
}
`;
