/**
 * Tutorial V-1HD: Einstellungen speichern und abrufen (MEMORY).
 * Quelle: Owner's Manual „Saving/Recalling Settings (Memory)“.
 */
export default {
  id: 'v1hd-memory',
  title: 'Einstellungen speichern & abrufen (MEMORY)',
  summary: 'MEMORY einschalten, Speicherplatz lange halten zum Speichern, kurz drücken zum Abrufen.',
  params: { memory: 1, memoryRow: 'a', memoryKey: 1, memoryLabel: 'A-1' },
  steps: [
    { text: 'Drücke MEMORY. Die Taste leuchtet, A-1…A-4 und B-1…B-4 sind jetzt Speicherplätze 1–8 (der aktuelle leuchtet blau).', target: 'v1hd-memory', advance: 'click', screen: null },
    { text: 'Halte {memoryLabel} gedrückt: Der Zustand der Bedienoberfläche wird in Speicher {memory} gesichert (hier genügt Antippen).', target: 'v1hd-memory-key', advance: 'click', screen: 'memory', screenParams: { sel: '{memory}' } },
    { text: 'Drücke MEMORY erneut, um das Menü zu verlassen.', target: 'v1hd-memory', advance: 'click' },
    { text: 'Abrufen: MEMORY drücken und {memoryLabel} nur kurz antippen – die gespeicherten Einstellungen sind sofort zurück.', target: 'v1hd-memory', advance: 'next', screen: null }
  ]
};
