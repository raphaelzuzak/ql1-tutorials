/**
 * soundbase/config.js – Maße, Texte und Demo-Daten der schematischen
 * SoundBase-Ansicht (soundbase.app).
 *
 * Recherche (Dez. 2026): „SoundBase“ ist eine Plattform für Audio-Teams
 * (https://www.soundbase.app, Doku https://docs.soundbase.app) mit den Apps
 * Coord (Frequenzkoordination, Hardware-Steuerung, Monitoring), Nexus
 * (Intercom), Harmony (Doku/Patching, RTA) und Dashboard (Projektleitung).
 * Browser-Version und SoundBase Desktop (Desktop nötig für Hardware: Empfänger
 * finden, Frequenzen übertragen, Live-Telemetrie).
 */
// ANNAHME: Gemeint ist diese SoundBase-Plattform (der Begriff ist mehrdeutig).
// ANNAHME: Layout frei nachgebaut nach den Funktionsbeschreibungen der Doku –
// keine Screenshots, keine Original-Grafiken oder Logos. Bezeichnungen der
// Schaltflächen (Add device, Discover, Coordinate, Deploy) sind angenommen.

export const DESIGN = { width: 1440, height: 900 };

export const LAYOUT = {
  topBarHeight: 56,
  navWidth: 210,
  toolbarHeight: 56,
  infoWidth: 330,
  rowHeight: 40,
  spectrumHeight: 380,
  tileWidth: 250,
  tileHeight: 150,
  fontSize: 14,
  smallFontSize: 12
};

export const APPS = [
  { key: 'coord', label: 'Coord', hint: 'Frequenzkoordination' },
  { key: 'nexus', label: 'Nexus', hint: 'Intercom' },
  { key: 'harmony', label: 'Harmony', hint: 'Audio-Doku' },
  { key: 'dashboard', label: 'Dashboard', hint: 'Projekt' }
];

export const NAV = [
  { key: 'inventory', label: 'Inventory' },
  { key: 'spectrum', label: 'Spectrum' },
  { key: 'monitoring', label: 'Monitoring' },
  { key: 'reports', label: 'Reports' }
];

export const PROJECT = { name: 'Demo-Show Zürich', site: 'Halle 1', collaborators: ['RZ', 'FOH', 'MON'] };

/** Frequenzbereich der Spektrum-Ansicht (MHz) und belegte TV-Kanäle. */
// ANNAHME: Demo-Werte, keine echte Belegung. EW-DX Q1-9 = 470,2–550 MHz.
export const SPECTRUM = {
  minMhz: 470,
  maxMhz: 560,
  gridStepMhz: 10,
  tvBlocks: [[478, 486], [502, 510], [534, 542]],
  bands: { ewdx: 'Q1-9 (470,2–550 MHz)', ulxd: 'G51 (470–534 MHz)' }
};

/** Modelle im Dialog „Add device“. channels = Kanäle je Gerät. */
export const MODELS = [
  { key: 'ewdx', label: 'Sennheiser EW-DX EM 2', band: 'ewdx', channels: 2, prefix: 'HH' },
  { key: 'ulxd', label: 'Shure ULXD4D', band: 'ulxd', channels: 2, prefix: 'BP' }
];

/** Start-Inventar (vor dem Tutorial). */
export const DEMO_CHANNELS = [
  { name: 'Vocal 1', model: 'ewdx' },
  { name: 'Vocal 2', model: 'ewdx' },
  { name: 'Moderation', model: 'ewdx' },
  { name: 'Gitarre', model: 'ewdx' }
];

/** Ergebnis der Demo-Koordination (MHz, in Reihenfolge der Kanäle). */
// ANNAHME: Beispielwerte außerhalb der TV-Blöcke, keine echte Intermod-Berechnung.
export const DEMO_FREQUENCIES = [470.825, 473.150, 488.425, 491.275, 495.900, 513.650, 517.325, 521.775, 546.200];

/** Demo-Telemetrie im Monitoring (Anteile 0..1). */
export const TELEMETRY = { rf: [0.82, 0.74, 0.9, 0.68, 0.77, 0.85], audio: [0.55, 0.4, 0.62, 0.35, 0.5, 0.45], battery: [0.9, 0.75, 0.6, 0.95, 0.8, 0.7] };

export const ADD_DIALOG = { rect: { x: 470, y: 220, width: 500, height: 330 } };

export const CSS_VARS = {
  'sb-width': DESIGN.width,
  'sb-height': DESIGN.height,
  'sb-top-h': LAYOUT.topBarHeight,
  'sb-nav-w': LAYOUT.navWidth,
  'sb-toolbar-h': LAYOUT.toolbarHeight,
  'sb-info-w': LAYOUT.infoWidth,
  'sb-row-h': LAYOUT.rowHeight,
  'sb-spec-h': LAYOUT.spectrumHeight,
  'sb-tile-w': LAYOUT.tileWidth,
  'sb-tile-h': LAYOUT.tileHeight,
  'sb-font': LAYOUT.fontSize,
  'sb-font-small': LAYOUT.smallFontSize,
  'sb-dlg-x': ADD_DIALOG.rect.x,
  'sb-dlg-y': ADD_DIALOG.rect.y,
  'sb-dlg-w': ADD_DIALOG.rect.width,
  'sb-dlg-h': ADD_DIALOG.rect.height
};
