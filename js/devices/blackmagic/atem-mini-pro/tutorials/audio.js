/**
 * Tutorial ATEM Mini Pro: Mikrofon einschalten, pegeln, AFV für einen Eingang.
 * Quellen: ATEM Mini Manual, Audio-Bedienung („AFV stands for ‚audio follows
 * video‘ … simply press its AFV button“, ON/OFF, Pegel ▲/▼, RESET) und
 * „Using the Multiview“ (Audiopegel im Multiview).
 */
// UNSICHER: Die Pegel-Tasten sind als ▲/▼ je Kanal nachgebildet; RESET fehlt.
export default {
  id: 'atem-audio',
  title: 'Mikrofon einschalten & Ton einstellen',
  summary: 'MIC 1 dauerhaft einschalten, Pegel anheben und AFV für eine Kamera setzen.',
  params: { mic: 'mic1', micLabel: 'MIC 1', input: 1 },
  steps: [
    { text: 'Drücke ON bei {micLabel}: Das Mikrofon ist dann immer zu hören, egal welche Kamera live ist.', target: 'atem-audio-mic-on', advance: 'click', screen: null },
    { text: 'Ist es zu leise, drücke ▲ bei {micLabel} (jeder Druck = +1 dB). ▼ macht leiser.', target: 'atem-audio-mic-up', advance: 'click' },
    { text: 'Kontrolliere die Pegel im Multiview unten rechts (AUDIO). Laute Stellen sollten nicht dauerhaft ganz oben anschlagen.', target: 'atem-mv-audio', advance: 'next' },
    { text: 'Für Kamera-Ton: Drücke AFV bei Eingang {input}. Der Ton dieses Eingangs ist dann nur zu hören, wenn er auf PROGRAM liegt (Audio folgt Video).', target: 'atem-audio-input-afv', advance: 'click' }
  ]
};
