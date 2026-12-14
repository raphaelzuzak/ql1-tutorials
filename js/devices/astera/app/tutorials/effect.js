/**
 * Tutorial Astera App: Effekt (Programm) starten und anpassen.
 * Quelle: AsteraApp-Handbuch 8.6 „Changing the effect“ (Effekt wählen, Speed, Crossfade,
 * Stroboscope, Brightness) und „Getting started with the AsteraApp“ (Programs).
 */
export default {
  id: 'astera-effect',
  title: 'Effekt starten & anpassen',
  summary: 'Ein Programm auf einem Target starten und im Editor Effekt und Geschwindigkeit ändern.',
  steps: [
    { screen: 'targets', text: 'Wähle das Target, das den Effekt zeigen soll: „Tubes Bühne“.', target: 'aa-target-t1', advance: 'click' },
    { screen: 'targets-t1', text: 'Wechsle zum Reiter Programs.', target: 'aa-tab-programs', advance: 'click' },
    { screen: 'programs-t1', text: 'Tippe auf ein Programm, z. B. „Rainbow“: Es läuft sofort auf dem gewählten Target.', target: 'aa-program-rainbow', advance: 'click' },
    { screen: 'programs-running', text: 'Mit dem Stift öffnest du das Programm im Editor.', target: 'aa-program-edit-rainbow', advance: 'click' },
    { screen: 'editor-rainbow', text: 'Hier änderst du die Effektart (Static, Colour fade, Running light, Rainbow …). Dann „Weiter“.', target: 'aa-edit-kind', advance: 'next' },
    { text: 'Der Schieber Speed bestimmt, wie schnell der Effekt abläuft (Sekunden pro Durchlauf). Ziehe ihn, dann „Weiter“.', target: 'aa-edit-speed', advance: 'next' },
    { text: 'Mit „Save“ speicherst du die Änderung.', target: 'aa-edit-save', advance: 'click' }
  ]
};
