/**
 * yamaha/dm7/intents.js – Chat-Intents & Parametererkennung für Yamaha DM7.
 */
import { extractDmParams } from '../dm-common/intents.js';

export const INTENTS = [
  {
    id: 'dm7-gain-hpf',
    keywords: [
      { words: ['gain', 'einpegeln', 'pegel', 'ha', 'preamp', 'vorverstärker', 'hpf', 'hochpass', 'lowcut', 'trittschall', '48v', 'phantom'], weight: 3 },
      { words: ['mikro', 'kanal', 'clip', 'übersteuert', 'leise', 'laut'], weight: 1 }
    ],
    tutorial: 'dm7-gain-hpf',
    answer: 'Ich zeige dir Schritt für Schritt, wie du auf der Yamaha DM7 den HA Gain, +48V und den HPF einstellst.'
  },
  {
    id: 'dm7-eq',
    keywords: [
      { words: ['eq', 'equalizer', 'equaliser', 'klang', 'frequenz', 'höhen', 'mitten', 'bässe', 'dumpf', 'schrill'], weight: 3 },
      { words: ['band', 'peq', 'kanal', 'stimme', 'gesang'], weight: 1 }
    ],
    tutorial: 'dm7-eq',
    answer: 'Ich führe dich durch den 4-Band-Parametric-EQ der Yamaha DM7.'
  },
  {
    id: 'dm7-scene-store',
    keywords: [
      { words: ['scene', 'szene', 'speichern', 'store', 'sichern', 'abspeichern'], weight: 3 },
      { words: ['liste', 'memory', 'soundcheck', 'slot'], weight: 1 }
    ],
    tutorial: 'dm7-scene-store',
    answer: 'So speicherst du eine Scene auf der Yamaha DM7:'
  },
  {
    id: 'dm7-dante-patch',
    keywords: [
      { words: ['dante', 'patch', 'patchen', 'rio', 'stagebox', 'routing', 'eingang'], weight: 3 },
      { words: ['netzwerk', 'kanal', 'zuweisen', '96'], weight: 1 }
    ],
    tutorial: 'dm7-dante-patch',
    answer: 'Ich zeige dir, wie du auf der Yamaha DM7 einen Dante-Eingang (Rio-Stagebox) auf einen Kanal patchst.'
  }
];

export const EXAMPLES = [
  'Wie stelle ich Gain & HPF auf Kanal 7 ein?',
  'EQ auf Kanal 7 einstellen',
  'Wie speichere ich Scene 4?',
  'Dante-Patch von Rio auf Kanal 1'
];

export const FALLBACK = 'Dazu habe ich noch kein eigenes DM7-Tutorial. Frag mich nach Gain/HPF, EQ, Scene speichern oder Dante-Patch – oder tippe ein Bedienelement für eine Erklärung an.';

export const extractParams = (question) => extractDmParams(question, { maxCh: 12, maxScene: 5 });
