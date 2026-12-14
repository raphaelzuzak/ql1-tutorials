/**
 * Tutorial V-1HD: Übergangsart wählen (WIPE/MIX/CUT) und mit den TRANSFORMER-Tasten schalten.
 * Quelle: Owner's Manual „Switching Using the TRANSFORMER Buttons“, Panel Descriptions.
 */
export default {
  id: 'v1hd-transformer',
  title: 'Übergang wählen & mit TRANSFORMER schalten',
  summary: 'WIPE, MIX oder CUT wählen und ohne Fader mit TRANSFORMER ▲/▼ umschalten.',
  params: { input: 3, effectId: 'mix', effectLabel: 'MIX' },
  steps: [
    { text: 'Wähle die Übergangsart: WIPE (Kante), MIX (weich) oder CUT (sofort). Drücke {effectLabel}.', target: 'v1hd-effect-type', advance: 'click', screen: null },
    { text: 'Lege Eingang {input} auf Bus B: Drücke B-{input}.', target: 'v1hd-b', advance: 'click' },
    { text: 'Drücke TRANSFORMER ▼: Der V-1HD schaltet mit {effectLabel} auf das Bild von Bus B – ganz ohne Fader.', target: 'v1hd-trans-b', advance: 'click' },
    { text: 'Kontrolle am OUTPUT-Monitor: Eingang {input} ist live.', target: 'v1hd-mv-pgm', advance: 'next' },
    { text: 'TRANSFORMER ▲ schaltet zurück auf Bus A.', target: 'v1hd-trans-a', advance: 'click' }
  ]
};
