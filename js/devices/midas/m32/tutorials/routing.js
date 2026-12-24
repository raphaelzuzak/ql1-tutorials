/**
 * Tutorial: Input- & Output-Routing (Local / AES50 Stagebox) am Midas M32.
 */
export default {
  id: 'm32-routing',
  title: 'Routing (Input / AES50 / Out)',
  summary: 'Eingangsblöcke (Local vs. Stagebox AES50) und XLR-Ausgänge (Main LR / Monitore) zuordnen.',
  params: {},
  steps: [
    { text: 'Drücke rechts neben dem 7"-Display auf ROUTING.', target: 'm32-btn-routing', advance: 'click', screen: 'routing-home' },
    { text: 'Im Tab INPUT siehst du die 8er-Blöcke. Tippe auf Inputs 1–8, um zwischen Pult-Buchsen (Local 1–8) und Stagebox (AES50 A1–8) zu wechseln.', target: 'm32-screen-routing-in1', advance: 'click', screen: 'routing-aes50' },
    { text: 'Wechsle zum Tab OUT 1–16, um die XLR-Ausgänge zuzuweisen.', target: 'm32-screen-routing-tab-out', advance: 'click', screen: 'routing-out' },
    { text: 'Prüfe Out 15/16: Hier liegt standardmäßig Main L/R (Post Fader) für die PA, auf Out 1–4 typischerweise die Monitor-MixBusse. Dann „Weiter“.', target: 'm32-screen-routing-out15', advance: 'next' },
    { text: 'Tippe auf den Tab AES50-A, um zu prüfen, dass Out 1–8 und Out 9–16 auch an die Bühnen-Stagebox ausgegeben werden. Fertig!', target: 'm32-screen-routing-tab-aes50', advance: 'click', screen: 'routing-aes50-out' }
  ]
};
