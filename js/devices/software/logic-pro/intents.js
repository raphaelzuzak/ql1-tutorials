/**
 * logic-pro/intents.js – Chat-Daten (Schema wie js/tutorials/intents.js) und
 * Parameter aus der Frage (welches Plugin).
 */
import { PLUGIN_MENU } from './config.js';

export const INTENTS = [
  {
    id: 'lp-create-track',
    keywords: [
      { words: ['spur', 'spuren', 'track', 'tracks', 'kanal'], weight: 2 },
      { words: ['neu', 'neue', 'neuen', 'anlegen', 'erstellen', 'hinzufuegen', 'aufnehmen', 'aufnahme', 'new'], weight: 2 }
    ],
    requireAll: [['neu', 'neue', 'neuen', 'anlegen', 'erstellen', 'hinzufuegen', 'aufnehmen', 'aufnahme', 'new', 'create']],
    reply: 'Neue Spur: „+“ über den Spurköpfen, Spurtyp wählen, Eingang einstellen, Erstellen. Ich zeige es dir.',
    tutorial: 'lp-create-track'
  },
  {
    id: 'lp-insert-plugin',
    keywords: [
      { words: ['plugin', 'plug-in', 'effekt', 'insert', 'eq', 'equalizer', 'channel eq', 'kompressor', 'compressor', 'limiter', 'gate'], weight: 3 },
      { words: ['einfuegen', 'laden', 'auf', 'hinzufuegen', 'slot', 'audio fx'], weight: 1 }
    ],
    reply: '{pluginName} einfügen: Spur wählen, im Inspector auf einen freien Audio-FX-Slot tippen, {categoryLabel} › {pluginName}. Ich zeige es dir.',
    tutorial: 'lp-insert-plugin'
  },
  {
    id: 'lp-bus',
    keywords: [
      { words: ['bus', 'send', 'sends', 'aux', 'hall', 'reverb', 'effektweg', 'routing', 'chromaverb'], weight: 3 },
      { words: ['routen', 'schicken', 'ueber', 'auf', 'pegel', 'menge'], weight: 1 }
    ],
    reply: 'Hall über einen Bus: Send der Spur auf Bus 1, Logic legt automatisch einen Aux an, dort kommt der Hall rein, mit dem Send-Regler stellst du die Menge ein. Ich zeige es dir.',
    tutorial: 'lp-bus'
  },
  {
    id: 'lp-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'In Logic Pro zeige ich dir aktuell:',
    suggestions: [
      { tutorial: 'lp-create-track', label: 'Neue Spur anlegen' },
      { tutorial: 'lp-insert-plugin', label: 'Plugin einfügen' },
      { tutorial: 'lp-bus', label: 'Bus-Routing mit Hall' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für Logic Pro noch kein Tutorial. Ich kann dir zeigen, wie du eine Spur anlegst, ein Plugin einfügst oder Hall über einen Bus routest.',
  suggestions: [
    { tutorial: 'lp-create-track', label: 'Neue Spur anlegen' },
    { tutorial: 'lp-insert-plugin', label: 'Plugin einfügen' },
    { tutorial: 'lp-bus', label: 'Bus-Routing mit Hall' }
  ]
};

export const EXAMPLES = [
  'Wie lege ich eine neue Spur an?',
  'Channel EQ auf die Vocals',
  'Kompressor einfügen',
  'Hall über einen Bus'
];

/** Plugin-Wunsch aus der Frage: Kompressor/Limiter/Gate statt Channel EQ. */
const PLUGIN_WORDS = [
  { words: ['kompressor', 'compressor', 'komprimieren'], plugin: 'compressor' },
  { words: ['limiter'], plugin: 'limiter' },
  { words: ['gate', 'noise gate'], plugin: 'noise-gate' },
  { words: ['linear phase'], plugin: 'linear-eq' }
];

export function pluginParams(plugin) {
  const category = PLUGIN_MENU.categories.find((c) => c.plugins.some((p) => p.key === plugin));
  const entry = category?.plugins.find((p) => p.key === plugin);
  return category ? { plugin, category: category.key, categoryLabel: category.label, pluginName: entry.label } : {};
}

export function extractParams(question) {
  const text = question.toLowerCase();
  const hit = PLUGIN_WORDS.find((item) => item.words.some((word) => text.includes(word)));
  // Zweites Plugin im Tutorial „Plugin einfügen“: nach dem Channel EQ der Compressor, sonst der Channel EQ.
  const first = hit ? hit.plugin : 'channel-eq';
  const second = pluginParams(first === 'channel-eq' ? 'compressor' : 'channel-eq');
  return { ...(hit ? pluginParams(hit.plugin) : {}), plugin2: second.plugin, category2: second.category, categoryLabel2: second.categoryLabel, pluginName2: second.pluginName };
}
