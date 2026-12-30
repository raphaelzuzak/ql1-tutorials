/**
 * Tutorial VR-120HD: Mikrofon einpegeln (GAIN, Fader, SOLO, MUTE).
 * Quelle: Reference Manual, Panel Descriptions 4–7, 10, 11.
 */
export default {
  id: 'vr120-audio',
  title: 'Mikrofon einpegeln & stumm schalten',
  summary: 'GAIN einstellen, Fader hochziehen, mit SOLO abhören und mit MUTE stumm schalten.',
  params: { channel: 1 },
  steps: [
    { text: 'Lass die Person ins Mikrofon sprechen und drehe GAIN von Kanal {channel} auf, bis die SIG/PEAK-Anzeige gelb leuchtet (passender Pegel) – aber nie rot. Leuchtet sie nur grün, ist der Pegel zu niedrig.', target: 'vr120-gain', advance: 'next', screen: null },
    { text: 'Ziehe den Fader von Kanal {channel} hoch, bis die Stimme im Mix passt.', target: 'vr120-fader', advance: 'next' },
    { text: 'Mit SOLO hörst du Kanal {channel} allein auf dem Kopfhörer ab. Drücke SOLO.', target: 'vr120-solo', advance: 'click' },
    { text: 'MUTE schaltet den Kanal stumm (Taste leuchtet rot). Drücke MUTE.', target: 'vr120-mute', advance: 'click' },
    { text: 'Drücke MUTE erneut, um den Kanal wieder einzuschalten.', target: 'vr120-mute', advance: 'click' },
    { text: 'Der MAIN-Fader regelt die Gesamtlautstärke für Stream, Aufnahme und Ausgänge.', target: 'vr120-main-fader', advance: 'next' }
  ]
};
