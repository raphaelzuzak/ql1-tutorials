/**
 * Tutorial: 4-Band-EQ am Midas M32 einstellen.
 */
export default {
  id: 'm32-eq',
  title: '4-Band-EQ einstellen',
  summary: 'Equalizer öffnen, Frequenzband wählen, Frequenz/Q/Gain einstellen und gegenhören.',
  params: { channel: 11 },
  steps: [
    { text: 'Wähle Kanal {channel} mit SELECT aus.', target: 'm32-ch-sel', advance: 'click', screen: null },
    { text: 'Drücke VIEW im EQUALIZER-Bereich, damit die 4-Band-EQ-Kurve im Display erscheint.', target: 'm32-sc-eq-view', advance: 'click', screen: null },
    { text: 'Schalte den Equalizer mit der Taste EQ ein.', target: 'm32-sc-eq-on', advance: 'click', screen: 'eq' },
    { text: 'Wähle das Band LO MID (z. B. um störendes Dröhnen oder Mulm bei 250–400 Hz zu reduzieren).', target: 'm32-sc-eq-lomid', advance: 'click' },
    { text: 'Prüfe mit MODE die Filterform (PEQ Glocke für Mitten, Shelf für Bass/Höhen). Dann „Weiter“.', target: 'm32-sc-eq-mode', advance: 'next' },
    { text: 'Suche mit FREQ die störende Frequenz und stelle mit Q die passende Bandbreite ein. Dann „Weiter“.', target: 'm32-sc-eq-freq', advance: 'next' },
    { text: 'Senke mit GAIN gezielt ab (lieber schmalbandig absenken als breit anheben). Dann „Weiter“.', target: 'm32-sc-eq-gain', advance: 'next' },
    { text: 'Prüfe die EQ-Kurve im Display und vergleiche per EQ-Taste (Bypass) den Unterschied. Fertig!', target: 'm32-screen-eq-curve', advance: 'next' }
  ]
};
