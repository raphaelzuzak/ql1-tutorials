/**
 * Tutorial grandMA3 light: Sequenz im Master-Bereich mit Go+ abfahren.
 * Quellen: grandMA3 User Manual 2.5 (help.malighting.com/grandMA3/2.5/HTML/)
 *  - qsg_cue_executor.html: "The master area always controls the selected
 *    sequence. The default function for the left fader is an output master."
 *    "Selecting the sequence … pressing Select and then one of the buttons
 *    associated with the executor" (cue_store.html)
 *  - do_control_master.html: Master-Fader 1 = Master, Master-Fader 2 =
 *    Crossfade der gewählten Sequenz; Go+, Go− und Pause [large] im unteren
 *    Teil des Master-Bereichs
 *  - key_go_p_l.html / key_pause_l.html: Go+ [large] → "Go+ Executor",
 *    Pause [large] → "Pause Executor"
 */
// UNSICHER: Demo-Sequenz 1 (Executor 201) mit vier Cues ist vorgegeben; das
// Sequence Sheet liegt hier auf Command Screen 6 (frei konfigurierbar).
export default {
  id: 'ma3-go-cue',
  title: 'Sequenz mit Go+ abfahren',
  summary: 'Sequenz mit Select wählen, Master-Fader 1 hochziehen und die Cues mit Go+, Pause und Go− [large] abfahren.',
  params: { executor: 201 },
  steps: [
    { text: 'Wähle die Sequenz: Drücke Select …', target: 'ma3-key-select', advance: 'click', screen: null },
    { text: '… und die Executor-Taste {executor}. Die Sequenz ist jetzt die gewählte („selected sequence“).', target: 'ma3-exec-key', advance: 'click' },
    { text: 'Der Master-Bereich steuert immer die gewählte Sequenz. Schiebe Master-Fader 1 (links) hoch – er ist ihr Pegel.', target: 'ma3-master-fader-1', advance: 'click' },
    { text: 'Drücke Go+ [large] unten im Master-Bereich: Der erste Cue startet.', target: 'ma3-master-go-plus', advance: 'click' },
    { text: 'Der laufende Cue ist im Sequence Sheet (Command Screen 6) grün markiert.', target: 'ma3-seq-current', advance: 'next' },
    { text: 'Drücke noch einmal Go+ [large] – der nächste Cue blendet mit seiner Fade-Zeit ein.', target: 'ma3-master-go-plus', advance: 'click' },
    { text: 'Pause [large] hält eine laufende Überblendung an.', target: 'ma3-master-pause', advance: 'click' },
    { text: 'Mit Go− [large] geht es einen Cue zurück.', target: 'ma3-master-go-minus', advance: 'click' }
  ]
};
