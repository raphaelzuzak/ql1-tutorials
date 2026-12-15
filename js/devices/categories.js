/**
 * devices/categories.js – Zentrale Kategorie-Taxonomie und Maße der Geräteauswahl.
 */

export const CATEGORIES = [
  {
    id: 'audio',
    label: 'Audio',
    subcategories: [
      { id: 'consoles', label: 'Consoles' },
      { id: 'amps', label: 'Amps' },
      { id: 'stageboxen', label: 'Stageboxen' },
      { id: 'software', label: 'Software' },
      { id: 'wireless', label: 'Wireless' }
    ]
  },
  {
    id: 'licht',
    label: 'Licht',
    subcategories: [
      { id: 'consoles', label: 'Consoles' },
      { id: 'lampen', label: 'Lampen' },
      { id: 'moving-heads', label: 'Moving Heads' },
      { id: 'software', label: 'Software' }
    ]
  },
  {
    id: 'video',
    label: 'Video',
    subcategories: [
      { id: 'regien', label: 'Regien' },
      { id: 'beamer', label: 'Beamer' },
      { id: 'screens', label: 'Screens' },
      { id: 'software', label: 'Software' }
    ]
  }
];

export const UNCATEGORIZED = {
  id: 'uncategorized',
  label: 'Weitere Geräte',
  subcategory: { id: 'other', label: 'Ohne Kategorie' }
};

export const PICKER = {
  allId: 'all',
  allLabel: 'Alle',
  subcategoriesLabel: 'Unterbereiche',
  emptyText: 'noch keine Geräte',
  noResultsText: 'Keine Geräte gefunden',
  soonText: 'bald verfügbar',
  currentText: 'aktiv',
  hideEmptySubcategories: false,
  searchPlaceholder: 'Gerät suchen… (z. B. ma3, chamsys, yamaha)',
  searchLabel: 'Gerät suchen',
  triggerKicker: 'Gerät',
  panelTitle: 'Gerät wählen',
  closeLabel: 'Schließen',
  panelMinWidthPx: 280,
  panelMaxWidthPx: 440,
  panelMaxHeightVh: 72,
  panelOffsetPx: 8,
  zIndex: 400,
  chipMinHeightPx: 36,
  itemMinHeightPx: 44,
  radiusPx: 12
};
