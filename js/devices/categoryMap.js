/**
 * devices/categoryMap.js – Zuordnung Geräte-ID → Kategorie, Hersteller, Suchbegriffe.
 *
 * Eigenständige Datei, damit neue Geräte nicht die Einträge in config.js
 * anderer Bearbeiter überschreiben müssen. Ein optionales Feld `category`
 * (sowie manufacturer, keywords, aliases) am Geräte-Eintrag in config.js
 * überschreibt bzw. ergänzt diese Map.
 *
 * Geräte, die noch nicht in DEVICES stehen (z. B. grandma3), sind trotzdem
 * vorausgetragen, damit sie automatisch einsortiert werden, sobald der
 * Geräte-Eintrag landet.
 *
 * category / subcategory beziehen sich auf die IDs in categories.js.
 * Optionales `placements`: weitere Einordnungen desselben Geräts
 * ({ category, subcategory, note?, linkHash? }), z. B. QL1 auch unter
 * Audio / Software als „StageMix“ (öffnet #stagemix).
 * Optionales `status: 'soon'`: Gerät ist gelistet, aber noch nicht wählbar
 * (grau, ohne Routing). Freischalten: status weglassen oder 'live' setzen
 * und den Eintrag in config.js um hashes, linkHash, title, subtitle, module ergänzen.
 *
 * @type {Record<string, { category: string, subcategory: string, manufacturer?: string, keywords?: string[], aliases?: string[], placements?: Array<{ category: string, subcategory: string, note?: string, linkHash?: string }>, status?: 'live'|'soon' }>}
 */
export const DEVICE_CATEGORY_MAP = {
  ql1: {
    category: 'audio',
    subcategory: 'consoles',
    manufacturer: 'Yamaha',
    keywords: ['yamaha', 'ql', 'ql-1', 'ql1', 'mixer', 'mischpult', 'dante', 'digitalmixer', 'stagemix', 'stage mix', 'stage-mix'],
    // StageMix (iPad-App) gehört zum QL1-Modul; die Auswahl unter Software öffnet #stagemix.
    placements: [{ category: 'audio', subcategory: 'software', note: 'StageMix', linkHash: 'stagemix' }]
  },
  quickq20: {
    category: 'licht',
    subcategory: 'consoles',
    manufacturer: 'Chamsys',
    keywords: ['chamsys', 'quickq', 'quick-q', 'quick q', 'qq20', 'qq 20', 'lichtpult', 'lighting']
  },
  mq250m: {
    category: 'licht',
    subcategory: 'consoles',
    manufacturer: 'Chamsys',
    keywords: ['chamsys', 'magicq', 'magic-q', 'magic q', 'mq250', 'mq-250m', 'mq250m', 'lichtpult', 'lighting']
  },
  // Vorausgetragen: landendes MA-Pult (beide möglichen IDs, siehe verify-Skripte).
  grandma3: {
    category: 'licht',
    subcategory: 'consoles',
    manufacturer: 'MA Lighting',
    keywords: ['grandma', 'grandma3', 'grand ma', 'grand ma3', 'grand ma 3', 'ma3', 'ma lighting', 'lichtpult', 'gma3']
  },
  gma3light: {
    category: 'licht',
    subcategory: 'consoles',
    manufacturer: 'MA Lighting',
    keywords: ['grandma', 'grandma3', 'grand ma', 'grand ma3', 'grand ma 3', 'ma3', 'ma lighting', 'lichtpult', 'gma3', 'grandma3 light']
  }
};
