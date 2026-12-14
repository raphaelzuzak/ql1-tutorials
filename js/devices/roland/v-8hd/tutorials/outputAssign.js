/**
 * Tutorial V-8HD: Ausgang zuweisen (z. B. Multiview auf HDMI OUTPUT 3 für einen Regiemonitor).
 * Quelle: Reference Manual „Changing Output Bus Assignments“ und Menüliste
 * „OUTPUT ASSIGN“ (Default OUTPUT 1: PROGRAM, 2: PREVIEW, 3: MULTI-VIEW).
 * Nutzt die Anschlussziele v8hd-hdmi-out-{output} (auch für Setups).
 */
export default {
  id: 'v8hd-output-assign',
  title: 'Ausgang zuweisen (Multiview / Program)',
  summary: 'Monitor an HDMI OUTPUT anschließen und im Menü PROGRAM, PREVIEW, AUX oder MULTI-VIEW zuweisen.',
  params: { output: 3, busId: 'multi-view', bus: 'MULTI-VIEW' },
  steps: [
    { text: 'Schließe den Monitor bzw. Beamer an HDMI OUTPUT {output} auf der Rückseite an. Ab Werk: OUT 1 = PROGRAM, OUT 2 = PREVIEW, OUT 3 = MULTI-VIEW.', target: 'v8hd-hdmi-out', advance: 'next', screen: null },
    { text: 'Drücke MENU. Das Menü erscheint auf dem eingebauten Monitor (und am Multiview-Ausgang).', target: 'v8hd-menu', advance: 'click' },
    { text: 'Wähle „VIDEO OUTPUT“ (am Gerät VALUE drehen und drücken, hier antippen).', target: 'v8hd-menu-video-output', advance: 'click', screen: 'menu', screenParams: { sel: 'video-output' } },
    { text: 'Wähle „OUTPUT {output}“.', target: 'v8hd-menu-output', advance: 'click', screen: 'menu-output-select' },
    { text: 'Wähle „OUTPUT ASSIGN“.', target: 'v8hd-menu-assign', advance: 'click', screen: 'menu-output' },
    { text: 'Wähle „{bus}“ und bestätige. Der Ausgang gibt jetzt diesen Bus aus.', target: 'v8hd-menu-bus', advance: 'click', screen: 'menu-assign' },
    { text: 'Drücke MENU, um das Menü zu schließen.', target: 'v8hd-menu', advance: 'click', screen: 'menu-assign' },
    { text: 'Fertig: HDMI OUTPUT {output} liefert jetzt {bus}. Die Zuweisung steht unter der Buchse.', target: 'v8hd-hdmi-out', advance: 'next', screen: null }
  ]
};
