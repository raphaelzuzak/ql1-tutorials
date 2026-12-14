/**
 * Tutorial V-8HD: Einstellungen im Preset-Memory speichern und abrufen.
 * Quelle: Reference Manual, Panel Descriptions 7/8 (MODE → MEMORY:
 * „Press this button to recall settings; long-press this button to save settings“).
 */
export default {
  id: 'v8hd-memory',
  title: 'Preset-Memory speichern & abrufen',
  summary: 'MODE auf MEMORY stellen, Speicher lange drücken zum Sichern, kurz drücken zum Abrufen.',
  params: { memory: 1 },
  steps: [
    { text: 'Drücke MODE, bis die LED „MEMORY“ leuchtet. Die Tasten 1–8 sind jetzt Speicherplätze.', target: 'v8hd-mode', advance: 'click', screen: null },
    { text: 'Halte Taste {memory} etwa zwei Sekunden gedrückt: Bild- und Toneinstellungen sowie der Zustand der Bedienoberfläche werden gespeichert (hier genügt Antippen).', target: 'v8hd-memory-key', advance: 'click' },
    { text: 'Der Monitor bestätigt das Speichern. Ändere ruhig etwas, z. B. eine Quelle.', target: 'v8hd-multiview', advance: 'next', screen: 'memory-saved' },
    { text: 'Zum Abrufen drückst du Taste {memory} nur kurz – alle gespeicherten Einstellungen sind sofort zurück.', target: 'v8hd-memory-key', advance: 'click', screen: null }
  ]
};
