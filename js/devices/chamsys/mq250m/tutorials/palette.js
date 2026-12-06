/**
 * Tutorial MQ250M: Farb-Palette erstellen.
 * Quellen: MagicQ-Handbuch
 *  - quick_start.html "Selecting Heads" (1 THRU 4 ENTER; in anderen Modi
 *    1 THRU 4 @@), "Modifying Attributes" (Fenster Intensity/Position/Colour/
 *    Beam, X/Y-Encoder = Col Wheel 1/2) und "Recording a Palette": Attribute
 *    einstellen, RECORD drücken, Paletteneintrag antippen; Name: SET
 *  - palletes.html "Recording Palettes": Änderungen an einem Eintrag
 *    aktualisieren alle Cues, die ihn nutzen
 */
// ANNAHME: Die Köpfe 1–4 sind gepatcht (Tutorial "Fixture patchen").
// UNSICHER: Welcher Encoder am MQ250M die Funktion "X" (Col Wheel 1) trägt,
// ist nicht dokumentiert; wir markieren den ersten Attribut-Encoder.
export default {
  id: 'mq-palette',
  title: 'Farb-Palette erstellen',
  summary: 'Köpfe wählen, Farbe im Colour-Fenster einstellen und mit RECORD als Paletteneintrag speichern.',
  params: { first: 1, last: 4, palette: 9 },
  steps: [
    // Handbuch: "you can select the heads using 1 THRU 4 ENTER"
    { text: 'Wähle die Köpfe {first} bis {last}: Tippe zuerst {first} …', target: 'mq-key-first', advance: 'click', screen: null },
    { text: '… dann THRU …', target: 'mq-key-thru', advance: 'click' },
    { text: '… {last} …', target: 'mq-key-last', advance: 'click' },
    { text: '… und ENTER. (Je nach Programmiermodus statt ENTER zweimal @.) Die Statuszeile zeigt die Auswahl.', target: 'mq-key-enter', advance: 'click' },
    // Handbuch: "open the required window by selecting one of the Intensity, Colour, Beam or Position Windows"
    { text: 'Drücke COLOUR, um das Colour-Fenster zu öffnen. Dort stehen die Farbpaletten.', target: 'mq-key-colour', advance: 'click' },
    // Handbuch: "Modify the attributes of the heads until you are happy with them."
    { text: 'Stelle die Farbe ein, z. B. mit dem Encoder für Col Wheel 1. Dann „Weiter“.', target: 'mq-encoder-1', advance: 'next', screen: 'colour' },
    // Handbuch: "record the palette entry by pressing RECORD and then selecting the palette entry in the window"
    { text: 'Drücke RECORD …', target: 'mq-key-record', advance: 'click', screen: 'colour' },
    { text: '… und tippe im Colour-Fenster auf einen freien Paletteneintrag. Es werden nur Farb-Attribute der gewählten Köpfe gespeichert.', target: 'mq-colour-palette', advance: 'click', screen: 'colour' },
    // Handbuch: "To name the palette … press SET and select the palette entry"
    { text: 'Zum Benennen: Namen auf der Tastatur eintippen, SET drücken und den Eintrag antippen. Ohne Tastatur öffnet SET eine Bildschirmtastatur. Dann „Weiter“.', target: 'mq-key-set', advance: 'next', screen: 'colour', screenParams: { saved: true } },
    // Handbuch palletes.html: "the Cues and Cue Stacks will be updated to reflect the changes"
    { text: 'Der Eintrag ist gespeichert. Wird er später neu aufgenommen, aktualisiert MagicQ alle Cues, die ihn nutzen. Zum Schluss: CLEAR leert den Programmer.', target: 'mq-key-clear', advance: 'click', screen: null }
  ]
};
