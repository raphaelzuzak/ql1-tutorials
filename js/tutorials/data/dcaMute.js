/**
 * Tutorial: Kanal einer DCA- und Mute-Gruppe zuweisen.
 * Quelle: QL Owner's Manual S. 41: SEL → Reiter DCA bzw. MUTE im SELECTED
 * CHANNEL VIEW → Gruppennummer drücken.
 */
export default {
  id: 'dca-mute',
  title: 'DCA & Mute-Gruppe',
  summary: 'Kanal einer DCA- und einer Mute-Gruppe zuweisen.',
  params: { channel: 1, dca: 1 },
  steps: [
    { text: 'Drücke [SEL] auf Kanal {channel}.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    { text: 'Wähle im Touchscreen den Reiter DCA.', target: 'screen-dca-tab', advance: 'click' },
    { text: 'Drücke die Taste {dca}: Kanal {channel} hängt jetzt an DCA {dca} (ein Fader für mehrere Kanäle).', target: 'screen-dca-button', advance: 'click' },
    { text: 'Wähle den Reiter MUTE.', target: 'screen-mute-tab', advance: 'click' },
    { text: 'Drücke die Taste {dca}: Kanal {channel} gehört zur Mute-Gruppe {dca} (alle gemeinsam stumm schalten).', target: 'screen-dca-button', advance: 'click' },
    { text: 'Für weitere Kanäle wiederholen. Fertig!', advance: 'next' }
  ]
};
