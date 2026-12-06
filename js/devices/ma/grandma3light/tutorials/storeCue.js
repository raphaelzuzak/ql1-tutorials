/**
 * Tutorial grandMA3 light: Cue speichern und abspielen.
 * Quellen: grandMA3 User Manual 2.5 (help.malighting.com/grandMA3/2.5/HTML/)
 *  - qsg_cue_executor.html "Store Cues and Use Executors": "Give the fixtures
 *    100% intensity. Press the Store … and then the executor button 202. …
 *    the grandMA3 software automatically created a new cue 1 in a new
 *    sequence and assigned the sequence as the object on executor 202."
 *    Sequenz 1 liegt in einer neuen Show bereits auf Executor 201.
 *  - cue_store.html "Store Cues": "press Store, followed by pressing the
 *    executor button where the sequence, with the cue, should be stored."
 *  - key_clear.html: "Pressing Clear executes ClearSelection … Clear Clear
 *    executes ClearActive"
 *  - executor_assign.html: Standardbelegung Taste = Go+, Fader = Master
 *  - Befehlszeile: Fixture 1 Thru 4 At Full Please (Keys "Fixture", "Thru",
 *    "At", "Full", "Please")
 */
export default {
  id: 'ma3-store-cue',
  title: 'Cue speichern und abspielen',
  summary: 'Fixtures auf 100 % setzen, mit Store auf einen Executor speichern, Programmer leeren und per Fader + Go+ abspielen.',
  params: { first: 1, last: 4, executor: 202 },
  steps: [
    { text: 'Wähle die Fixtures über die Befehlszeile. Drücke Fixture …', target: 'ma3-key-fixture', advance: 'click', screen: null },
    { text: '… {first} …', target: 'ma3-key-first', advance: 'click' },
    { text: '… Thru …', target: 'ma3-key-thru', advance: 'click' },
    { text: '… {last} …', target: 'ma3-key-last', advance: 'click' },
    { text: '… dann At …', target: 'ma3-key-at', advance: 'click' },
    { text: '… Full (100 % Intensität) …', target: 'ma3-key-full', advance: 'click' },
    { text: '… und Please. In der Befehlszeile steht „Fixture {first} Thru {last} At Full“ – die Werte liegen jetzt im Programmer.', target: 'ma3-key-please', advance: 'click' },
    { text: 'Drücke Store …', target: 'ma3-key-store', advance: 'click' },
    { text: '… und dann die Executor-Taste {executor} (zwei Striche, unter dem zweiten Fader). Auf dem leeren Executor legt die grandMA3 automatisch eine neue Sequenz mit Cue 1 an.', target: 'ma3-exec-key', advance: 'click' },
    { text: 'Im Letterbox-Screen über den Executoren steht jetzt die neue Sequenz auf {executor}.', target: 'ma3-letterbox-exec', advance: 'next' },
    { text: 'Leere den Programmer: Clear (hebt die Auswahl auf) …', target: 'ma3-key-clear', advance: 'click' },
    { text: '… und noch einmal Clear (ClearActive – die Werte verlassen den Programmer, die Fixtures gehen aus).', target: 'ma3-key-clear', advance: 'click' },
    { text: 'Schiebe den Fader von Executor {executor} hoch – er ist der Master der Sequenz.', target: 'ma3-exec-fader', advance: 'click' },
    { text: 'Drücke die Executor-Taste {executor}: Sie löst Go+ aus, Cue 1 läuft. Achte darauf, dass der Grand Master (Knob rechts oben) aufgedreht ist.', target: 'ma3-exec-key', advance: 'click' }
  ]
};
