/**
 * DM7 Tutorial: 4-Band EQ nutzen.
 */
export default {
  id: 'dm7-eq',
  title: 'EQ einstellen (4-Band PEQ)',
  summary: 'Equalizer öffnen, EQ aktivieren, Frequenzband wählen und Klang formen.',
  params: { channel: 7 },
  steps: [
    {
      text: 'Wähle Kanal {channel} über die SEL-Taste aus.',
      target: 'dm7-sel-ch',
      screen: null
    },
    {
      text: 'Tippe im Haupt-Touchscreen auf den Reiter EQ, um den 4-Band-Parametric-EQ zu öffnen.',
      target: 'dm7-tab-eq',
      screen: null
    },
    {
      text: 'Prüfe, ob der EQ eingeschaltet ist (EQ ON). Über diese Taste kannst du den EQ auch schnell im A/B-Vergleich umgehen.',
      target: 'dm7-scr-eq-on',
      screen: 'eq',
      advance: 'next'
    },
    {
      text: 'Wähle das Band HI-MID aus, um Präsenz oder Schärfe im Mittel-Hochtonbereich zu bearbeiten.',
      target: 'dm7-scr-eq-band-himid',
      screen: 'eq'
    },
    {
      text: 'Senke oder hebe das gewählte Band behutsam an – z. B. +2 dB für mehr Sprachverständlichkeit (oder absenken bei Schärfe).',
      target: 'dm7-scr-eq-gain-plus',
      screen: 'eq'
    },
    {
      text: 'Mit dem großen TOUCH & TURN Regler rechts neben den Screens kannst du jeden angetippten EQ-Parameter feinfühlig drehen.',
      target: 'dm7-enc-tnt',
      screen: 'eq',
      advance: 'next'
    },
    {
      text: 'Fertig! Der 4-Band-EQ auf Kanal {channel} ist eingestellt.',
      target: null,
      screen: 'eq'
    }
  ]
};
