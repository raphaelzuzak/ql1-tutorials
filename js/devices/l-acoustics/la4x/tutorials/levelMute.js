/**
 * Tutorial LA4X: Pegel (Gain) und Mute.
 * Quelle: LA4X owner's manual (EN) v16.1, S. 31 (OUT-LEDs), S. 33 (Muting,
 * Modifying gain).
 */
import { step } from '../../../software/shared/components.js';

const K2 = { power: 'on', preset: 11 };

export default {
  id: 'la4x-level-mute',
  title: 'Pegel und Mute',
  summary: 'Ausgänge stumm/laut schalten (OUT-Taste kurz) und Gain einstellen (OUT-Taste halten + Encoder drehen).',
  params: {},
  steps: [
    step('Nach dem Laden eines Werks-Presets sind alle Ausgänge stumm, die OUT-LEDs leuchten weiß. Stelle den Gain immer ein, bevor du laut schaltest.', 'la4x-display', null, { view: { ...K2 } }, { advance: 'next' }),
    step('Gain: Halte die OUT1-Taste gedrückt. Das Display zeigt GAIN OUT(dB) für alle Ausgänge, die einen Eingang mit OUT1 gemeinsam haben. (Simulation: die Auswahl bleibt nach dem Halten bestehen.)', 'la4x-out-1', null, { view: { ...K2 } }),
    step('Drehe den Encoder, um den Gain zu ändern: 0,1 dB pro Schritt, gedrückt drehen 1 dB. Bereich −60 dB bis +15 dB. Hier als Beispiel +1,5 dB.', 'la4x-enc-right', null, { view: { ...K2, screen: 'gain-quick', heldOut: 1 } }),
    step('Lass die OUT1-Taste los (Simulation: OUT1 erneut antippen). Der Hauptbildschirm erscheint wieder.', 'la4x-out-1', null, { view: { ...K2, screen: 'gain-quick', heldOut: 1, gains: [1.5, 1.5, 1.5, 1.5] } }),
    step('Laut schalten: Drücke die OUT1-Taste kurz (unter 0,3 s).', 'la4x-out-1', null, { view: { ...K2, gains: [1.5, 1.5, 1.5, 1.5] } }),
    step('Das Display zeigt 2 Sekunden „MUTE OUT“ mit dem Zustand je Ausgang: OFF = laut, ON = stumm. Die LED von OUT1 ist jetzt aus. Schalte auch OUT2 kurz mit seiner OUT-Taste laut.', 'la4x-out-2', null, { view: { ...K2, screen: 'mute-info', unmuted: [1], gains: [1.5, 1.5, 1.5, 1.5] } }),
    step('Stumm schalten geht genauso: OUT-Taste kurz drücken. Die LED leuchtet dann wieder weiß. Drücke OUT2 kurz, um es wieder stumm zu schalten.', 'la4x-out-2', null, { view: { ...K2, unmuted: [1, 2], gains: [1.5, 1.5, 1.5, 1.5] } }),
    step('OUT2 ist wieder stumm. Die LED-Meter zeigen den Pegel jedes Ausgangs: SIGNAL, −20, −10, −5 dB und LIMIT/CLIP.', 'la4x-meter-1', null, { view: { ...K2, screen: 'mute-info', unmuted: [1], gains: [1.5, 1.5, 1.5, 1.5] } }, { advance: 'next' })
  ]
};
