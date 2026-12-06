/**
 * nlu/intents.js – Themen-Intents des QL1-Chats.
 *
 * Punktzahl = Summe der Gewichte aller gefundenen Konzepte (`signals`).
 * Sicherheit = Punktzahl / `full` (max. 1). Ab INTENT.minConfidence wird das
 * Tutorial gestartet, ab INTENT.suggestConfidence vorgeschlagen.
 * `requires`: jede Gruppe braucht mindestens eines ihrer Konzepte.
 * `reply` darf {channel}, {scene}, {mix}, {dca} enthalten.
 *
 * Neues Tutorial im Chat: Intent hier anlegen (Konzepte aus lexicon.js).
 */
export const INTENTS = [
  { id: 'automixer', tutorial: 'automixer', signals: { 'topic:automixer': 3 }, full: 3,
    reply: 'Der Automixer (Dugan) wird auf der QL1 im GEQ-Rack eingebunden und dann pro Kanal als Insert zugewiesen. Ich zeige dir die Schritte direkt auf der Konsole – folge der roten Markierung.' },
  { id: 'automixer-quick', tutorial: 'automixer-quick', requires: [['topic:automixer'], ['action:quick']], signals: { 'topic:automixer': 3, 'action:quick': 2 }, full: 4,
    reply: 'Kurzfassung: Automixer ins Rack und Kanal {channel} einschleifen.' },
  { id: 'automixer-params', tutorial: 'automixer-params', requires: [['topic:automixer', 'topic:weight', 'topic:override'], ['action:params', 'topic:weight', 'topic:override']], signals: { 'topic:automixer': 2, 'action:params': 2, 'topic:weight': 2, 'topic:override': 2 }, full: 4,
    reply: 'Ich zeige dir die Automixer-Parameter (Modus, WEIGHT, Gruppen, OVERRIDE) im Bearbeitungsfenster.' },
  { id: 'gain-hpf', tutorial: 'gain-hpf', signals: { 'topic:gain': 3, 'topic:hpf': 3, 'topic:phantom': 2 }, full: 3,
    reply: 'Gain und HPF für Kanal {channel}: erst einpegeln (CUE, Meter, PEAK), dann den Hochpass einschalten.' },
  { id: 'eq-basics', tutorial: 'eq-basics', signals: { 'topic:eq': 3 }, full: 3,
    reply: 'So bedienst du den 4-Band-EQ auf Kanal {channel}: Band wählen, FREQUENCY, Q und GAIN.' },
  { id: 'scene-store', tutorial: 'scene-store', requires: [['topic:scene']], signals: { 'topic:scene': 2, 'action:store': 2 }, full: 4,
    reply: 'Szene speichern: SCENE-Feld → Nummer wählen → STORE.' },
  { id: 'scene-recall', tutorial: 'scene-recall', requires: [['topic:scene']], signals: { 'topic:scene': 2, 'action:recall': 2 }, full: 4,
    reply: 'Szene abrufen: SCENE-Feld → Szene wählen → RECALL.' },
  { id: 'dante-patch', tutorial: 'dante-patch', signals: { 'topic:dante': 3 }, full: 3,
    reply: 'Dante-Patch: Ich starte auf der Rückseite (Dante-Buchsen) und zeige dir dann I/O DEVICE und den Kanal-Patch für Kanal {channel}.' },
  { id: 'sends-on-fader', tutorial: 'sends-on-fader', signals: { 'topic:sends': 3 }, full: 3,
    reply: 'Monitor-Mix mit SENDS ON FADER auf MIX {mix}: Die Fader regeln dann die Sends.' },
  { id: 'dca-mute', tutorial: 'dca-mute', signals: { 'topic:dca': 3, 'topic:mutegroup': 3 }, full: 3,
    reply: 'DCA- und Mute-Gruppen-Zuweisung für Kanal {channel}.' },
  { id: 'cue-solo', tutorial: 'cue-solo', signals: { 'topic:cue': 3 }, full: 3,
    reply: 'Vorhören mit CUE auf Kanal {channel}.' },
  { id: 'usb-save', tutorial: 'usb-save', requires: [['topic:usb']], signals: { 'topic:usb': 2, 'action:store': 2 }, full: 4,
    reply: 'Show auf USB speichern: SETUP → SAVE/LOAD → SAVE.' },
  { id: 'usb-load', tutorial: 'usb-load', requires: [['topic:usb']], signals: { 'topic:usb': 2, 'action:recall': 2 }, full: 4,
    reply: 'Show von USB laden: SETUP → SAVE/LOAD → LOAD.' },
  { id: 'guitar-pitch', tutorial: 'guitar-pitch', signals: { 'topic:octave': 3 }, full: 3,
    reply: 'Einen echten "Octaver" hat die QL1 nicht, aber der Effekt HQ.PITCH mit −12 Halbtönen klingt ähnlich. Ich zeige dir, wie du ihn auf Kanal {channel} als Insert einschleifst.' }
];
