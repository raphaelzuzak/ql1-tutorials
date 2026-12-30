/**
 * Tutorial: Mute Group am Midas M32 einrichten und nutzen.
 */
export default {
  id: 'm32-mute-group',
  title: 'Mute Group einrichten',
  summary: 'Mehrere Kanäle (z. B. alle Gesangsmikros) auf eine Mute-Gruppe legen und per Knopfdruck stummschalten.',
  params: { channel: 11 },
  steps: [
    { text: 'Drücke rechts neben dem 7"-Display auf MUTE GRP, um die Mute-Gruppen-Zuweisung zu öffnen.', target: 'm32-btn-muteg', advance: 'click', screen: null },
    { text: 'Wähle im Display Mute Group 1 (z. B. für Gesang/Moderation in Umbaupausen).', target: 'm32-screen-muteg-1', advance: 'click', screen: 'muteg-assign' },
    { text: 'Tippe auf SELECT bei Kanal {channel} (und weiteren gewünschten Kanälen), um sie Mute Group 1 zuzuweisen.', target: 'm32-ch-sel', advance: 'click', screen: 'muteg-assign' },
    { text: 'Drücke rechts im MUTE-GROUPS-Feld auf MG 1, um alle zugewiesenen Kanäle gleichzeitig stummzuschalten. Fertig!', target: 'm32-muteg-1', advance: 'click', screen: 'muteg-ready' }
  ]
};
