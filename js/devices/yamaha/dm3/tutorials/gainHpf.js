/**
 * DM3 Tutorial: Gain & HPF einstellen.
 * Quelle: Yamaha DM3 Reference Manual – HPF liegt im EQ-Screen (HPF ON → HPF Handle → TOUCH AND TURN).
 */
export default {
  id: 'dm3-gain-hpf',
  title: 'Gain & HPF einstellen',
  summary: 'HA Gain & +48V im Input-Screen einstellen, dann HPF im EQ-Screen mit TOUCH AND TURN regeln.',
  params: { channel: 6 },
  steps: [
    {
      text: 'Wähle zuerst Kanal {channel} über die SEL-Taste aus, damit der 9″-Touchscreen diesen Kanal anzeigt.',
      target: 'dm3-sel-ch',
      screen: null
    },
    {
      text: 'Öffne im Touchscreen den Bereich INPUT, um Vorverstärker (HA Gain) und +48V Phantomspeisung zu prüfen.',
      target: 'dm3-tab-input',
      screen: null
    },
    {
      text: 'Prüfe bei Kondensatormikros oder aktiven DI-Boxen die +48V Phantomspeisung (bei dynamischen Mikros aus lassen).',
      target: 'dm3-scr-48v',
      screen: 'input',
      advance: 'next'
    },
    {
      text: 'Tippe das Gain-Feld an (oder erhöhe um +3 dB), um den Eingangspegel sauber einzupegeln. Anschließend kannst du ihn mit [TOUCH AND TURN] feinregeln.',
      target: 'dm3-scr-gain-field',
      screen: 'input'
    },
    {
      text: 'Auf der DM3 sitzt der Hochpassfilter (HPF) im EQ-Screen! Tippe auf „Zum EQ / HPF-Screen →“.',
      target: 'dm3-scr-goto-eq',
      screen: 'input'
    },
    {
      text: 'Schalte den HPF-Button auf ON, um Trittschall und tieffrequentes Rumpeln auszublenden.',
      target: 'dm3-scr-hpf-on',
      screen: 'eq'
    },
    {
      text: 'Tippe das HPF-Handle an und drehe dann rechts den [TOUCH AND TURN]-Regler (Wert erscheint oben rechts im Display).',
      target: 'dm3-enc-tnt',
      screen: 'eq'
    },
    {
      text: 'Fertig! Gain und Hochpassfilter für Kanal {channel} sind auf der DM3 korrekt eingestellt.',
      target: null,
      screen: 'eq'
    }
  ]
};
