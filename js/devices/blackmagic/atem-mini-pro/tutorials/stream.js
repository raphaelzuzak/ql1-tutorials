/**
 * Tutorial ATEM Mini Pro: Streaming starten und beenden.
 * Quelle: ATEM Mini Manual, „Stream Buttons“ und „Direct Streaming via
 * Ethernet“: Dienst und Streaming-Schlüssel einmal in ATEM Software Control
 * („Output“) eintragen, danach „ON AIR“ zum Starten und „OFF“ zum Stoppen;
 * die Einstellung bleibt im Gerät gespeichert.
 */
export default {
  id: 'atem-stream',
  title: 'Streaming starten (ON AIR)',
  summary: 'Mit ON AIR live gehen, Status im Multiview prüfen und mit OFF beenden.',
  params: {},
  steps: [
    { text: 'Vorher einmalig: Ethernet-Kabel anschließen und in ATEM Software Control unter „Output“ den Dienst (z. B. YouTube/Twitch) und den Streaming-Schlüssel eintragen. Die Daten bleiben im ATEM gespeichert. Dann „Weiter“.', advance: 'next', screen: null },
    { text: 'Stelle VIDEO OUT auf M/V, damit du den Stream-Status im Multiview siehst.', target: 'atem-out-mv', advance: 'click' },
    { text: 'Beginne am besten mit einem Standbild oder FTB. Drücke dann ON AIR im Bereich STREAM: Die Taste leuchtet rot, der Stream läuft.', target: 'atem-stream-onair', advance: 'click' },
    { text: 'Die STREAM-Kachel im Multiview zeigt jetzt „● ON AIR“.', target: 'atem-mv-stream', advance: 'next' },
    { text: 'Zum Beenden: Drücke OFF im Bereich STREAM. Du musst dafür nicht zum Computer.', target: 'atem-stream-off', advance: 'click' }
  ]
};
