/**
 * Tutorial MQ250M: Gruppe erstellen.
 * Quelle: MagicQ-Handbuch, quick_start.html
 *  - "Selecting Heads" (1 THRU 4 ENTER)
 *  - "Selecting heads from the Group/Heads Window": VIEW GROUPS / VIEW HEADS /
 *    VIEW ELEMENTS
 *  - "Recording a Group": Köpfe wählen, auf VIEW GROUPS wechseln, RECORD und
 *    Gruppe antippen; "Naming a Group": Name eintippen, SET, antippen;
 *    "Recalling a Group": Antippen wählt alle Köpfe (SHIFT für mehrere)
 */
export default {
  id: 'mq-group',
  title: 'Gruppe erstellen',
  summary: 'Köpfe wählen und im Group-Fenster mit RECORD als Gruppe speichern.',
  params: { first: 1, last: 4, groupSlot: 7 },
  steps: [
    { text: 'Wähle die Köpfe {first} bis {last}: Tippe zuerst {first} …', target: 'mq-key-first', advance: 'click', screen: null },
    { text: '… dann THRU …', target: 'mq-key-thru', advance: 'click' },
    { text: '… {last} …', target: 'mq-key-last', advance: 'click' },
    { text: '… und ENTER.', target: 'mq-key-enter', advance: 'click' },
    // Handbuch: "Group Window" (GROUP-Taste)
    { text: 'Drücke GROUP, um das Group-Fenster zu öffnen.', target: 'mq-key-group', advance: 'click' },
    // Handbuch: "Change to the VIEW GROUPS view."
    { text: 'Wechsle mit dem Soft-Button VIEW GROUPS in die Gruppenansicht.', target: 'mq-group-view-groups', advance: 'click', screen: 'group' },
    // Handbuch: "Press RECORD and then select the group you wish to record"
    { text: 'Drücke RECORD …', target: 'mq-key-record', advance: 'click', screen: 'group' },
    { text: '… und tippe auf einen freien Gruppeneintrag. Die Gruppe ist gespeichert.', target: 'mq-group-cell', advance: 'click', screen: 'group' },
    // Handbuch "Naming a Group": "key in the name, press SET, and press the touch screen"
    { text: 'Zum Benennen: Namen eintippen, SET drücken und die Gruppe antippen. Dann „Weiter“.', target: 'mq-key-set', advance: 'next', screen: 'group', screenParams: { saved: true } },
    // Handbuch "Recalling a Group"
    { text: 'Abrufen: Tippe die Gruppe an. Alle ihre Köpfe sind gewählt, alle anderen abgewählt. Mit SHIFT wählst du mehrere Gruppen. Dann „Weiter“.', target: 'mq-group-cell', advance: 'next', screen: 'group', screenParams: { saved: true } }
  ]
};
