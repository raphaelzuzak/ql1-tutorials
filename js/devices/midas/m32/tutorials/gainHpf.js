/**
 * Tutorial: Gain & Low Cut (HPF) am Midas M32 einstellen.
 */
// ANNAHME: Praxiswert -18 dBFS als Zielpegel und 80–100 Hz HPF für Sprache/Gesang.
export default {
  id: 'm32-gain-hpf',
  title: 'Gain & Low Cut (HPF)',
  summary: 'Kanal sauber einpegeln (+48V prüfen, Meter ohne CLIP) und Hochpass aktivieren.',
  params: { channel: 1 },
  steps: [
    { text: 'Drücke SELECT auf Kanal {channel}, um ihn für den Channel Strip auszuwählen.', target: 'm32-ch-sel', advance: 'click', screen: null },
    { text: 'Drücke VIEW im Bereich CONFIG / PREAMP, um die Preamp-Übersicht im Display zu öffnen.', target: 'm32-sc-preamp-view', advance: 'click', screen: null },
    { text: 'Nur bei Kondensatormikrofonen oder aktiven DI-Boxen: +48V aktivieren (dynamische Mikros brauchen kein +48V). Dann „Weiter“.', target: 'm32-sc-48v', advance: 'next', screen: 'preamp' },
    { text: 'Drücke SOLO auf Kanal {channel}, um das Signal im Kopfhörer vorzuhören.', target: 'm32-ch-solo', advance: 'click' },
    { text: 'Drehe GAIN im CONFIG/PREAMP-Bereich (hoch/runter ziehen), bis das Signal kräftig im grünen/gelben Bereich liegt (ca. -18 dBFS). Dann „Weiter“.', target: 'm32-sc-gain', advance: 'next' },
    { text: 'Prüfe die Pegelanzeige (Meter) am Kanal {channel}: Die rote CLIP-LED darf nie leuchten. Dann „Weiter“.', target: 'm32-ch-meter', advance: 'next' },
    { text: 'Schalte SOLO auf Kanal {channel} wieder aus.', target: 'm32-ch-solo', advance: 'click' },
    { text: 'Aktiviere LOW CUT (Hochpassfilter), um tieffrequenten Trittschall und Rumpeln zu entfernen.', target: 'm32-sc-lowcut', advance: 'click' },
    { text: 'Stelle mit FREQ die Grenzfrequenz ein (Stimme ca. 80–100 Hz, Kick/Bass aus oder 30–40 Hz). Fertig!', target: 'm32-sc-lowcut-freq', advance: 'next' }
  ]
};
