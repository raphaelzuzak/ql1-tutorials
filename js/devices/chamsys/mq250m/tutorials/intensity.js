/**
 * Tutorial MQ250M: Köpfe wählen und Intensität setzen.
 * Quelle: MagicQ-Handbuch, quick_start.html
 *  - "Setting Levels for Dimmers": Befehle wie "1 @ 50 ENTER" und
 *    "1 THRU 4 @ FULL ENTER"; Intensity-Fenster über die INT-Taste mit
 *    einem Fader je Kopf (View Prog wirkt im Programmer); CLEAR leert den
 *    Programmer
 */
// ANNAHME: Kopf 1 ist gepatcht (Tutorial "Fixture patchen").
export default {
  id: 'mq-intensity',
  title: 'Kopf wählen & Intensität setzen',
  summary: 'Kopf per Keypad auf einen Pegel setzen, im Intensity-Fenster kontrollieren und den Programmer leeren.',
  params: { head: 1, tens: 5, ones: 0, level: 50 },
  steps: [
    // Handbuch: "Intensity Window by pressing the INT button"
    { text: 'Drücke INT. Das Intensity-Fenster zeigt einen Fader für jeden Kopf (View Prog).', target: 'mq-key-int', advance: 'click', screen: null },
    // Handbuch: "1 @ 50 ENTER"
    { text: 'Setze Kopf {head} per Befehl auf {level} %: Tippe zuerst {head} …', target: 'mq-key-head', advance: 'click', screen: 'intensity' },
    { text: '… dann @ …', target: 'mq-key-at', advance: 'click' },
    { text: '… {tens} …', target: 'mq-key-tens', advance: 'click' },
    { text: '… {ones} (ergibt {level}) …', target: 'mq-key-ones', advance: 'click' },
    { text: '… und ENTER.', target: 'mq-key-enter', advance: 'click' },
    // Handbuch: "When a fader is moved from 0 the channel in the programmer is activated – and the fader will turn red."
    { text: 'Der Fader von Kopf {head} ist rot: Der Wert liegt im Programmer. Alternativ setzt ein Tipp in die Fader-Spur den Pegel direkt. Dann „Weiter“.', target: 'mq-int-fader', advance: 'next', screen: 'intensity', screenParams: { applied: true } },
    // Handbuch: "Press the CLEAR soft button to clear the programmer."
    { text: 'Fertig? CLEAR leert den Programmer, der Kopf geht auf den Zustand seiner Playbacks zurück.', target: 'mq-key-clear', advance: 'click', screen: null }
  ]
};
