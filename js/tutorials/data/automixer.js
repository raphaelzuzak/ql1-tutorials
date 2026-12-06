/**
 * Tutorial: Dugan-Automixer (8ch) einrichten.
 * Quelle: QL Owner's Manual, Quick Guide S. 38 "Using Automixer" (Schritte 1–15).
 * Die Schrittnummern des Handbuchs stehen jeweils im Kommentar.
 *
 * Schritt-Schema (siehe README → Tutorial-System):
 *  text    Anweisung (Platzhalter {channel} usw. aus params)
 *  target  Schlüssel aus targets.js (optional; ohne Ziel nur "Weiter")
 *  advance 'click' = Klick auf das markierte Element ODER "Weiter";
 *          'next'  = nur "Weiter" (z. B. Regler drehen, Info-Schritte)
 *  screen  Fenster-ID aus screens.js beim Betreten des Schritts;
 *          null = SELECTED CHANNEL VIEW, weglassen = wie vorheriger Schritt
 *  screenParams  Parameter für das Fenster (optional)
 *  selectChannel true = beim Abschließen Kanal {channel} selektieren
 */
export default {
  id: 'automixer',
  title: 'Automixer einrichten',
  summary: 'Dugan-Automixer (8 Kanäle) im GEQ-Rack einbinden und einpegeln.',
  params: { channel: 1 },
  featured: true,
  steps: [
    // Handbuch 1
    { text: 'Drücke auf dem Touchscreen auf RACK.', target: 'screen-rack', advance: 'click', screen: null },
    // Handbuch 2
    { text: 'Das Fenster VIRTUAL RACK ist offen. Wähle den Reiter GEQ.', target: 'rack-tab-geq', advance: 'click', screen: 'virtual-rack-geq' },
    // Handbuch 3
    { text: 'Drücke die Rack-Mount-Taste (MOUNT) von GEQ RACK 1.', target: 'rack-mount-1', advance: 'click' },
    // Handbuch 4
    { text: 'Im Fenster RACK MOUNTER: Drücke "8ch Automixer".', target: 'mounter-automixer-8ch', advance: 'click', screen: 'rack-mounter' },
    // ANNAHME: Bestätigung mit OK (im Quick Guide nicht als eigener Schritt genannt).
    { text: 'Bestätige mit OK. Der Automixer belegt jetzt GEQ RACK 1–4.', target: 'mounter-ok', advance: 'click' },
    // Handbuch 5
    { text: 'Drücke INPUT PATCH beim Automixer, um ihm Kanäle zuzuweisen.', target: 'rack-input-patch-1', advance: 'click', screen: 'virtual-rack-geq-automixer' },
    // Handbuch 6 (links Quelle, rechts Kanal)
    { text: 'Im Fenster CH SELECT: Wähle links die Quelle CH …', target: 'chselect-source-ch', advance: 'click', screen: 'ch-select' },
    { text: '… und rechts den Kanal CH {channel} (z. B. das erste Mikrofon).', target: 'chselect-channel', advance: 'click' },
    // ANNAHME: Fenster mit CLOSE schließen (wie im GEQ-Ablauf, Handbuch S. 37 Schritt 5).
    { text: 'Schließe das Fenster mit CLOSE.', target: 'chselect-close', advance: 'click' },
    // Handbuch 7
    { text: 'Drücke einen beliebigen Regler in der Selected Channel section (z. B. GAIN). Der Touchscreen springt zurück zum SELECTED CHANNEL VIEW.', target: 'sc-gain', advance: 'click', screen: 'virtual-rack-geq-automixer' },
    // Handbuch 8
    { text: 'Drücke [SEL] auf Kanal {channel}.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    // Handbuch 9
    { text: 'Tippe im Touchscreen auf das Popup-Feld INSERT.', target: 'screen-insert', advance: 'click' },
    // Handbuch 10
    // UNSICHER: Feldname im Fenster INSERT/DIRECT OUT 1ch angenommen (Handbuch: "INSERT field farthest to the right for the post fader").
    { text: 'Im Fenster INSERT/DIRECT OUT: Drücke das Feld ganz rechts (Automixer, POST FADER).', target: 'insert-automixer', advance: 'click', screen: 'insert-1ch' },
    // Handbuch 11
    { text: 'Wiederhole die Schritte "INPUT PATCH" bis "INSERT" für alle weiteren Mikrofonkanäle (bis zu 8). Dann weiter mit "Weiter".', advance: 'next', screen: null },
    // Handbuch 12
    { text: 'Drücke wieder auf RACK.', target: 'screen-rack', advance: 'click' },
    // Handbuch 13
    { text: 'Drücke den Rack-Container mit dem Automixer.', target: 'rack-container-1', advance: 'click', screen: 'virtual-rack-geq-automixer' },
    // Handbuch 14
    { text: 'Während niemand spricht: Stelle Gain (oder Fader) so ein, dass die Pegelanzeigen grün bleiben.', target: 'automixer-levels', advance: 'next', screen: 'automixer-edit' },
    // Handbuch 15
    { text: 'Falls nötig: Gleiche mit WEIGHT die Empfindlichkeit der Kanäle an. Fertig – der Automixer regelt jetzt automatisch.', target: 'automixer-weight-1', advance: 'next' }
  ]
};
