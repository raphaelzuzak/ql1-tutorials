/**
 * devices/connections.js – Zentrales Register der Geräte-Verknüpfungen.
 *
 * Hier (und nur hier) steht, welche Geräte zusammenpassen, wie sie verbunden
 * werden, welches Zubehör (Sender, Kabel) dafür nötig ist und welche
 * geräteübergreifenden Tutorials dazugehören. Die Setup-Ansicht
 * (setupView.js), die Verbindungsleiste (setupPanel.js), die Geräteauswahl
 * (setupPicker.js, „Setups“) und die Tutorials (js/tutorials/crossDevice/)
 * lesen alles aus diesem Register.
 *
 * Bausteine:
 *  - LINK_TYPES   Verbindungsarten (DMX-Kabel, CRMX, Bluetooth, USB-Stick, HDMI …)
 *  - ACCESSORIES  Zubehör ohne eigenes Gerätemodul (nur Infokarte im Setup)
 *  - CONNECTIONS  Setups: 2–3 Geräte-IDs aus devices/config.js, Kette (links),
 *                 benötigtes Zubehör (requires), Tutorials, Layout-Rollen
 *
 * Geräte-IDs, die es (noch) nicht als Gerätemodul gibt, sind erlaubt: Ein
 * Setup mit solchen Geräten ist automatisch „bald verfügbar“ (status 'soon'),
 * bis alle Geräte live sind. So lassen sich Setups vorab eintragen.
 *
 * Neues Setup: Eintrag in CONNECTIONS + (optional) Tutorial in
 * js/tutorials/crossDevice/tutorials/ und dessen ID in tutorials eintragen.
 */
import { DEVICES } from './config.js';

/** Hash einer Setup-Ansicht: #setup=<id> oder frei kombiniert #setup=quickq20+mq250m. */
export const SETUP_HASH_PREFIX = 'setup=';
export const SETUP_DEVICE_SEPARATOR = '+';
/** Mindestens / höchstens so viele Geräte in einer Setup-Ansicht. */
export const SETUP_LIMITS = { minPanes: 2, maxPanes: 3 };

/** @type {Record<string, { label: string, short: string, icon: string, wireless: boolean, note: string }>} */
export const LINK_TYPES = {
  'dmx-cable': {
    label: 'DMX-Kabel (XLR, 5-polig)', short: 'DMX', icon: '⎓', wireless: false,
    note: 'DMX512 über XLR-Kabel: Pult DMX OUT → DMX IN der ersten Leuchte, von DMX OUT weiter zur nächsten (Daisy Chain); am Ende ein Abschlusswiderstand (Terminator).'
  },
  crmx: {
    label: 'CRMX (LumenRadio, kabellos)', short: 'CRMX', icon: '📶', wireless: true,
    note: 'Kabelloses DMX nach LumenRadio-CRMX: ein Sender (TX) am Pult, Empfänger (RX) in den Leuchten. Empfänger werden einmalig mit dem Sender gekoppelt („Link“).'
  },
  bluetooth: {
    label: 'Bluetooth', short: 'BT', icon: 'ᛒ', wireless: true,
    note: 'Nahbereich App ↔ Leuchte bzw. App ↔ AsteraBox: Einrichten, DMX-Profil, Kopplung.'
  },
  'usb-stick': {
    label: 'USB-Stick (Showfile)', short: 'USB', icon: '⇄', wireless: false,
    note: 'Showfile (.shw) per USB-Stick (FAT32) von einem Pult zum anderen tragen.'
  },
  'art-net': {
    label: 'Art-Net / sACN (Ethernet)', short: 'Art-Net', icon: '🖧', wireless: false,
    note: 'DMX-Universen über das Netzwerk; ein Node wandelt bei Bedarf zurück auf DMX-Kabel.'
  },
  hdmi: {
    label: 'HDMI-Kabel', short: 'HDMI', icon: '▭', wireless: false,
    note: 'Digitales Video über HDMI. Über ca. 10–15 m aktive Kabel oder Extender verwenden.'
  },
  dante: {
    label: 'Dante (Ethernet)', short: 'Dante', icon: '🖧', wireless: false,
    note: 'Audio über das Netzwerk; Routing im Dante Controller.'
  }
};

/**
 * Zubehör: nur eine Infokarte in der Verbindungsleiste, kein Gerätemodul.
 * @type {Record<string, { label: string, short: string, role: string, description: string, source?: string }>}
 */
export const ACCESSORIES = {
  'asterabox-art7': {
    label: 'AsteraBox ART7 (CRMX-Sender)', short: 'AsteraBox', role: 'Sender',
    description: 'Nimmt DMX vom Pult (XLR-Eingang) entgegen und sendet es per CRMX an die Astera-Leuchten. Ohne Sender (AsteraBox oder anderer CRMX-Sender) kommt vom Pult nichts bei den Leuchten an. Die Astera App verbindet sich per Bluetooth mit Box und Leuchten.',
    source: 'https://astera-led.com/products/asterabox/'
  },
  'crmx-transmitter': {
    label: 'CRMX-Sender (z. B. LumenRadio)', short: 'CRMX-TX', role: 'Sender',
    description: 'Beliebiger CRMX-Sender am DMX-Ausgang des Pults. Astera-Leuchten haben einen CRMX-Empfänger eingebaut und müssen einmal mit dem Sender gekoppelt werden.',
    source: 'https://lumenradio.com/crmx/'
  },
  'dmx-cable-5pin': {
    label: 'DMX-Kabel XLR 5-pol. + Terminator', short: 'DMX-Kabel', role: 'Kabel',
    description: 'Pult DMX OUT (Universe 1) → DMX IN des ersten Geräts, DMX OUT → nächstes Gerät. Am letzten Gerät einen 120-Ω-Abschlusswiderstand stecken. Für 3-polige Buchsen gibt es Adapter. Kein Mikrofonkabel verwenden.'
  },
  'usb-stick': {
    label: 'USB-Stick (FAT32, bis 32 GB)', short: 'USB-Stick', role: 'Datenträger',
    description: 'QuickQ und MagicQ lesen FAT32-formatierte Sticks (bis 32 GB). Die .shw-Dateien des QuickQ sind mit der MagicQ-Software kompatibel; beim Laden auf ein anderes Pult ggf. Universes prüfen.'
  },
  'rio1608-d2': {
    label: 'Stagebox Rio1608-D2 (Dante)', short: 'Rio1608-D2', role: 'Stagebox',
    description: 'Yamaha-Stagebox mit 16 Mikrofoneingängen und 8 Ausgängen im Dante-Netz. Im Dante Controller erscheint sie als „Rio1608-D2“; ihre Eingänge werden dort auf Dante-Eingänge des QL1 geroutet. Die Vorverstärkung (Gain) der Rio stellst du am QL1 ein.'
  },
  'dante-switch': {
    label: 'Gigabit-Switch (oder direktes Cat-Kabel)', short: 'Switch', role: 'Netzwerk',
    description: 'QL1 (Dante PRIMARY), Rio und der Computer mit Dante Controller müssen im selben Netz hängen: Cat5e oder besser, ein Gigabit-Switch. Für zwei Geräte reicht ein direktes Kabel. Dante-Geräte nicht über WLAN und möglichst nicht im Büronetz betreiben.'
  },
  'hdmi-cable': {
    label: 'HDMI-Kabel', short: 'HDMI', role: 'Kabel',
    description: 'HDMI OUT der Videoregie (ATEM, Roland) → HDMI-Eingang von Beamer oder Monitor. Bei langen Wegen (über ca. 10–15 m) aktives Kabel oder Extender.'
  }
};

/**
 * Setups. Erreichbar über #setup=<id>.
 * @type {Array<{
 *   id: string, label: string, description: string,
 *   devices: string[],                       // Reihenfolge = Reihenfolge der Flächen
 *   links: Array<{ from: string, to: string, type: string, note?: string }>, // Endpunkte: Geräte-, Zubehör-ID oder Text
 *   requires?: string[],                     // Zubehör-IDs (Hinweis, kein Gerät)
 *   layout?: { primary: string, secondary?: string, note?: string },
 *   tutorials?: string[], tutorialId?: string,
 *   examples?: string[], placeholder?: string, // Chat der Setup-Ansicht (sonst SETUP_TEXT)
 *   keywords?: string[], status?: 'live'|'soon', waitingFor?: string
 * }>}
 */
export const CONNECTIONS = [
  {
    id: 'astera-chamsys',
    label: 'Astera App ↔ Chamsys QuickQ 20',
    description: 'Astera-Leuchten (AX, Titan Tube) kabellos per CRMX vom QuickQ 20 steuern. Sender nötig: AsteraBox ART7 oder anderer CRMX-Sender am DMX-Ausgang.',
    devices: ['quickq20', 'astera-app'],
    links: [
      { from: 'quickq20', to: 'asterabox-art7', type: 'dmx-cable', note: 'DMX OUT des Pults → DMX IN der AsteraBox' },
      { from: 'asterabox-art7', to: 'Astera-Leuchten', type: 'crmx', note: 'AsteraBox sendet per CRMX an die Leuchten' },
      { from: 'astera-app', to: 'asterabox-art7', type: 'bluetooth', note: 'App ↔ Box/Leuchten: DMX-Profil, Adresse, Kopplung' }
    ],
    requires: ['asterabox-art7'],
    layout: { primary: 'quickq20', secondary: 'astera-app', note: 'Sender nötig' },
    tutorials: ['astera-via-chamsys'],
    tutorialId: 'astera-via-chamsys',
    keywords: ['astera', 'titan', 'tube', 'ax3', 'ax5', 'ax9', 'ax10', 'crmx', 'asterabox', 'kabellos', 'wireless', 'quickq']
  },
  {
    id: 'astera-mq250m',
    label: 'Astera App ↔ Chamsys MQ250M',
    description: 'Wie mit dem QuickQ 20, aber gepatcht am MQ250M (CHOOSE HEAD → PATCH IT). Sender nötig.',
    devices: ['mq250m', 'astera-app'],
    links: [
      { from: 'mq250m', to: 'asterabox-art7', type: 'dmx-cable', note: 'DMX OUT des Pults → DMX IN der AsteraBox' },
      { from: 'asterabox-art7', to: 'Astera-Leuchten', type: 'crmx' },
      { from: 'astera-app', to: 'asterabox-art7', type: 'bluetooth' }
    ],
    requires: ['asterabox-art7'],
    layout: { primary: 'mq250m', secondary: 'astera-app', note: 'Sender nötig' },
    tutorials: ['astera-via-mq250m'],
    keywords: ['astera', 'titan', 'tube', 'crmx', 'asterabox', 'magicq', 'mq250m']
  },
  {
    id: 'cameo-chamsys',
    label: 'Cameo Moving Head (Cameo 300) ↔ Chamsys QuickQ 20',
    description: 'Cameo Moving Heads per DMX-Kabel am QuickQ 20: Adresse und Modus am Kopf, im Pult patchen, dann Farbe und Intensität vom Pult.',
    devices: ['quickq20', 'cameo-300'],
    links: [{ from: 'quickq20', to: 'cameo-300', type: 'dmx-cable', note: 'DMX OUT → DMX IN des ersten Kopfes, weiter per Daisy Chain' }],
    requires: ['dmx-cable-5pin'],
    layout: { primary: 'quickq20', secondary: 'cameo-300' },
    tutorials: ['cameo-via-chamsys'],
    tutorialId: 'cameo-via-chamsys',
    keywords: ['cameo', 'cameo 300', 'cameo 600', 'auro', 'opus', 'moving head', 'movinghead', 'dmx', 'quickq']
  },
  {
    id: 'cameo-mq250m',
    label: 'Cameo Moving Head (Cameo 300) ↔ Chamsys MQ250M',
    description: 'Cameo Moving Heads per DMX-Kabel am MQ250M patchen und steuern.',
    devices: ['mq250m', 'cameo-300'],
    links: [{ from: 'mq250m', to: 'cameo-300', type: 'dmx-cable', note: 'DMX OUT (Universe 1) → DMX IN des ersten Kopfes' }],
    requires: ['dmx-cable-5pin'],
    layout: { primary: 'mq250m', secondary: 'cameo-300' },
    tutorials: ['cameo-via-mq250m'],
    keywords: ['cameo', 'cameo 300', 'cameo 600', 'auro', 'opus', 'moving head', 'dmx', 'magicq', 'mq250m']
  },
  {
    id: 'cameo-gma3',
    label: 'Cameo Moving Head (Cameo 300) ↔ grandMA3 light',
    description: 'Cameo Moving Heads per DMX-Kabel am grandMA3 light patchen.',
    devices: ['gma3light', 'cameo-300'],
    links: [{ from: 'gma3light', to: 'cameo-300', type: 'dmx-cable' }],
    requires: ['dmx-cable-5pin'],
    layout: { primary: 'gma3light', secondary: 'cameo-300' },
    tutorials: ['cameo-via-gma3'],
    keywords: ['cameo', 'cameo 300', 'cameo 600', 'auro', 'opus', 'moving head', 'dmx', 'grandma', 'ma3']
  },
  {
    id: 'quickq20-mq250m',
    label: 'Chamsys QuickQ 20 ↔ MagicQ MQ250M',
    description: 'Show vom QuickQ 20 per USB-Stick aufs MQ250M bringen und dieselben Moving Heads an beiden Pulten patchen (gleiches DMX-Kabel, gleiche Adresse).',
    devices: ['quickq20', 'mq250m'],
    links: [
      { from: 'quickq20', to: 'usb-stick', type: 'usb-stick', note: 'Files → Backup Show to USB' },
      { from: 'usb-stick', to: 'mq250m', type: 'usb-stick', note: 'SETUP → LOAD SHOW' },
      { from: 'mq250m', to: 'Moving Heads', type: 'dmx-cable', note: 'DMX OUT → DMX IN, Daisy Chain, Terminator' }
    ],
    requires: ['usb-stick', 'dmx-cable-5pin'],
    layout: { primary: 'quickq20', secondary: 'mq250m' },
    tutorials: ['chamsys-show-transfer', 'chamsys-patch-compare'],
    keywords: ['quickq', 'magicq', 'mq250m', 'show', 'showfile', 'usb', 'uebertragen', 'übertragen', 'wechsel', 'umstieg', 'patch', 'vergleich']
  },
  {
    id: 'mq250m-gma3',
    label: 'Chamsys MQ250M ↔ grandMA3 light',
    description: 'Pult-Umstieg: dieselben Moving Heads (DMX-Kabel, Universe 1, Adresse 1) einmal am MQ250M und einmal am grandMA3 light patchen.',
    devices: ['mq250m', 'gma3light'],
    links: [
      { from: 'mq250m', to: 'Moving Heads', type: 'dmx-cable', note: 'Variante A: DMX OUT des MQ250M' },
      { from: 'gma3light', to: 'Moving Heads', type: 'dmx-cable', note: 'Variante B: DMX-Port des grandMA3 light' }
    ],
    requires: ['dmx-cable-5pin'],
    layout: { primary: 'mq250m', secondary: 'gma3light' },
    tutorials: ['chamsys-ma3-patch-compare'],
    keywords: ['grandma', 'ma3', 'magicq', 'mq250m', 'patch', 'vergleich', 'umstieg', 'wechsel']
  },
  {
    id: 'atem-beamer',
    label: 'ATEM ↔ Beamer',
    description: 'Program-Bild der Videoregie per HDMI auf den Beamer bringen.',
    devices: ['atem-mini-pro', 'beamer'],
    links: [{ from: 'atem-mini-pro', to: 'beamer', type: 'hdmi', note: 'ATEM HDMI OUT → HDMI-Eingang des Beamers' }],
    requires: ['hdmi-cable'],
    layout: { primary: 'atem-mini-pro', secondary: 'beamer' },
    tutorials: ['atem-beamer-source', 'atem-beamer-program'],
    tutorialId: 'atem-beamer-source',
    keywords: ['atem', 'beamer', 'projektor', 'hdmi', 'videoregie', 'leinwand', 'program'],
    examples: ['Wie schliesse ich den Beamer an den ATEM an?', 'Wie bringe ich das Program-Bild auf den Beamer?'],
    placeholder: 'Frag z. B. „Wie kommt das Program-Bild auf den Beamer?“'
  },
  {
    id: 'dante-ql1',
    label: 'Dante Controller ↔ Yamaha QL1',
    description: 'Routing und Patching zwischen Dante Controller und QL1.',
    devices: ['ql1', 'dante-controller'],
    links: [
      { from: 'rio1608-d2', to: 'dante-switch', type: 'dante', note: 'Cat5e/Cat6 von der Rio zum Switch' },
      { from: 'dante-switch', to: 'ql1', type: 'dante', note: 'Switch → QL1 Dante PRIMARY (Rückseite)' },
      { from: 'dante-controller', to: 'ql1', type: 'dante', note: 'Computer am selben Switch: Routing und Clock im Dante Controller' }
    ],
    requires: ['rio1608-d2', 'dante-switch'],
    // views: Ansicht der QL1-Fläche beim Öffnen (front | rear | stagemix).
    layout: { primary: 'ql1', secondary: 'dante-controller', views: { ql1: 'rear' } },
    tutorials: ['xd-dante-patch-rio', 'xd-clock-master'],
    tutorialId: 'xd-dante-patch-rio',
    keywords: ['dante', 'rio', 'stagebox', 'routing', 'patch', 'clock', 'wordclock', 'ql1', 'yamaha']
  },
  {
    id: 'atem-monitor',
    label: 'ATEM ↔ Monitor',
    description: 'Multiview des ATEM Mini Pro auf einem Monitor anzeigen.',
    devices: ['atem-mini-pro', 'monitor'],
    links: [{ from: 'atem-mini-pro', to: 'monitor', type: 'hdmi', note: 'ATEM HDMI OUT → HDMI-Eingang des Monitors' }],
    requires: ['hdmi-cable'],
    layout: { primary: 'atem-mini-pro', secondary: 'monitor' },
    tutorials: ['xd-atem-monitor'],
    tutorialId: 'xd-atem-monitor',
    keywords: ['atem', 'monitor', 'multiview', 'hdmi', 'bildschirm']
  },
  {
    id: 'roland-monitor',
    label: 'Roland V-8HD ↔ Monitor',
    description: 'Kontrollmonitor per HDMI an die Roland-Videoregie: Multiview (OUTPUT 3) oder Program (OUTPUT 1).',
    devices: ['roland-v8hd', 'monitor'],
    links: [{ from: 'roland-v8hd', to: 'monitor', type: 'hdmi', note: 'V-8HD HDMI OUTPUT 3 (Multiview) bzw. 1 (Program) → HDMI-Eingang des Monitors' }],
    requires: ['hdmi-cable'],
    layout: { primary: 'roland-v8hd', secondary: 'monitor' },
    tutorials: ['v8hd-monitor-multiview', 'v8hd-monitor-program'],
    tutorialId: 'v8hd-monitor-multiview',
    keywords: ['roland', 'v-8hd', 'v8hd', 'monitor', 'screen', 'multiview', 'hdmi', 'videoregie'],
    examples: ['Wie zeige ich das Multiview auf dem Monitor?', 'Wie bringe ich das Program-Bild auf den Monitor?'],
    placeholder: 'Frag z. B. „Wie zeige ich das Multiview auf dem Monitor?“'
  }
];

const deviceById = (id) => DEVICES.find((device) => device.id === id) ?? null;

/** Namen geplanter Geräte (noch ohne Eintrag in devices/config.js), damit Hinweise lesbar bleiben. */
const PLANNED_LABELS = {
  'astera-app': 'Astera App',
  'cameo-moving-head': 'Cameo Moving Head',
  'roland-v8hd': 'Roland V-8HD'
};

/** Gerät ist als Fläche im Setup nutzbar (live und mit Gerätemodul). */
export function isPaneDevice(id) {
  const device = deviceById(id);
  return Boolean(device && device.status !== 'soon' && (device.module || device.setupPane));
}

/** 'live' nur, wenn alle Geräte als Fläche verfügbar sind und das Setup nicht gesperrt ist. */
export function connectionStatus(connection) {
  if (connection.status === 'soon') return 'soon';
  return connection.devices.every(isPaneDevice) ? 'live' : 'soon';
}

export const connectionById = (id) => CONNECTIONS.find((conn) => conn.id === id) ?? null;
export const setupHash = (idOrDevices) => SETUP_HASH_PREFIX + (Array.isArray(idOrDevices) ? idOrDevices.join(SETUP_DEVICE_SEPARATOR) : idOrDevices);

/** Beschriftung eines Endpunkts (Gerät, Zubehör oder freier Text). */
export const endpointLabel = (id) => deviceById(id)?.label ?? PLANNED_LABELS[id] ?? ACCESSORIES[id]?.short ?? id;
export const linkType = (id) => LINK_TYPES[id] ?? { label: id, short: id, icon: '↔', wireless: false, note: '' };
/** Zubehör eines Setups mit Infokarte. */
export const requirementsFor = (connection) => (connection?.requires ?? [])
  .filter((id) => ACCESSORIES[id]).map((id) => ({ id, ...ACCESSORIES[id] }));

/** Alle Verbindungen, an denen ein Gerät beteiligt ist. */
export function connectionsFor(deviceId) {
  return CONNECTIONS.filter((conn) => conn.devices.includes(deviceId));
}

/** Fehlendes Zubehör einer Verbindung (requires, die nicht in der Liste vorhandener IDs stehen). */
export function missingRequirements(connection, availableIds = []) {
  return (connection.requires ?? []).filter((req) => !availableIds.includes(req));
}

/** Empfohlene Layout-Rollen für ein Setup. */
export function layoutFor(connection) {
  return connection.layout ?? { primary: connection.devices[0], secondary: connection.devices[1] };
}

/** Setups, deren Geräte alle in der Liste stehen (Zubehör ist nur ein Hinweis). */
export function availableSetups(availableDeviceIds) {
  return CONNECTIONS.filter((conn) => conn.devices.every((id) => availableDeviceIds.includes(id)));
}

/** Partnergeräte eines Geräts („Passt zu …“) mit Setup und Status. */
export function partnersOf(deviceId) {
  return connectionsFor(deviceId).map((conn) => ({
    connection: conn,
    status: connectionStatus(conn),
    partners: conn.devices.filter((id) => id !== deviceId)
  }));
}

/**
 * Hash-Wert → Setup-Beschreibung oder null (kein Setup-Hash).
 * Registriert (#setup=astera-chamsys) oder frei kombiniert (#setup=quickq20+mq250m).
 * @returns {{ key: string, connection: Object|null, devices: string[], label: string, status: 'live'|'soon', problems: string[] }|null}
 */
export function parseSetupHash(hash) {
  let raw = String(hash ?? '').replace(/^#/, '');
  try { raw = decodeURIComponent(raw); } catch { /* Hash bleibt roh */ }
  if (!raw.startsWith(SETUP_HASH_PREFIX)) return null;
  const value = raw.slice(SETUP_HASH_PREFIX.length).trim();
  const registered = connectionById(value);
  if (registered) {
    return {
      key: registered.id,
      connection: registered,
      devices: registered.devices.slice(0, SETUP_LIMITS.maxPanes),
      label: registered.label,
      status: connectionStatus(registered),
      problems: registered.devices.filter((id) => !isPaneDevice(id)).map((id) => 'Noch nicht verfügbar: ' + endpointLabel(id))
    };
  }
  const ids = [...new Set(value.split(SETUP_DEVICE_SEPARATOR).map((id) => id.trim()).filter(Boolean))];
  const usable = ids.filter(isPaneDevice).slice(0, SETUP_LIMITS.maxPanes);
  const match = CONNECTIONS.find((conn) => connectionStatus(conn) === 'live'
    && conn.devices.length === usable.length && conn.devices.every((id) => usable.includes(id)));
  return {
    key: match ? match.id : 'custom:' + usable.join(SETUP_DEVICE_SEPARATOR),
    connection: match ?? null,
    devices: match ? match.devices.slice() : usable,
    label: match ? match.label : 'Freies Setup: ' + usable.map(endpointLabel).join(' + '),
    status: usable.length >= SETUP_LIMITS.minPanes ? 'live' : 'soon',
    problems: ids.filter((id) => !isPaneDevice(id)).map((id) => 'Nicht als Fläche verfügbar: ' + endpointLabel(id))
  };
}

/** Konsistenzprüfung (Warnungen in der Konsole, wie validateCatalog). */
export function validateConnections(tutorialIds = []) {
  const problems = [];
  const seen = new Set();
  CONNECTIONS.forEach((conn) => {
    if (seen.has(conn.id)) problems.push('Setup doppelt: ' + conn.id);
    seen.add(conn.id);
    if (conn.devices.length < SETUP_LIMITS.minPanes || conn.devices.length > SETUP_LIMITS.maxPanes) problems.push('Setup ' + conn.id + ': 2–3 Geräte erwartet');
    (conn.links ?? []).forEach((link) => { if (!LINK_TYPES[link.type]) problems.push('Setup ' + conn.id + ': unbekannte Verbindungsart ' + link.type); });
    (conn.requires ?? []).forEach((id) => { if (!ACCESSORIES[id]) problems.push('Setup ' + conn.id + ': unbekanntes Zubehör ' + id); });
    if (connectionStatus(conn) === 'live') {
      (conn.tutorials ?? []).forEach((id) => { if (!tutorialIds.includes(id)) problems.push('Setup ' + conn.id + ': unbekanntes Tutorial ' + id); });
    }
  });
  return problems;
}
