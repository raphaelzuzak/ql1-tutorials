/**
 * DM7 Tutorial: Gain & HPF einstellen.
 */
export default {
  id: 'dm7-gain-hpf',
  title: 'Gain & HPF einstellen',
  summary: 'Kanal wählen, Vorverstärker (HA Gain) & +48V prüfen und Hochpassfilter aktivieren.',
  params: { channel: 7 },
  steps: [
    {
      text: 'Wähle zuerst Kanal {channel} über die SEL-Taste aus, damit alle Parameter im Selected Channel und Touchscreen diesen Kanal steuern.',
      target: 'dm7-sel-ch',
      screen: null
    },
    {
      text: 'Öffne im Haupt-Touchscreen den Bereich HA / HPF (oder tippe auf die Karte HA / GAIN).',
      target: 'dm7-tab-gain',
      screen: null
    },
    {
      text: 'Für Kondensatormikrofone oder aktive DI-Boxen prüfst du hier die +48V Phantomspeisung. Bei dynamischen Mikros bleibt +48V aus.',
      target: 'dm7-scr-48v',
      screen: 'ha-gain',
      advance: 'next'
    },
    {
      text: 'Stelle den HA Gain so ein, dass das Signal sauber um −18 dBFS (Nominalpegel) liegt und nicht clippt. Tippe zum Testen auf +3 dB.',
      target: 'dm7-scr-gain-plus',
      screen: 'ha-gain'
    },
    {
      text: 'Aktiviere jetzt den Hochpassfilter (HPF), um Trittschall und tieffrequentes Rumpeln aus dem Mikrofon zu entfernen.',
      target: 'dm7-scr-hpf-on',
      screen: 'ha-gain'
    },
    {
      text: 'Passe die HPF-Frequenz nach Bedarf an (z. B. 80–120 Hz bei Gesang oder Sprache). Auf der echten DM7 geht das auch direkt am HPF-Encoder.',
      target: 'dm7-scr-hpf-up',
      screen: 'ha-gain'
    },
    {
      text: 'Fertig! Gain und Hochpassfilter für Kanal {channel} sind sauber eingerichtet.',
      target: null,
      screen: 'ha-gain'
    }
  ]
};
