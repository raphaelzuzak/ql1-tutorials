/**
 * Tutorial: Monitor-Mix mit SENDS ON FADER.
 * Quelle: QL Owner's Manual S. 22: MIX-Taste in der SENDS ON FADER-Sektion
 * drücken (leuchtet), erneut drücken → SOF-Modus (blinkt, Fader = Send-Pegel),
 * blinkende Taste drücken zum Beenden.
 */
export default {
  id: 'sends-on-fader',
  title: 'Monitor-Mix (Sends on Fader)',
  summary: 'Mit den Fadern die Sends auf einen MIX-Bus (Monitor) einstellen.',
  params: { mix: 1, channel: 1 },
  steps: [
    { text: 'Drücke in der SENDS ON FADER-Sektion die Taste MIX {mix}.', target: 'sof-key', advance: 'click', screen: null },
    { text: 'Drücke dieselbe Taste noch einmal: Sie blinkt, die Konsole ist im SENDS ON FADER-Modus.', target: 'sof-key', advance: 'click' },
    { text: 'Die Fader regeln jetzt, wie viel jeder Kanal auf MIX {mix} (z. B. Monitor 1) schickt. Stelle Kanal {channel} ein. Dann "Weiter".', target: 'strip-fader', advance: 'next' },
    { text: 'Alternativ lässt sich der Bus auch im Touchscreen über SENDS ON FADER wählen. Dann "Weiter".', target: 'screen-sends-on-fader', advance: 'next' },
    { text: 'Fertig? Drücke die blinkende Taste MIX {mix}, um zurück zum normalen Fader-Modus zu kommen.', target: 'sof-key', advance: 'click' }
  ]
};
