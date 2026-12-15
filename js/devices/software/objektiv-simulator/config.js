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
