/** Tutorial: Kick mehr Druck (EQ). Standard: Kick, Kanal 1. */
import { createToneTutorial } from '../toneTutorial.js';

export default createToneTutorial({
  id: 'tone-punch',
  title: 'Mehr Druck/Punch (EQ)',
  summary: 'Tiefbass anheben, Pappe absenken, Kick-Klick betonen.',
  // ANNAHME: Standardkanal 1 = Kick (übliche Belegung, im Chat änderbar).
  params: { channel: 1, instrument: 'Kick' },
  moves: [
    { band: 'low', gain: 4, freq: '60 Hz', why: 'Der Druck/"Bauch" sitzt bei ca. 50–80 Hz.' },
    { band: 'lmid', gain: -4, freq: '400 Hz', why: 'Um 300–500 Hz klingt es pappig – absenken schafft Platz.' },
    { band: 'hmid', gain: 3, freq: '3.5 kHz', why: 'Der Anschlag ("Klick") setzt sich bei ca. 3–4 kHz durch.' }
  ]
});
