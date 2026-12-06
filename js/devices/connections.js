/**
 * devices/connections.js – Zentrale Definition, welche Geräte zusammenpassen.
 *
 * Wird vom Setup-Panel und von geräteübergreifenden Tutorials genutzt.
 * Erweiterbar: einfach weitere Einträge hinzufügen.
 */

export const CONNECTIONS = [
  {
    id: 'dante-ql1',
    label: 'Dante Controller ↔ Yamaha QL1',
    devices: ['dante-controller', 'ql1'],
    requires: [],
    description: 'Routing und Patching zwischen Dante Controller und QL1',
    tutorialId: 'dante-patch-ql1'
  },
  {
    id: 'astera-chamsys',
    label: 'Astera App ↔ Chamsys',
    devices: ['astera-app', 'quickq20'],
    requires: ['astera-transmitter'],
    description: 'Astera Tubes / AX über Chamsys ansteuern (Sender nötig)',
    tutorialId: 'astera-via-chamsys'
  },
  {
    id: 'atem-beamer',
    label: 'ATEM ↔ Beamer',
    devices: ['atem-mini-pro', 'eb-projector'],
    requires: [],
    description: 'Beamer an ATEM anschliessen und Quelle wählen',
    tutorialId: 'atem-beamer-source'
  }
];

/**
 * Gibt alle Verbindungen zurück, an denen ein bestimmtes Gerät beteiligt ist.
 */
export function connectionsFor(deviceId) {
  return CONNECTIONS.filter((conn) => conn.devices.includes(deviceId));
}

/**
 * Prüft, ob alle benötigten Abhängigkeiten erfüllt sind.
 */
export function missingRequirements(connection, availableDeviceIds) {
  return connection.requires.filter((req) => !availableDeviceIds.includes(req));
}
