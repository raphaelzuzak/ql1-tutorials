/**
 * DM3 Tutorial: 4-Band EQ einstellen.
 */
export default {
  id: 'dm3-eq',
  title: 'EQ einstellen (4-Band PEQ)',
  summary: 'EQ-Screen öffnen, Band wählen und Klang über Touchscreen oder TOUCH AND TURN formen.',
  params: { channel: 6 },
  steps: [
    {
      text: 'Wähle Kanal {channel} über die SEL-Taste aus.',
      target: 'dm3-sel-ch',
      screen: null
    },
    {
      text: 'Öffne im 9″-Touchscreen den Reiter EQ / HPF.',
      target: 'dm3-tab-eq',
      screen: null
    },
    {
      text: 'Stelle sicher, dass der Equalizer eingeschaltet ist (EQ ON).',
      target: 'dm3-scr-eq-on',
      screen: 'eq',
      advance: 'next'
    },
    {
      text: 'Tippe das gewünschte Frequenzband an – hier HI-MID für mehr Präsenz und Sprachverständlichkeit.',
      target: 'dm3-scr-eq-band-himid',
      screen: 'eq'
    },
    {
      text: 'Hebe das Band leicht an (+2 dB) oder drehe den Wert über den [TOUCH AND TURN]-Regler rechts ein.',
      target: 'dm3-scr-eq-gain-plus',
      screen: 'eq'
    },
    {
      text: 'Drehe testweise am großen [TOUCH AND TURN]-Regler – der exakte Wert wird oben rechts im Touchscreen angezeigt.',
      target: 'dm3-enc-tnt',
      screen: 'eq'
    },
    {
      text: 'Fertig! Der 4-Band-EQ auf Kanal {channel} ist eingestellt.',
      target: null,
      screen: 'eq'
    }
  ]
};
