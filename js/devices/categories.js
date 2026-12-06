/**
 * devices/categories.js – Zentrale Kategorie-Taxonomie und Maße der Geräteauswahl.
 *
 * Ober- und Unterkategorien stehen nur hier (IDs, deutsche Beschriftung,
 * Reihenfolge). Die Zuordnung der Geräte liegt in categoryMap.js, die Suche
 * und Gruppierung in catalog.js, die Oberfläche in picker.js.
 *
 * Namensvertrag (IDs klein, mit Bindestrich): Geräte-Einträge tragen
 * `category: 'audio' | 'licht' | 'video'` und `subcategory: 'consoles' | 'amps' |
 * 'stageboxen' | 'software' | 'lampen' | 'moving-heads' | 'regien' | 'beamer' | 'screens'`.
 *
 * Eine neue Unterkategorie: hier einen Eintrag ergänzen. Ein neues Gerät
 * braucht keinen Eintrag hier, sondern eine Zuordnung in categoryMap.js
 * (oder das optionale Feld `category` am Geräte-Eintrag in config.js).
 */

/**
 * Bereiche der Geräteauswahl. Reihenfolge = Anzeigereihenfolge.
 * @type {Array<{ id: string, label: string, subcategories: Array<{ id: string, label: string }> }>}
 */
export const CATEGORIES = [
  {
    id: 'audio',
    label: 'Audio',
    subcategories: [
      { id: 'consoles', label: 'Consoles' },
      { id: 'amps', label: 'Amps' },
      { id: 'stageboxen', label: 'Stageboxen' },
      { id: 'software', label: 'Software' }
    ]
  },
  {
    id: 'licht',
    label: 'Licht',
    subcategories: [
      { id: 'consoles', label: 'Consoles' },
      { id: 'lampen', label: 'Lampen' },
      { id: 'moving-heads', label: 'Moving Heads' }
    ]
  },
  {
    id: 'video',
    label: 'Video',
    subcategories: [
      { id: 'regien', label: 'Regien' },
      { id: 'beamer', label: 'Beamer' },
      { id: 'screens', label: 'Screens' }
    ]
  }
];

/** Sammelgruppe für Geräte ohne gültige Kategorie (nicht in der Tab-Leiste). */
export const UNCATEGORIZED = {
  id: 'uncategorized',
  label: 'Weitere Geräte',
  subcategory: { id: 'other', label: 'Ohne Kategorie' }
};

/**
 * Texte, Verhalten und Maße der Geräteauswahl (js/devices/picker.js).
 * js/devices/index.js setzt die Maße als CSS-Variablen; css/devices.css liest sie.
 */
export const PICKER = {
  /** Tab-ID und Beschriftung für „alle Bereiche“. */
  allId: 'all',
  allLabel: 'Alle',
  /** Beschriftung der Unterbereichs-Leiste (Screenreader). */
  subcategoriesLabel: 'Unterbereiche',
  /** Hinweis in einer Unterkategorie ohne Treffer. */
  emptyText: 'noch keine Geräte',
  /** Hinweis, wenn die Suche nichts ergibt. */
  noResultsText: 'Keine Geräte gefunden',
  /** Kennzeichnung eines Geräts mit status 'soon' (grau, nicht wählbar). */
  soonText: 'bald verfügbar',
  /** Kennzeichnung des gerade aktiven Geräts. */
  currentText: 'aktiv',
  /**
   * Leere Unterkategorien ausblenden (true) oder mit emptyText zeigen (false).
   * Bei aktivem Suchbegriff werden leere Gruppen immer ausgeblendet.
   */
  hideEmptySubcategories: false,
  searchPlaceholder: 'Gerät suchen… (z. B. ma3, chamsys, yamaha)',
  searchLabel: 'Gerät suchen',
  triggerKicker: 'Gerät',
  panelTitle: 'Gerät wählen',
  closeLabel: 'Schließen',
  /** Breite des Panels (Desktop); auf schmalen Schirmen füllt es den Header. */
  panelMinWidthPx: 280,
  panelMaxWidthPx: 440,
  /** Maximale Höhe des Panels als Anteil der Fensterhöhe. */
  panelMaxHeightVh: 72,
  /** Abstand zwischen Auslöser und Panel. */
  panelOffsetPx: 8,
  zIndex: 400,
  /** Mindesthöhe der Kategorie-Chips (unter der allgemeinen Touch-Mindestgröße, damit vier Chips in eine Handy-Zeile passen). */
  chipMinHeightPx: 36,
  /** Mindesthöhe eines Geräte-Eintrags. */
  itemMinHeightPx: 44,
  radiusPx: 12
};
