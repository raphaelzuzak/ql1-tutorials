/**
 * Tutorial MQ250M: Cue-Stack mit GO abfahren.
 * Quellen: MagicQ-Handbuch
 *  - playback.html: "The 10 main playbacks also have GO and PAUSE buttons";
 *    Cue Timing: GO = nächster Schritt, PAUSE hält die Überblendung an bzw.
 *    blendet zurück; manueller Bereich mit großem GO steuert das aktuelle
 *    Playback (dessen SELECT/S-Taste leuchtet)
 *  - quick_start.html "Recording a Cue Stack": CUE STACK öffnet das
 *    Cue-Stack-Fenster; CUE TIMING / CHASE TIMING in VIEW OPTIONS
 *  - quick_start.html "Playback": "Make sure the master faders are raised!"
 */
export default {
  id: 'mq-go-cue',
  title: 'Cue-Stack mit GO abfahren',
  summary: 'Playback wählen, Cue-Stack öffnen und mit GO/PAUSE Schritt für Schritt abfahren.',
  params: { playback: 1 },
  steps: [
    { text: 'Drücke die S-Taste von Playback {playback}. Es wird damit zum aktuellen Playback.', target: 'mq-pb-s', advance: 'click', screen: null },
    { text: 'Drücke CUE STACK, um die Cue-Liste des Playbacks zu sehen.', target: 'mq-key-cue-stack', advance: 'click' },
    { text: 'Drücke GO (▶) über Fader {playback}. Bei Cue Timing startet der nächste Cue mit seiner Fade-Zeit.', target: 'mq-pb-go', advance: 'click', screen: 'cuestack' },
    { text: 'Der laufende Cue ist in der Liste markiert. Mit jedem GO geht es einen Schritt weiter.', target: 'mq-cuestack-current', advance: 'next' },
    { text: 'PAUSE (❚❚) hält eine laufende Überblendung an; nochmal PAUSE blendet zurück zum vorherigen Cue.', target: 'mq-pb-pause', advance: 'click' },
    { text: 'Alternativ steuert das große GO unter den Crossfadern immer das aktuelle Playback.', target: 'mq-main-go', advance: 'click' },
    { text: 'Wichtig: Grand Master hochziehen, sonst bleibt es dunkel. Läuft der Stack als Chase, stellst du in VIEW OPTIONS auf CUE TIMING um.', target: 'mq-grand-master', advance: 'next', screen: null }
  ]
};
