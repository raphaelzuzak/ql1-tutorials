/**
 * DM3 Tutorial: Dante-Patch (nur DM3 Dante-Version!).
 * Quelle: Yamaha DM3 Reference Manual (SETUP → PATCH → DANTE PATCH).
 * // ANNAHME: Vereinfachte 4×4-Matrix für Tio1608-D2 auf DM3 Input CH 1–4.
 */
export default {
  id: 'dm3-dante-patch',
  title: 'Dante-Patch (nur DM3 Dante)',
  summary: 'Stagebox (z. B. Tio1608-D2) über SETUP › DANTE PATCH auf DM3-Eingänge patchen.',
  params: { channel: 1, danteCh: 2 },
  steps: [
    {
      text: 'Wichtig vorab: Dante-Patching gibt es nur bei der DM3 (Dante-Version) – die DM3 Standard hat keinen Dante-Port! Öffne SETUP / PATCH im 9″-Touchscreen.',
      target: 'dm3-tab-setup',
      screen: null
    },
    {
      text: 'Im Bereich DANTE PATCH weist du den DM3-Eingängen (Zeilen) die Dante-Kanäle deiner Stagebox (Spalten, z. B. Tio1608-D2) zu. Tippe auf CH {channel} ← Tio {danteCh}.',
      target: 'dm3-patch-cell',
      screen: 'setup-patch'
    },
    {
      text: 'Die Verbindung ist gepatcht (lila markiert). Schließe das Fenster, um das Signal auf dem Kanal zu kontrollieren.',
      target: 'dm3-scr-close',
      screen: 'setup-patch'
    },
    {
      text: 'Fertig! Dante-Kanal {danteCh} der Stagebox liegt nun auf DM3-Kanal {channel}.',
      target: null,
      screen: null
    }
  ]
};
