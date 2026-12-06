/**
 * Tutorial MQ250M: Playback starten (Fader, FLASH, Release).
 * Quelle: MagicQ-Handbuch, playback.html
 *  - "Activating and Releasing Playbacks": Fader über null aktiviert den Cue
 *    Stack, zurück auf null gibt ihn frei; FLASH aktiviert beim Drücken und
 *    gibt beim Loslassen frei; sonst GO zum Aktivieren
 *  - "Fader Control": Der Fader regelt die HTP-Kanäle des aktuellen Cues
 *  - "Release": SHIFT + RELEASE gibt alle Playbacks frei
 *  - quick_start.html "Recording a Cue": Playback-Fader hoch oder FLASH
 */
// UNSICHER: Eine eigene RELEASE-Taste ist im Foto/Datenblatt des MQ250M nicht
// eindeutig zu sehen; der letzte Schritt nennt sie nur im Text.
export default {
  id: 'mq-playback',
  title: 'Playback starten',
  summary: 'Aufgenommenen Cue per Motorfader oder FLASH-Taste starten und wieder freigeben.',
  params: { playback: 1 },
  steps: [
    { text: 'Vorher: Der Grand Master muss oben stehen, sonst bleibt es dunkel. Dann „Weiter“.', target: 'mq-grand-master', advance: 'next', screen: null },
    // Handbuch: "activated when the fader is raised above zero"
    { text: 'Ziehe Motorfader {playback} über null: Der Cue Stack ist aktiv. Der Fader regelt die Intensität (HTP-Kanäle). Dann „Weiter“.', target: 'mq-pb-fader', advance: 'next' },
    // Handbuch: "activated when a flash button is pressed and then deactivated when the button is released"
    { text: 'Zum kurzen Aufblitzen: Halte die FLASH-Taste unter Fader {playback}. Beim Loslassen wird der Cue wieder freigegeben.', target: 'mq-pb-flash', advance: 'click' },
    // Handbuch: "released when it is returned to zero"
    { text: 'Zum Stoppen ziehst du den Fader zurück auf null: Der Playback ist „released“. Dann „Weiter“.', target: 'mq-pb-fader', advance: 'next' },
    // Handbuch: "the playback can be activated by pressing the GO button" (Optionen ohne Fader-/Flash-Aktivierung)
    { text: 'Ist das Playback so eingestellt, dass Fader und FLASH nicht aktivieren, startest du es mit GO (▶) über dem Fader.', target: 'mq-pb-go', advance: 'click' },
    // Handbuch: "Pressing SHIFT + RELEASE releases all playbacks simultaneously"
    { text: 'Alle Playbacks auf einmal freigeben: SHIFT + RELEASE. Halte dafür SHIFT gedrückt. Dann „Weiter“.', target: 'mq-key-shift', advance: 'next' }
  ]
};
