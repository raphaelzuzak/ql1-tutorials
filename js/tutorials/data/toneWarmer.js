/** Tutorial: Instrument zu hell/höhenlastig → wärmer/bassiger (EQ). Standard: Gitarre, Kanal 2. */
import { createToneTutorial } from '../toneTutorial.js';

export default createToneTutorial({
  id: 'tone-warmer',
  title: 'Zu hell → wärmer (EQ)',
  summary: 'Höhen absenken, Bässe anheben – HIGH- und LOW-Band.',
  // ANNAHME: Standardkanal 2 = Gitarre (wie im Beispiel des Users).
  params: { channel: 2, instrument: 'Gitarre' },
  featured: true,
  moves: [
    { band: 'high', gain: -4, freq: '6 kHz', why: 'Dort sitzen Schärfe und Zischeln (ca. 5–8 kHz).' },
    { band: 'low', gain: 3, freq: '150 Hz', why: 'Das gibt Wärme und Fundament (ca. 100–200 Hz).' }
  ],
  hpf: 'Prüfe den HPF: Steht er zu hoch (über ca. 100 Hz), fehlt Bass. Bei Bedarf mit dem HPF-Regler tiefer stellen.'
});
