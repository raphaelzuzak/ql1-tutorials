/**
 * Tutorial V-8HD: Übergang wählen (TRANSITION: MIX/WIPE) und mit AUTO oder dem Video-Fader schalten.
 * Quelle: Reference Manual, Panel Descriptions 11–13.
 */
export default {
  id: 'v8hd-auto',
  title: 'Übergang wählen & mit AUTO überblenden',
  summary: 'MIX oder WIPE wählen, Quelle auf Preset legen und mit AUTO bzw. dem Video-Fader überblenden.',
  params: { input: 3 },
  steps: [
    { text: 'Die LEDs über TRANSITION zeigen den Übergang: MIX (weich überblenden) oder WIPE (Kante schiebt das Bild herein). Drücke TRANSITION, um umzuschalten.', target: 'v8hd-transition', advance: 'click', screen: null },
    { text: 'Lege Eingang {input} unten auf B/PST.', target: 'v8hd-b', advance: 'click' },
    { text: 'Drücke AUTO. Das Bild wird mit dem gewählten Effekt in der eingestellten Zeit (Menü TRANSITION TIME) auf Program übergeblendet.', target: 'v8hd-auto', advance: 'click' },
    { text: 'Von Hand geht es mit dem Video-Fader: ganz durchziehen = Übergang fertig, auf halbem Weg stehen lassen = Mischbild. Die LED am Fader-Ende zeigt den aktiven Bus.', target: 'v8hd-fader', advance: 'next' },
    { text: 'Fertig: PGM zeigt jetzt Eingang {input}.', target: 'v8hd-mv-pgm', advance: 'next' }
  ]
};
