/**
 * Tutorial QuickQ 20: Playback starten (Fader, Bump, Release).
 * Quelle (QuickQ-Handbuch v13, recorded-cues.html):
 *  - "Control Fixtures with Recorded Cues": Der Fader regelt die Intensität
 *    zwischen null und dem aufgenommenen Maximum; die Select-Taste unten am
 *    Fader wirkt als Flash-Taste.
 *  - "Activating Cues and Releasing Cues": Fader hoch = aktiv, Fader ganz
 *    unten = "released"; alle auf einmal über (Action) → (Release All);
 *    direkt gewählte Fixtures bleiben bis Clear.
 */
// UNSICHER: Das Handbuch nennt die Flash-Taste bei Cue-Fadern; die Bump-Taste
// unter den 10 Playback-Fadern wird hier gleich behandelt (Foto/Datenblatt).
export default {
  id: 'qq20-playback',
  title: 'Playback starten',
  summary: 'Aufgenommenen Cue per Fader oder Bump-Taste starten und wieder freigeben (Release).',
  params: { playback: 1 },
  steps: [
    // Rückfall aus dem Cue-Tutorial: ohne Grand Master bleibt es dunkel.
    { text: 'Vorher: Der Grand Master muss oben stehen, sonst bleibt die Bühne dunkel. Dann „Weiter“.', target: 'qq20-grand-master', advance: 'next', screen: null },
    // Handbuch: "started and stopped … by raising and lowering the playback faders"
    { text: 'Ziehe Playback-Fader {playback} hoch. Der Cue ist jetzt aktiv; der Fader regelt die Intensität bis zum aufgenommenen Maximum. Dann „Weiter“.', target: 'qq20-playback-fader', advance: 'next' },
    // Handbuch: "select buttons … act as Flash Buttons and will instantly apply the maximum recorded intensity"
    { text: 'Zum kurzen Aufblitzen: Drücke die Bump-Taste unter Playback-Fader {playback}. Der Cue läuft sofort mit voller Intensität.', target: 'qq20-playback-bump', advance: 'click' },
    // Handbuch: "returning their faders to the bottom of their travel"
    { text: 'Zum Stoppen ziehst du den Fader ganz nach unten: Der Cue ist „released“. Dann „Weiter“.', target: 'qq20-playback-fader', advance: 'next' },
    // Handbuch: "all at once from the (Action) menu and then (Release All)"
    { text: 'Alle Cues auf einmal freigeben: Tippe im Touchscreen auf Action …', target: 'qq20-screen-action', advance: 'click' },
    { text: '… und dann auf „Release All“.', target: 'qq20-action-release-all', advance: 'click', screen: 'action' },
    // Handbuch: "This does not affect values captured by fixtures directly selected."
    { text: 'Wichtig: Direkt gewählte (captured) Fixtures bleiben bestehen. Sie hörst du erst nach Clear nicht mehr.', target: 'qq20-screen-clear', advance: 'click', screen: null }
  ]
};
