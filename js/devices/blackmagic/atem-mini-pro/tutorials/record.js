/**
 * Tutorial ATEM Mini Pro: Aufnahme auf USB-Disk starten und stoppen.
 * Quellen: ATEM Mini Manual, „Record“ (Aufnahme per USB-C auf ATEM Mini Pro,
 * „Click the record button marked ‚rec‘“, Disk wechseln durch Halten der
 * Record-Taste), „Using the Multiview“ (Disk-/Aufnahmestatus), S. 35 VIDEO OUT
 * (Standard = Multiview); Getting Started („connect a USB flash disk and then
 * press record“, Streaming mit ON AIR).
 */
export default {
  id: 'atem-record',
  title: 'Aufnahme starten (USB-Disk)',
  summary: 'USB-Disk wählen, Multiview prüfen, mit REC aufnehmen und mit STOP beenden.',
  params: {},
  steps: [
    { text: 'Vorher: Schließe eine schnelle USB-Disk (SSD) am USB-C-Anschluss an. Formatieren kannst du sie in ATEM Software Control. Dann „Weiter“.', advance: 'next', screen: null },
    { text: 'Stelle VIDEO OUT auf M/V, damit der Monitor das Multiview mit Aufnahmestatus zeigt.', target: 'atem-out-mv', advance: 'click' },
    { text: 'Wähle unter DISK das Laufwerk 1.', target: 'atem-disk', advance: 'click' },
    { text: 'Im Multiview zeigt die Disk-Kachel „DISK 1 · bereit“.', target: 'atem-mv-disk', advance: 'next' },
    { text: 'Drücke REC. Die Taste leuchtet rot, die Aufnahme läuft (Programmbild mit Ton als H.264-Datei).', target: 'atem-rec', advance: 'click' },
    { text: 'Die Disk-Kachel zeigt jetzt ● REC und die laufende Zeit.', target: 'atem-mv-disk', advance: 'next' },
    { text: 'Drücke STOP, um die Aufnahme zu beenden. Tipp: Streaming startest du genauso mit ON AIR (Stream-Schlüssel vorher in ATEM Software Control eintragen).', target: 'atem-rec-stop', advance: 'click' }
  ]
};
