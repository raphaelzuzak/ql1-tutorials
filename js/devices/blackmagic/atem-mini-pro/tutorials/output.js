/**
 * Tutorial ATEM Mini Pro: Ausgang (VIDEO OUT) und Multiview wählen.
 * Quelle: ATEM Mini Manual, „Setting the HDMI Output using the Video Out
 * Buttons“: Standard am Mini Pro ist das Multiview; die Tasten schalten
 * HDMI-Eingänge (z. B. für Einzelaufnahmen), Program oder Multiview auf den
 * HDMI-Ausgang. „Using the Multiview“: alle Eingänge, Program, Preview,
 * Aufnahme-, Stream- und Audiostatus.
 */
export default {
  id: 'atem-output',
  title: 'Ausgang & Multiview wählen (VIDEO OUT)',
  summary: 'HDMI-Ausgang auf Program, einen einzelnen Eingang und zurück auf das Multiview schalten.',
  params: { out: '3', outLabel: '3' },
  steps: [
    { text: 'Der HDMI-Ausgang zeigt ab Werk das Multiview (M/V): alle Eingänge, Preview, Program und Status. Mit VIDEO OUT wählst du, was dieser Ausgang zeigt – z. B. für Beamer oder Monitor.', target: 'atem-monitor', advance: 'next', screen: null },
    { text: 'Drücke PGM: Der Ausgang zeigt nur noch das Programmbild (z. B. für den Beamer im Saal).', target: 'atem-out-pgm', advance: 'click' },
    { text: 'Der Monitor zeigt jetzt nur das Sendebild, keine Kacheln mehr.', target: 'atem-monitor', advance: 'next' },
    { text: 'Drücke {outLabel}: Der Ausgang zeigt Eingang {outLabel} einzeln – praktisch für eine Einzelaufnahme einer Kamera.', target: 'atem-out', advance: 'click' },
    { text: 'Drücke M/V, um wieder das Multiview zu sehen.', target: 'atem-out-mv', advance: 'click' }
  ]
};
