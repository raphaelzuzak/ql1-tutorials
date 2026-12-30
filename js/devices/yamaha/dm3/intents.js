/**
 * yamaha/dm3/intents.js – Chat-Intents & Parametererkennung für Yamaha DM3.
 */
import { extractDmParams } from '../dm-common/intents.js';

export const INTENTS = [
  {
    id: 'dm3-gain-hpf',
    keywords: [
      { words: ['gain', 'einpegeln', 'pegel', 'ha', 'preamp', 'vorverstärker', 'hpf', 'hochpass', 'lowcut', 'trittschall', '48v', 'phantom'], weight: 3 },
      { words: ['mikro', 'kanal', 'clip', 'übersteuert', 'leise', 'laut'], weight: 1 }
    ],
    tutorial: 'dm3-gain-hpf',
    answer: 'Ich zeige dir Schritt für Schritt, wie du auf der Yamaha DM3 den HA Gain einstellst und den HPF im EQ-Screen mit TOUCH AND TURN regelst.'
  },
  {
    id: 'dm3-eq',
    keywords: [
      { words: ['eq', 'equalizer', 'equaliser', 'klang', 'frequenz', 'höhen', 'mitten', 'bässe', 'dumpf', 'schrill'], weight: 3 },
      { words: ['band', 'peq', 'kanal', 'stimme', 'gesang'], weight: 1 }
    ],
    tutorial: 'dm3-eq',
    answer: 'Ich führe dich durch den 4-Band-EQ der Yamaha DM3.'
  },
  {
    id: 'dm3-scene-store',
    keywords: [
      { words: ['scene', 'szene', 'speichern', 'store', 'sichern', 'abspeichern'], weight: 3 },
      { words: ['liste', 'memory', 'soundcheck', 'slot'], weight: 1 }
    ],
    tutorial: 'dm3-scene-store',
    answer: 'So speicherst du eine Scene auf der Yamaha DM3:'
  },
  {
    id: 'dm3-dante-patch',
    keywords: [
      { words: ['dante', 'patch', 'patchen', 'tio', 'rio', 'stagebox', 'routing', 'eingang'], weight: 3 },
      { words: ['netzwerk', 'kanal', 'zuweisen', 'setup'], weight: 1 }
    ],
    tutorial: 'dm3-dante-patch',
    answer: 'Hinweis: Dante ist nur auf der DM3 (Dante-Version) verfügbar. So patchst du eine Stagebox über SETUP › DANTE PATCH:'
  }
];

export const EXAMPLES = [
  'Wie stelle ich Gain & HPF auf Kanal 6 ein?',
  'EQ auf Kanal 6 einstellen',
  'Wie speichere ich Scene 4?',
  'Dante-Patch (DM3 Dante) auf Kanal 1'
];

export const FALLBACK = 'Dazu habe ich noch kein eigenes DM3-Tutorial. Frag mich nach Gain/HPF, EQ, Scene speichern oder Dante-Patch (nur DM3 Dante) – oder tippe ein Bedienelement für eine Erklärung an.';

export const extractParams = (question) => extractDmParams(question, { maxCh: 8, maxScene: 5 });
