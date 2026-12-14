/**
 * Tutorial V-1HD: Regiemonitor am PREVIEW-Ausgang einrichten (SETUP › PREVIEW OUT).
 * Quelle: Owner's Manual „Switching the View Mode of Preview Output“, Menu List (PREVIEW OUT:
 * MULTI-VIEW, OUTPUT, PREVIEW); SETUP-Menü = (TAP) BPM 2 s halten.
 */
export default {
  id: 'v1hd-preview-out',
  title: 'Regiemonitor einrichten (PREVIEW OUT)',
  summary: 'Monitor am PREVIEW-Ausgang anschließen und im SETUP-Menü die Ansicht wählen.',
  params: { viewId: 'multi-view', view: 'MULTI-VIEW' },
  steps: [
    { text: 'Schließe den Regiemonitor am PREVIEW-Ausgang an (Beamer/Stream gehören an HDMI OUTPUT).', target: 'v1hd-preview-out', advance: 'next', screen: null },
    { text: 'Halte (TAP) BPM zwei Sekunden gedrückt: Das SETUP-Menü erscheint am PREVIEW-Monitor (hier genügt Antippen).', target: 'v1hd-bpm', advance: 'click' },
    { text: 'Wähle „PREVIEW OUT“ (am Gerät mit TRANSFORMER ▲/▼).', target: 'v1hd-menu-preview-out', advance: 'click', screen: 'setup' },
    { text: 'Wähle „{view}“: MULTI-VIEW = alle vier Eingänge, OUTPUT = Programmbild, PREVIEW = nächstes Bild (am Gerät mit dem A/B-Fader).', target: 'v1hd-menu-pvwout', advance: 'click', screen: 'setup-preview-out' },
    { text: 'Drücke (TAP) BPM, um das Menü zu schließen.', target: 'v1hd-bpm', advance: 'click' },
    { text: 'Fertig: Der PREVIEW-Monitor zeigt jetzt {view}.', target: 'v1hd-multiview', advance: 'next', screen: null }
  ]
};
