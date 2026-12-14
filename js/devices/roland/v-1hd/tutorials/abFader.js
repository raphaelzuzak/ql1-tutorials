/**
 * Tutorial V-1HD: Quelle auf Bus B legen und mit dem A/B-Fader überblenden.
 * Quelle: Owner's Manual „Switching Video“ (A/B-Fader, Buttons A-1…B-4).
 */
export default {
  id: 'v1hd-ab-fader',
  title: 'Mit dem A/B-Fader umschalten',
  summary: 'Eingang auf Bus B legen, am Multiview prüfen und mit dem A/B-Fader überblenden.',
  params: { input: 2 },
  steps: [
    { text: 'Der V-1HD hat zwei Busse: Reihe A und Reihe B. Steht der A/B-Fader oben, ist Bus A live (rot). Drücke B-{input}: Eingang {input} liegt jetzt auf Bus B (grün).', target: 'v1hd-b', advance: 'click', screen: null },
    { text: 'Am PREVIEW-Monitor (4-fach-Bild) hat Eingang {input} einen grünen Rahmen – vorbereitet, aber noch nicht live.', target: 'v1hd-mv-in', advance: 'next' },
    { text: 'Schiebe den A/B-Fader ganz nach unten: Das Bild blendet auf Bus B über (hier genügt Antippen für die automatische Überblendung).', target: 'v1hd-fader', advance: 'click' },
    { text: 'Fertig: Der OUTPUT-Monitor zeigt Eingang {input}. Zurück geht es, indem du den Fader wieder nach oben schiebst.', target: 'v1hd-mv-pgm', advance: 'next' }
  ]
};
