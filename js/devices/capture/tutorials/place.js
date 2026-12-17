/** Tutorial Capture: Fixtures platzieren. */
export default {
  id: 'capture-place',
  title: 'Fixtures platzieren',
  summary: 'Aus der Bibliothek einen Scheinwerfer wählen und auf der Traverse platzieren.',
  steps: [
    { screen: 'library-fixtures', text: 'Öffne im Seitenpanel den Reiter „Bibliothek“. Auf dem Handy liegt er in der Leiste unter der Bühne.', target: 'cap-tab-library', advance: 'click' },
    { screen: 'library-fixtures', text: 'Wähle „Moving Head Spot“. Der Scheinwerfer ist jetzt zum Platzieren bereit.', target: 'cap-lib-mh-spot', advance: 'click' },
    { screen: 'library-armed-spot', text: 'Tippe auf die vordere Traverse, dort wo der Scheinwerfer hängen soll. Er wird automatisch auf die nächste freie DMX-Adresse gepatcht.', target: 'cap-truss', advance: 'click' },
    { screen: 'placed', text: 'Im Reiter „Design“ siehst du die Patch-Übersicht: Unit, Typ und DMX-Adresse (Universum.Adresse). Die Position änderst du im Reiter „Live“ mit „Position X“.', target: 'cap-patch', advance: 'next' }
  ]
};
