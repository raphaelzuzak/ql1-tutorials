/**
 * l-acoustics/la-network-manager/config.js – Maße und Demo-Daten für LA Network Manager.
 *
 * Quelle: L-Acoustics Produktseite „LA Network Manager“ (Discover/Identify,
 * Workspace, Gruppen, Gruppen-Parameter Mute/Gain/Delay) und ältere
 * Bedienungsanleitung (Preset laden, Gruppen). Die genaue Anordnung der
 * aktuellen Version (3.x) ist nicht im Detail geprüft.
 * Alle Positionen/Grössen in Design-Pixeln.
 */
export const DESIGN = { width: 1400, height: 860 };

export const LAYOUT = {
  titleBar: { height: 44, fontPx: 18 },
  toolbar: { height: 64, buttonHeight: 44, gap: 12, padX: 16, fontPx: 16 },
  unitPanel: { width: 300, headerHeight: 40, rowHeight: 76, padX: 12, fontPx: 15 },
  inspector: { width: 340, padX: 16, fontPx: 15, rowHeight: 44 },
  statusBar: { height: 32, fontPx: 14 },
  workspace: { pad: 24, cardWidth: 250, cardHeight: 210, gap: 30, columns: 2, fontPx: 15 },
  groupBar: { height: 70, gap: 12, fontPx: 15 }
};

/** Demo-Netz: drei LA4X und ein LA12X. // ANNAHME: Geräteauswahl und IP-Adressen frei gewählt. */
export const UNITS = [
  { id: 'la4x-1', name: 'LA4X L', type: 'LA4X', ip: '192.168.1.100', preset: '011 K2 70' },
  { id: 'la4x-2', name: 'LA4X R', type: 'LA4X', ip: '192.168.1.101', preset: '011 K2 70' },
  { id: 'la4x-3', name: 'LA4X SUB', type: 'LA4X', ip: '192.168.1.102', preset: '033 SB18_60' },
  { id: 'la12x-1', name: 'LA12X FILL', type: 'LA12X', ip: '192.168.1.103', preset: 'KARA II 70' }
];

export const PRESETS = ['011 K2 70', '012 K2 90', '020 KARA 70', '033 SB18_60']; // ANNAHME: gleiche Auswahl wie im LA4X-Modul

export const GROUPS = [
  { id: 'main', name: 'MAIN L/R', units: ['la4x-1', 'la4x-2'] },
  { id: 'subs', name: 'SUBS', units: ['la4x-3'] }
];

export const GAIN = { min: -60, max: 15, step: 0.5 };
export const SCAN_MS = 1800; // ANNAHME: Dauer der Suche in der Simulation

export function cssVariables() {
  const L = LAYOUT;
  return {
    'lnm-title-h': L.titleBar.height, 'lnm-title-font': L.titleBar.fontPx,
    'lnm-toolbar-h': L.toolbar.height, 'lnm-toolbar-btn-h': L.toolbar.buttonHeight, 'lnm-toolbar-gap': L.toolbar.gap, 'lnm-toolbar-pad': L.toolbar.padX, 'lnm-toolbar-font': L.toolbar.fontPx,
    'lnm-units-w': L.unitPanel.width, 'lnm-units-header-h': L.unitPanel.headerHeight, 'lnm-unit-row-h': L.unitPanel.rowHeight, 'lnm-units-pad': L.unitPanel.padX, 'lnm-units-font': L.unitPanel.fontPx,
    'lnm-insp-w': L.inspector.width, 'lnm-insp-pad': L.inspector.padX, 'lnm-insp-font': L.inspector.fontPx, 'lnm-insp-row-h': L.inspector.rowHeight,
    'lnm-status-h': L.statusBar.height, 'lnm-status-font': L.statusBar.fontPx,
    'lnm-ws-pad': L.workspace.pad, 'lnm-card-w': L.workspace.cardWidth, 'lnm-card-h': L.workspace.cardHeight, 'lnm-card-gap': L.workspace.gap, 'lnm-card-font': L.workspace.fontPx,
    'lnm-group-h': L.groupBar.height, 'lnm-group-gap': L.groupBar.gap, 'lnm-group-font': L.groupBar.fontPx
  };
}
