/** Tutorial: Stimme zu dumpf → klarer (EQ). Standard: Stimme, Kanal 5. */
import { createToneTutorial } from '../toneTutorial.js';

export default createToneTutorial({
  id: 'tone-clarity',
  title: 'Zu dumpf → klarer (EQ)',
  summary: 'Mulm um 300 Hz absenken, Präsenz um 4 kHz anheben.',
  // ANNAHME: Standardkanal 5 für Gesang (frei gewählt, im Chat änderbar: "Stimme auf Kanal 3").
  params: { channel: 5, instrument: 'Stimme' },
  moves: [
    { band: 'lmid', gain: -3, freq: '300 Hz', why: 'Dort entsteht der "dumpfe", mulmige Eindruck (ca. 200–400 Hz).' },
    { band: 'hmid', gain: 3, freq: '4 kHz', why: 'Präsenz und Sprachverständlichkeit liegen bei ca. 3–5 kHz.' }
  ],
  hpf: 'Schalte den HPF ein und stelle ihn auf ca. 80–100 Hz: Trittschall und Poppgeräusche verschwinden, die Stimme wird klarer.'
});
