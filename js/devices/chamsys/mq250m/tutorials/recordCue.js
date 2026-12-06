/**
 * Tutorial MQ250M: Cue aufnehmen und starten.
 * Quellen: MagicQ-Handbuch, quick_start.html
 *  - "Setting Levels for Dimmers" (1 THRU 4 @ FULL ENTER)
 *  - "Recording a Cue" (RECORD + S-Taste des Playbacks, danach CLEAR,
 *    Fader hoch oder Flash; Cue ansehen: S-Taste, dann CUE)
 */
// ANNAHME: Die Köpfe aus dem Patch-Tutorial (1–4) sind gepatcht.
export default {
  id: 'mq-record-cue',
  title: 'Cue aufnehmen & starten',
  summary: 'Köpfe per Keypad auf FULL setzen, mit RECORD auf ein Playback speichern und starten.',
  params: { first: 1, last: 4, playback: 1 },
  steps: [
    { text: 'Köpfe {first} bis {last} auf volle Intensität: Tippe zuerst {first} …', target: 'mq-key-first', advance: 'click', screen: null },
    { text: '… dann THRU …', target: 'mq-key-thru', advance: 'click' },
    { text: '… {last} …', target: 'mq-key-last', advance: 'click' },
    { text: '… @ …', target: 'mq-key-at', advance: 'click' },
    { text: '… FULL …', target: 'mq-key-full', advance: 'click' },
    { text: '… und ENTER. Die Werte liegen jetzt im Programmer (Befehlszeile unten).', target: 'mq-key-enter', advance: 'click' },
    // Handbuch: "press RECORD and press the S button of the Playback"
    { text: 'Drücke RECORD …', target: 'mq-key-record', advance: 'click' },
    { text: '… und die S-Taste von Playback {playback}. Der Cue ist gespeichert.', target: 'mq-pb-s', advance: 'click' },
    // Handbuch: "first clear the programmer by pressing CLEAR"
    { text: 'Drücke CLEAR, um den Programmer zu leeren.', target: 'mq-key-clear', advance: 'click' },
    // Handbuch: "then raise the Playback fader or press the Playback flash button"
    { text: 'Ziehe Motorfader {playback} hoch (oder halte die FLASH-Taste darunter): Der Cue läuft. Dann „Weiter“.', target: 'mq-pb-fader', advance: 'next' },
    // Handbuch: "To view a recorded Cue, press the S button for the Playback, and then press CUE"
    { text: 'Zum Ansehen: S-Taste von Playback {playback} und dann CUE öffnet das Cue-Fenster.', target: 'mq-key-cue', advance: 'next' }
  ]
};
