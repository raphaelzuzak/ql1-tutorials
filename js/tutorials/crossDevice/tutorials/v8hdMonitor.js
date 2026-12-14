/**
 * Geräteübergreifend: Roland V-8HD ↔ Monitor (Setup `roland-monitor`).
 *  1. v8hd-monitor-multiview  Monitor an V-8HD anschliessen und Multiview anzeigen
 *  2. v8hd-monitor-program    Program-Bild auf den Monitor bringen
 * Ab Werk: HDMI OUTPUT 1 = PROGRAM, 2 = PREVIEW, 3 = MULTI-VIEW (Roland V-8HD
 * Owner's Manual, „Output Assign“; siehe v-8hd/tutorials/outputAssign.js).
 * Monitor-Schritte aus osd-monitor/tutorials/input.js.
 */
import { accessoryStep, segment } from '../segments.js';
import monInput from '../../../devices/generic/osd-monitor/tutorials/input.js';

/** Monitor-Eingang, an dem das Kabel steckt (Name wie in der OSD-Eingangsliste). */
const MONITOR_SOURCE = 'HDMI 2';

const monitorSelect = (doneText) => [
  ...segment('monitor', monInput, { from: 0, to: 3 }),
  ...segment('monitor', monInput, { from: 3, replace: { 3: { text: doneText } } })
];

const multiview = {
  id: 'v8hd-monitor-multiview',
  title: 'Monitor an V-8HD anschliessen und Multiview anzeigen',
  summary: 'HDMI OUTPUT 3 (MULTI-VIEW) des V-8HD in den HDMI-Eingang des Monitors, am Monitor die Quelle wählen.',
  keywords: ['monitor', 'screen', 'bildschirm', 'roland', 'v-8hd', 'v8hd'],
  intentWords: [
    { words: ['multiview', 'multi-view', 'multi view', 'kontrollmonitor', 'vorschau', 'alle kameras', 'alle eingaenge', 'anschliessen', 'verbinden', 'kabel', 'einstecken'], weight: 2 }
  ],
  params: { source: MONITOR_SOURCE },
  steps: [
    accessoryStep('hdmi-cable', 'Du brauchst ein HDMI-Kabel.'),
    { device: 'roland-v8hd', text: 'Steck das Kabel am V-8HD in HDMI OUTPUT 3 – ab Werk der Multiview-Ausgang …', target: 'v8hd-hdmi-out-mv', advance: 'next', screen: null },
    { device: 'monitor', text: '… und am Monitor in den HDMI-Eingang ({source}).', target: 'mon-hdmi-in', advance: 'next', screen: null },
    ...monitorSelect('Der Monitor zeigt jetzt das Multiview des V-8HD: alle Eingänge, PVW und PGM.'),
    { device: 'roland-v8hd', text: 'Es ist dasselbe Bild wie auf dem eingebauten Monitor des V-8HD. Zeigt OUTPUT 3 etwas anderes, über MENU → VIDEO OUTPUT → OUTPUT 3 → OUTPUT ASSIGN auf MULTI-VIEW stellen.', target: 'v8hd-multiview', advance: 'next', screen: null }
  ]
};

const program = {
  id: 'v8hd-monitor-program',
  title: 'Program-Bild auf den Monitor bringen',
  summary: 'HDMI OUTPUT 1 (PROGRAM) an den Monitor, Quelle wählen und am V-8HD einen Eingang auf PGM legen.',
  keywords: ['monitor', 'screen', 'bildschirm', 'roland', 'v-8hd', 'v8hd'],
  intentWords: [
    { words: ['program', 'pgm', 'sendebild', 'endbild', 'output 1', 'vollbild', 'nur das bild'], weight: 2 }
  ],
  params: { source: MONITOR_SOURCE, input: 2 },
  steps: [
    accessoryStep('hdmi-cable', 'Du brauchst ein HDMI-Kabel.'),
    { device: 'roland-v8hd', text: 'Steck das Kabel am V-8HD in HDMI OUTPUT 1 – ab Werk der PROGRAM-Ausgang …', target: 'v8hd-hdmi-out-pgm', advance: 'next', screen: null },
    { device: 'monitor', text: '… und am Monitor in den HDMI-Eingang ({source}).', target: 'mon-hdmi-in', advance: 'next', screen: null },
    ...monitorSelect('Der Monitor zeigt jetzt das Program-Bild des V-8HD.'),
    { device: 'roland-v8hd', text: 'V-8HD: Drücke A/PGM-Taste {input} – Eingang {input} geht auf Program und damit auf den Monitor.', target: 'v8hd-a', advance: 'click', screen: null }
  ]
};

export const V8HD_MONITOR_TUTORIALS = [multiview, program];
