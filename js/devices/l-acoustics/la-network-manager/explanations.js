/** l-acoustics/la-network-manager/explanations.js – Erklärfenster. */
export const EXPLANATIONS = {
  'lnm-title': { title: 'LA Network Manager', text: 'Software von L-Acoustics zur Steuerung und Überwachung von Verstärker-Controllern wie LA4X und LA12X über das L-NET-Netzwerk.' },
  'lnm-go-online': { title: 'Go Online', text: 'Verbindet die Software mit dem Netzwerk und sucht die angeschlossenen Geräte. Danach wirken Änderungen direkt auf die Geräte.', tip: 'Im Offline-Modus bereitest du eine Session vor, ohne dass Geräte verbunden sind.' }, // UNSICHER: genaue Beschriftung des Umschalters in der aktuellen Version
  'lnm-mode': { title: 'Status', text: 'Zeigt, ob LA Network Manager offline, bei der Suche oder online ist.' },
  'lnm-unit-list': { title: 'Units', text: 'Liste der Geräte mit Typ, IP-Adresse und Verbindungsstatus.' },
  'lnm-unit-*': { title: 'Gerät in der Liste', text: 'Wählt das Gerät aus, damit du rechts Preset, Mute und Gain einstellen kannst.' },
  'lnm-workspace': { title: 'Workspace', text: 'Arbeitsfläche mit den Geräten des Systems. Ein Klick auf ein Gerät wählt es aus.' },
  'lnm-card-*': { title: 'Gerät im Workspace', text: 'Zeigt Name, Typ, IP, geladenes Preset, Mute-Zustand der Ausgänge (rot = stumm) und Gain.' },
  'lnm-inspector': { title: 'Geräte-Details', text: 'Einstellungen des gewählten Geräts: Preset, Mute der Ausgänge und Gain.' },
  'lnm-preset-select': { title: 'Preset-Auswahl', text: 'Öffnet die Liste der Presets. Das gewählte Preset wird auf das Gerät geladen.' },
  'lnm-preset-menu': { title: 'Preset-Liste', text: 'Wähle das Preset, das zum angeschlossenen Lautsprecher passt.' },
  'lnm-preset-*': { title: 'Preset {1}', text: 'Lädt dieses Preset auf das gewählte Gerät. Danach sind die Ausgänge stumm.' }, // UNSICHER: Mute-Verhalten beim Laden aus der Software
  'lnm-mute-*': { title: 'Mute Ausgang', text: 'Schaltet einen Ausgang des gewählten Geräts stumm oder laut. Rot = stumm.' },
  'lnm-gain-up': { title: 'Gain +', text: 'Erhöht den Gain des gewählten Geräts um 0,5 dB.' }, // ANNAHME: Schrittweite der Simulation
  'lnm-gain-down': { title: 'Gain −', text: 'Senkt den Gain des gewählten Geräts um 0,5 dB.' },
  'lnm-gain-value': { title: 'Gain', text: 'Aktueller Gain des gewählten Geräts.' },
  'lnm-groups': { title: 'Gruppen', text: 'Gruppen fassen Geräte bzw. Ausgänge zusammen, um Mute und Gain gemeinsam zu steuern.' },
  'lnm-group-*-mute': { title: 'Gruppen-Mute', text: 'Schaltet alle Ausgänge der Gruppe stumm oder laut.' },
  'lnm-group-*-gain-up': { title: 'Gruppen-Gain +', text: 'Erhöht den Gain der Gruppe.' },
  'lnm-group-*-gain-down': { title: 'Gruppen-Gain −', text: 'Senkt den Gain der Gruppe.' },
  'lnm-group-*-gain': { title: 'Gruppen-Gain', text: 'Gain der Gruppe.' },
  'lnm-group-*': { title: 'Gruppe', text: 'Wählt die Gruppe aus.' },
  'lnm-status': { title: 'Statuszeile', text: 'Meldungen, z. B. wie viele Geräte gefunden wurden.' }
};
