/**
 * Tutorial: Eingang einpegeln (Gain) und Hochpass (HPF).
 * Quelle: QL Owner's Manual S. 35 ("Adjusting the analog gain": SEL → CUE →
 * GAIN-Regler, bis OVER gerade nicht leuchtet; Phantomspeisung im GAIN/PATCH-
 * Fenster) und S. 13/36 (HPF-Regler, HPF im SELECTED CHANNEL VIEW).
 */
// ANNAHME: 80–100 Hz als HPF-Startwert für Gesang/Sprache (Praxiswert).
export default {
  id: 'gain-hpf',
  title: 'Gain & HPF einstellen',
  summary: 'Vorverstärkung einpegeln (Meter/PEAK) und Hochpass einschalten.',
  params: { channel: 1 },
  steps: [
    { text: 'Drücke [SEL] auf Kanal {channel}.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    { text: 'Drücke den GAIN-Regler in der Selected Channel section. Im Touchscreen öffnet sich GAIN/PATCH.', target: 'sc-gain', advance: 'click' },
    { text: 'Nur für Kondensatormikrofone/DI-Boxen: +48V einschalten. Dynamische Mikrofone brauchen keine Phantomspeisung. Dann "Weiter".', target: 'gainpatch-48v', advance: 'next', screen: 'gain-patch' },
    { text: 'Drücke [CUE] auf Kanal {channel}, um ihn im Kopfhörer zu hören.', target: 'strip-cue', advance: 'click' },
    { text: 'Lass die Quelle so laut wie im Konzert spielen/sprechen und drehe GAIN, bis der Pegel kräftig ist, aber PEAK nicht aufleuchtet. Dann "Weiter".', target: 'gainpatch-gain', advance: 'next' },
    { text: 'Kontrolle an der Pegelanzeige des Kanals: Die oberste rote OVER-LED darf nie leuchten. Dann "Weiter".', target: 'strip-meter', advance: 'next' },
    { text: 'Drücke [CUE] erneut, um das Vorhören zu beenden.', target: 'strip-cue', advance: 'click' },
    { text: 'Schließe GAIN/PATCH mit CLOSE.', target: 'gainpatch-close', advance: 'click' },
    { text: 'Tippe im Touchscreen auf HPF, um den Hochpass einzuschalten (ON).', target: 'screen-hpf-on', advance: 'click', screen: null },
    { text: 'Stelle mit dem HPF-Regler die Frequenz ein: Sprache/Gesang ca. 80–100 Hz, Bass/Kick tiefer (ca. 30–40 Hz). Fertig!', target: 'sc-hpf', advance: 'next' }
  ]
};
