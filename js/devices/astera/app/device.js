/**
 * astera/app/device.js – Gerätemodul „Astera App“ (id: astera-app).
 * Eigene Oberfläche (Tablet) mit Lights, Targets, Programs, Edit und Brightness.
 * Bündelt design, build, targets, tutorials, intents und Erklärtexte
 * (Schnittstelle: js/devices/index.js + deviceTutorials.js).
 *
 * Stabil für Verbindungen anderer Geräte: Geräte-ID 'astera-app' und die
 * data-control-Schlüssel mit Präfix "aa-" (siehe targets.js).
 */
import { DESIGN } from './config.js';
import { buildAsteraApp } from './build.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import EXPLANATIONS from './explanations.js';

export default {
  id: 'astera-app',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    const { screenWindows, app } = buildAsteraApp(content);
    return { screenWindows, app };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  explanations: EXPLANATIONS,
  greeting: 'Hallo! Ich zeige dir die Astera App Schritt für Schritt: Leuchten koppeln, DMX-Adresse setzen, Farben und Effekte einstellen. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie ändere ich die Farbe?“'
};
