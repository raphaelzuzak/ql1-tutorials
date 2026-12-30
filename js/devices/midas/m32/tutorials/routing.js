/**
 * Tutorial: Input- & Output-Routing (Local / AES50 Stagebox) am Midas M32.
 */
export default {
  id: 'm32-routing',
  title: 'Routing (Input / AES50 / Out)',
  summary: 'Eingangsblöcke (Local vs. Stagebox AES50) und XLR-Ausgänge (Main LR / Monitore) zuordnen.',
  params: {},
  steps: [
    { text: 'Drücke rechts neben dem 7"-Display auf ROUTING.', target: 'm32-btn-routing', advance: 'click', screen: null },
    { text: 'Im Tab INPUT siehst du die 8er-Blöcke. Tippe auf Inputs 1–8, um von Pult-Buchsen (Local 1–8) auf Stagebox (AES50 A1–8) umzuschalten.', target: 'm32-screen-routing-in1', advance: 'click', screen: 'routing-home' },
    { text: 'Inputs 1–8 stehen jetzt auf AES50 A1–8 (DL32). Wechsle nun zum Tab OUT 1–16, um die XLR-Ausgänge zu prüfen.', target: 'm32-screen-routing-tab-out', advance: 'click', screen: 'routing-aes50' },
    { text: 'Prüfe Out 15/16: Hier liegt standardmäßig Main L/R (Post Fader) für die PA, auf Out 1–4 typischerweise die Monitor-MixBusse. Dann „Weiter“.', target: 'm32-screen-routing-out15', advance: 'next', screen: 'routing-out' },
    { text: 'Tippe auf den Tab AES50-A, um die Ausgänge zurück zur Bühnen-Stagebox zu prüfen.', target: 'm32-screen-routing-tab-aes50', advance: 'click', screen: 'routing-out' },
    { text: 'Unter AES50-A sind Out 1–8 (Monitore) und Out 9–16 (inkl. Main L/R) an die Stagebox geroutet. Fertig!', target: 'm32-screen-routing-aes50-ok', advance: 'next', screen: 'routing-aes50-out' }
  ]
};
