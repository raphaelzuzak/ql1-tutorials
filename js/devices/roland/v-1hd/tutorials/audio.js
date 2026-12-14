/**
 * Tutorial V-1HD: Audiopegel im AUDIO-Menü einstellen.
 * Quelle: Owner's Manual „Menu Operations“ (AUDIO-Menü, Direktwahl A-1…B-4, A/B-Fader ändert Wert).
 */
export default {
  id: 'v1hd-audio',
  title: 'Audio-Pegel einstellen (AUDIO-Menü)',
  summary: 'AUDIO-Menü öffnen, Kanal mit A-1…B-4 wählen, Pegel mit dem A/B-Fader ändern.',
  params: { input: 1 },
  steps: [
    { text: 'Drücke AUDIO. Das AUDIO-Menü erscheint am PREVIEW-Monitor.', target: 'v1hd-audio', advance: 'click', screen: null },
    { text: 'Im AUDIO-Menü wählen die Tasten direkt einen Kanal: A-1…A-4 = HDMI-Eingänge, B-1 = AUDIO IN, B-2 = MIC, B-3 = MASTER, B-4 = AUDIO FOLLOW. Drücke A-{input}.', target: 'v1hd-a', advance: 'click', screen: 'audio', screenParams: { sel: 'in1' } },
    { text: 'Ändere den Pegel mit dem A/B-Fader (nach oben lauter, nach unten leiser).', target: 'v1hd-fader', advance: 'next', screen: 'audio', screenParams: { sel: 'in{input}' } },
    { text: 'Drücke AUDIO erneut. Das Menü schließt, die Werte werden gespeichert.', target: 'v1hd-audio', advance: 'click' }
  ]
};
