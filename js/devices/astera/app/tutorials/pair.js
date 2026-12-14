/**
 * Tutorial Astera App: Bridge verbinden und Leuchten koppeln.
 * Quelle: Astera „Getting started with the AsteraApp“ (Pairing), „Connect to Astera lights“
 * (AsteraBox / Bluetooth Bridge): Bridge hinzufügen, Radio-PIN, „Pair with Lights“,
 * Leuchten zeigen sich nach Halten der Power-Taste (blaues Blinken) in der Liste.
 */
export default {
  id: 'astera-pair',
  title: 'Bridge verbinden & Leuchten koppeln',
  summary: 'AsteraBox als Bluetooth-Bridge hinzufügen und die Leuchten koppeln.',
  steps: [
    { screen: 'pair-empty', text: 'Die App steuert die Leuchten über eine Bluetooth-Bridge (AsteraBox oder eine Leuchte mit eingebauter Bridge). Noch ist keine eingerichtet. Tippe auf den Hinweis oben.', target: 'aa-bridge-chip', advance: 'click' },
    { screen: 'pair-bridges-empty', text: 'In der Bridge-Liste: Tippe auf „Add a Bluetooth Bridge“.', target: 'aa-bridge-add', advance: 'click' },
    { screen: 'pair-add-bridge', text: 'Schalte die AsteraBox ein (die blaue APP-Anzeige blinkt) und wähle „AsteraBox“.', target: 'aa-add-asterabox', advance: 'click' },
    { screen: 'pair-bridge-ready', text: 'Die App verbindet sich mit der Bridge. Sobald oben „connected“ steht, ist sie bereit. Dann „Weiter“.', target: 'aa-bridge-chip', advance: 'next' },
    { screen: 'pair-bridge-sheet', text: 'Öffne die Bridge noch einmal und tippe auf „Pair with Lights“. Halte vorher bei jeder Leuchte die Power-Taste gedrückt, bis sie blau blinkt.', target: 'aa-pair', advance: 'click' },
    { text: 'Die App sucht jetzt nach Leuchten in Reichweite. Das dauert einen Moment. Dann „Weiter“.', advance: 'next' },
    { screen: 'pair-done', text: 'Fertig: Alle gekoppelten Leuchten stehen im Reiter Lights – mit Modell, Signalstärke und Akku. Tippe eine Leuchte an, um sie auszuwählen.', target: 'aa-lights-list', advance: 'next' }
  ]
};
