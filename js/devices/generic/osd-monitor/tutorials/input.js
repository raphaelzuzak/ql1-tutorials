/**
 * Tutorial Monitor: Eingang wählen.
 * Grundlage: übliche Bedienung (INPUT-Taste öffnet die Eingangsliste,
 * Auswahl mit ▲/▼, Bestätigen mit OK; Eingangsname wird eingeblendet).
 */
export default {
  id: 'mon-input',
  title: 'Eingang wählen (HDMI, DisplayPort …)',
  summary: 'Mit INPUT die Eingangsliste öffnen und die Quelle wählen.',
  params: { source: 'DisplayPort' },
  steps: [
    { text: 'Drücke INPUT unten rechts am Rahmen.', target: 'mon-btn-input', advance: 'click', screen: 'monitor', screenParams: { banner: 'Kein Signal – HDMI 1' } },
    { text: 'Die Eingangsliste erscheint. Gehe mit ▼ zu {source}.', target: 'mon-btn-down', advance: 'click', screen: 'monitor', screenParams: { osd: 'input' } },
    { text: 'Bestätige mit OK.', target: 'mon-btn-ok', advance: 'click', screen: 'monitor', screenParams: { osd: 'input', inputCursor: '{source}' } },
    { text: 'Der Monitor schaltet um und blendet kurz den Eingangsnamen ein. Kein Bild? Kabel und Ausgabe am Zuspieler prüfen.', target: 'mon-screen', advance: 'next', screen: 'monitor', screenParams: { input: '{source}', banner: '{source}' } }
  ]
};
