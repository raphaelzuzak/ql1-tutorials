/**
 * Tutorial: Automixer-Parameter verstehen (Dugan).
 * Quelle: QL Owner's Manual S. 38 (Rack-Container öffnen, Pegel, WEIGHT).
 */
// UNSICHER: Die Bedeutung von AUTO/MANUAL/MUTE, Gruppen a/b/c, OVERRIDE und der
// Automix-Gain-Anzeige folgt der allgemeinen Dugan-Logik; der QL Owner's
// Manual beschreibt sie nicht im Detail (siehe QL Reference Manual).
export default {
  id: 'automixer-params',
  title: 'Automixer-Parameter',
  summary: 'WEIGHT, Kanalmodus, Gruppen, OVERRIDE und Gain-Anzeige erklärt.',
  params: { channel: 1 },
  steps: [
    { text: 'Drücke auf dem Touchscreen auf RACK.', target: 'screen-rack', advance: 'click', screen: null },
    { text: 'Drücke den Rack-Container mit dem Automixer. Das Bearbeitungsfenster öffnet sich.', target: 'rack-container-1', advance: 'click', screen: 'virtual-rack-geq-automixer' },
    { text: 'AUTOMIXER ON: schaltet den ganzen Automixer ein/aus. Aus = alle Kanäle laufen unverändert durch.', target: 'automixer-active', advance: 'next', screen: 'automixer-edit' },
    { text: 'Kanalmodus: AUTO = automatisch geregelt, MANUAL = Kanal läuft ungeregelt durch (z. B. Musik), MUTE = stumm.', target: 'automixer-mode-1', advance: 'next' },
    { text: 'WEIGHT gleicht die Empfindlichkeit an: leise Sprecher etwas höher, Mikrofone in lauter Umgebung niedriger. Ziel: bei Stille zeigen alle Kanäle ähnlich viel Automix-Gain.', target: 'automixer-weight-1', advance: 'next' },
    { text: 'Gruppe (a/b/c): Kanäle einer Gruppe teilen sich die Verstärkung untereinander, z. B. zwei getrennte Räume.', target: 'automixer-group-1', advance: 'next' },
    { text: 'OVERRIDE: Kanal bekommt sofort volle Verstärkung, alle anderen werden gedämpft – z. B. für den Moderator.', target: 'automixer-override-1', advance: 'next' },
    { text: 'Automix-Gain-Anzeige: so stark regelt der Automixer den Kanal gerade. Wer spricht, hat ~0 dB, die anderen werden gedämpft. Fertig!', target: 'automixer-gain-1', advance: 'next' }
  ]
};
