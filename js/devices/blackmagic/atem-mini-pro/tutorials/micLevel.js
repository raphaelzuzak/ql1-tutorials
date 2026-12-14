/**
 * Tutorial ATEM Mini Pro: Mikrofon-Pegel einstellen.
 * Quelle: ATEM Mini Manual, „Controlling Audio“: Pfeiltasten je Eingang
 * erhöhen/senken den Pegel, zu laute Signale übersteuern (Clipping);
 * ON/OFF; Pegelanzeige im Multiview („Using the Multiview“).
 */
// UNSICHER: Schrittweite 1 dB je Tastendruck und die dB-Anzeige sind Annahmen der Simulation.
export default {
  id: 'atem-mic-level',
  title: 'Mikrofon-Pegel einstellen',
  summary: 'Pegel von MIC 1 mit ▲/▼ anpassen und im Multiview kontrollieren.',
  params: { mic: 'mic1', micLabel: 'MIC 1' },
  steps: [
    { text: 'Zuerst muss das Mikrofon aktiv sein: Drücke ON bei {micLabel}.', target: 'atem-audio-mic-on', advance: 'click', screen: null },
    { text: 'Zu leise? Drücke ▲ bei {micLabel}. Jeder Druck hebt den Pegel um 1 dB an.', target: 'atem-audio-mic-up', advance: 'click' },
    { text: 'Im Multiview (AUDIO-Kachel unten rechts) siehst du den Pegel als Balken und den dB-Wert von {micLabel}.', target: 'atem-mv-audio', advance: 'next' },
    { text: 'Zu laut oder übersteuert es? Drücke ▼ bei {micLabel}. Der Pegel sollte beim Sprechen nicht dauerhaft ganz oben anschlagen (Clipping klingt verzerrt).', target: 'atem-audio-mic-down', advance: 'click' },
    { text: 'Soll das Mikrofon ganz stumm sein, drücke OFF bei {micLabel}. Dann hörst du es nie, auch nicht mit AFV.', target: 'atem-audio-mic-off', advance: 'next' }
  ]
};
