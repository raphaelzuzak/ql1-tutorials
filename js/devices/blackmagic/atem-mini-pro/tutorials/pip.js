/**
 * Tutorial ATEM Mini Pro: Bild-in-Bild (Picture in Picture) setzen.
 * Quelle: ATEM Mini Manual, „Using Picture in Picture“: Eingang 1 ist die
 * PIP-Quelle, Hauptbild an einem anderen Eingang, am Bedienfeld „ON“ drücken,
 * mit den Positionstasten die Ecke wählen.
 */
// UNSICHER: Die vier Positionstasten sind nachempfunden (Handbuch: „any of the position buttons“).
export default {
  id: 'atem-pip',
  title: 'Bild-in-Bild setzen (PIP)',
  summary: 'Eingang 1 als kleines Bild über das Hauptbild legen, Ecke wählen, wieder ausschalten.',
  params: { input: 1, pipPos: 'tl', pipPosName: 'oben links' },
  steps: [
    { text: 'Vorher: Das kleine Bild (z. B. der Moderator) muss an HDMI-Eingang 1 hängen – Eingang 1 ist die feste PIP-Quelle. Das Hauptbild liegt an einem anderen Eingang.', target: 'atem-input', advance: 'next', screen: null },
    { text: 'Das Hauptbild darf nicht Eingang 1 sein. Läuft im PROGRAM-Fenster noch Eingang 1, drücke Eingang 2 und dann CUT. Dann „Weiter“.', target: 'atem-mv-program', advance: 'next' },
    { text: 'Drücke ON im Bereich PICTURE IN PICTURE. Das kleine Bild erscheint im Hauptbild.', target: 'atem-pip-on', advance: 'click' },
    { text: 'Im PROGRAM-Fenster siehst du Eingang 1 klein mit weißem Rahmen über dem Hauptbild.', target: 'atem-mv-program', advance: 'next' },
    { text: 'Verschiebe es: Drücke die Positionstaste {pipPosName}. Das Bild springt in diese Ecke.', target: 'atem-pip-pos', advance: 'click' },
    { text: 'Zum Beenden: Drücke OFF im Bereich PICTURE IN PICTURE. Das kleine Bild verschwindet.', target: 'atem-pip-off', advance: 'click' }
  ]
};
