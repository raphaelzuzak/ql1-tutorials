/** Tutorial: Bass matscht → aufräumen (EQ + HPF). Standard: Bass, Kanal 3. */
import { createToneTutorial } from '../toneTutorial.js';

export default createToneTutorial({
  id: 'tone-mud',
  title: 'Matschig → aufräumen (EQ)',
  summary: 'Tiefmitten um 250 Hz absenken, Subbass mit dem HPF begrenzen.',
  // ANNAHME: Standardkanal 3 = Bass (frei gewählt, im Chat änderbar).
  params: { channel: 3, instrument: 'Bass' },
  moves: [
    { band: 'lmid', gain: -4, freq: '250 Hz', why: 'Dort überlagern sich Bass, Kick und Gitarren – der "Matsch".' }
  ],
  hpf: 'Stelle den HPF auf ca. 40 Hz: unhörbarer Subbass kostet nur Headroom.'
});
