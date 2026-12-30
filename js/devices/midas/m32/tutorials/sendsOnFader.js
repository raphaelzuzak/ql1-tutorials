/**
 * Tutorial: Monitormix mit SENDS ON FADER am Midas M32.
 */
export default {
  id: 'm32-sends-on-fader',
  title: 'Monitormix (Sends on Fader)',
  summary: 'Bühnenmonitor über MixBus 1 schnell und sicher direkt auf den Motorfadern mischen.',
  params: { channel: 11 },
  steps: [
    { text: 'Schalte rechts im Gruppen-Layer auf BUS 1–8 um, damit deine Monitor-Busse auf den Fadern liegen.', target: 'm32-buslayer-bus1-8', advance: 'click', screen: null },
    { text: 'Drücke SELECT auf Bus 1 (Mon 1), um diesen Monitorweg als Ziel auszuwählen.', target: 'm32-bus-1-sel', advance: 'click', screen: null },
    { text: 'Aktiviere SENDS ON FADER – ab jetzt zeigen die 16 linken Fader den Monitor-Send für Mon 1.', target: 'm32-btn-sof', advance: 'click', screen: null },
    { text: 'Ziehe den Fader von Kanal {channel} auf die gewünschte Monitor-Lautstärke hoch oder runter. Dann „Weiter“.', target: 'm32-ch-fader', advance: 'next', screen: 'sends-on-fader' },
    { text: 'Wichtig: Schalte SENDS ON FADER danach wieder aus, damit die Fader wieder deinen PA-Mix steuern! Fertig!', target: 'm32-btn-sof', advance: 'click', screen: 'sends-on-fader' }
  ]
};
