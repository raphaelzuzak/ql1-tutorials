/**
 * Tutorial Astera App: Gruppe (Target) anlegen.
 * Quelle: Astera „Getting started with the AsteraApp“ (Targets: Sync set, Flow set,
 * Individual lights; Leuchten per ON/OFF-Taste oder Antippen wählen; Namen vergeben).
 */
export default {
  id: 'astera-group',
  title: 'Gruppe (Target) anlegen',
  summary: 'Leuchten zu einem Sync set zusammenfassen und benennen.',
  steps: [
    { screen: 'targets', text: 'Im Reiter Targets liegen deine Gruppen. Tippe auf „+“, um eine neue anzulegen.', target: 'aa-target-add', advance: 'click' },
    { screen: 'new-target', text: 'Wähle die Art: „Sync set“ = alle Leuchten machen dasselbe, „Flow set“ = ein Effekt läuft über die Leuchten, „Individual lights“ = jede einzeln.', target: 'aa-newtype-sync', advance: 'click' },
    { screen: 'pick-lights', text: 'Tippe die Leuchten an, die zur Gruppe gehören. (An der Leuchte geht das auch mit der ON/OFF-Taste.)', target: 'aa-pick-list', advance: 'click' },
    { screen: 'pick-two', text: 'Bestätige die Auswahl mit „OK“.', target: 'aa-pick-ok', advance: 'click' },
    { screen: 'name-target', text: 'Gib der Gruppe einen Namen, z. B. „Boden links“. Dann „Weiter“.', target: 'aa-name-input', advance: 'next' },
    { text: 'Mit „OK“ ist das Target angelegt.', target: 'aa-name-ok', advance: 'click' },
    { screen: 'target-created', text: 'Das neue Target ist gewählt. Programme und Farben gehen jetzt an diese Gruppe.', target: 'aa-targets-list', advance: 'next' }
  ]
};
