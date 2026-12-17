/** Tutorial Capture: Licht steuern. */
export default {
  id: 'capture-control',
  title: 'Licht steuern',
  summary: 'Scheinwerfer anwählen, Intensität, Farbe und Pan/Tilt einstellen.',
  steps: [
    { screen: 'select-fixture', text: 'Tippe auf der Bühne einen Scheinwerfer an, um ihn auszuwählen. Der gewählte Scheinwerfer bekommt einen gelben Ring.', target: 'cap-fixture', advance: 'click' },
    { screen: 'live-selected', text: 'Im Reiter „Live“ ziehst du den Regler „Intensität“ hoch. Der Lichtkegel wird heller. Dann „Weiter“.', target: 'cap-intensity', advance: 'next' },
    { text: 'Wähle eine Farbe. Der Lichtkegel und der Lichtfleck auf der Bühne übernehmen sie sofort.', target: 'cap-color', advance: 'click' },
    { text: 'Mit „Pan“ schwenkst du einen Moving Head zur Seite, mit „Tilt“ nach vorne oder hinten. Dann „Weiter“.', target: 'cap-pan', advance: 'next' }
  ]
};
