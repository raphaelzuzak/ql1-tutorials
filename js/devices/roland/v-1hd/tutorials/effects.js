/**
 * Tutorial V-1HD: Effekt auf einem Bus einschalten (EFFECTS A/B).
 * Quelle: Owner's Manual „Applying Filter Effects“, Panel Descriptions (EFFECTS-Regler, [ON]).
 */
export default {
  id: 'v1hd-effects',
  title: 'Effekt einschalten (EFFECTS A/B)',
  summary: 'EFFECTS [ON] einschalten, Stärke mit dem Regler einstellen, Ergebnis prüfen und wieder aus.',
  params: { bus: 'a', busLabel: 'A' },
  steps: [
    { text: 'Jeder Bus hat einen EFFECTS-Regler mit [ON]-Taste (Filter, PinP oder Key – je nach Einstellung). Drücke EFFECTS {busLabel} [ON].', target: 'v1hd-effects-on', advance: 'click', screen: null },
    { text: 'Drehe den EFFECTS-{busLabel}-Regler: Er stellt Stärke bzw. Art des Effekts ein.', target: 'v1hd-effects-knob', advance: 'next' },
    { text: 'Ist Bus {busLabel} live, siehst du den Effekt sofort am OUTPUT-Monitor.', target: 'v1hd-mv-pgm', advance: 'next' },
    { text: 'Drücke [ON] erneut, um den Effekt auszuschalten.', target: 'v1hd-effects-on', advance: 'click' }
  ]
};
