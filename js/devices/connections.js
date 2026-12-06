/**
 * devices/connections.js – Zentrale Verbindungslogik für Multi-Geräte-Setups.
 *
 * Jede Verbindung definiert:
 * - welche Geräte beteiligt sind
 * - optionale Abhängigkeiten (requires)
 * - empfohlene Layout-Rollen (primary / secondary / overlay)
 * - zugehöriges geräteübergreifendes Tutorial
 *
 * Wird vom Setup-Panel und den Tutorials genutzt.
 */

export const CONNECTIONS = [
  {
    id: 'dante-ql1',
    label: 'Dante Controller ↔ Yamaha QL1',
    devices: ['dante-controller', 'ql1'],
    requires: [],
    layout: { primary: 'ql1', secondary: 'dante-controller' },
    description: 'Routing und Patching zwischen Dante Controller und QL1',
    tutorialId: 'dante-patch-ql1'
  },
  {
    id: 'astera-chamsys',
    label: 'Astera App ↔ Chamsys',
    devices: ['astera-app', 'quickq20'],
    requires: ['astera-transmitter'],
    layout: { primary: 'quickq20', secondary: 'astera-app', note: 'Sender nötig' },
    description: 'Astera Tubes / AX über Chamsys ansteuern (Sender nötig)',
    tutorialId: 'astera-via-chamsys'
  },
  {
    id: 'atem-beamer',
    label: 'ATEM ↔ Beamer',
    devices: ['atem-mini-pro', 'eb-projector'],
    requires: [],
    layout: { primary: 'atem-mini-pro', secondary: 'eb-projector' },
    description: 'Beamer an ATEM anschliessen und Quelle wählen',
    tutorialId: 'atem-beamer-source'
  },
  {
    id: 'roland-monitor',
    label: 'Roland V-8HD ↔ Monitor',
    devices: ['roland-v8hd', 'monitor'],
    requires: [],
    layout: { primary: 'roland-v8hd', secondary: 'monitor' },
    description: 'Monitor an Roland-Videoregier anschliessen',
    tutorialId: 'roland-monitor-source'
  },
  {
    id: 'cameo-chamsys',
    label: 'Cameo Moving Head ↔ Chamsys',
    devices: ['cameo-300', 'quickq20'],
    requires: [],
    layout: { primary: 'quickq20', secondary: 'cameo-300' },
    description: 'Cameo Moving Head über Chamsys patchen und steuern',
    tutorialId: 'cameo-via-chamsys'
  }
];

/** Alle Verbindungen, an denen ein Gerät beteiligt ist. */
export function connectionsFor(deviceId) {
  return CONNECTIONS.filter((conn) => conn.devices.includes(deviceId));
}

/** Fehlende Abhängigkeiten einer Verbindung. */
export function missingRequirements(connection, availableDeviceIds = []) {
  return (connection.requires ?? []).filter((req) => !availableDeviceIds.includes(req));
}

/** Empfohlene Layout-Rollen für ein Setup. */
export function layoutFor(connection) {
  return connection.layout ?? { primary: connection.devices[0], secondary: connection.devices[1] };
}

/** Alle möglichen Setups, die mit den vorhandenen Geräten gebildet werden können. */
export function availableSetups(availableDeviceIds) {
  return CONNECTIONS.filter((conn) => {
    const hasAll = conn.devices.every((id) => availableDeviceIds.includes(id));
    const missing = missingRequirements(conn, availableDeviceIds);
    return hasAll && missing.length === 0;
  });
}
