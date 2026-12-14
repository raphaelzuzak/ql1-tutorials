/**
 * explain/config.js – Alle Werte des Erklärfensters (Popover) an einer Stelle.
 * Die Texte selbst stehen NICHT hier, sondern pro Gerät in explanations.js
 * (siehe README, Abschnitt „Erklärfenster“).
 */
export const EXPLAIN = {
  /** Gespeicherter Schalter (localStorage); Standard: an. */
  storageKey: 'ql1-tutorials.explain-enabled',
  defaultEnabled: true,
  /** Nur Tippen in diesem Bereich (Ansichten + Fenster) öffnet ein Erklärfenster. */
  scopeSelector: '#stage',
  /** Attribut, über das Elemente ihrem Text zugeordnet werden (wie bei den Tutorial-Zielen). */
  controlAttribute: 'data-control',
  /** Markierung des Tutorial-Ziels (js/tutorials/highlighter.js): Tippen darauf zeigt nichts. */
  tutorialTargetSelector: '[data-tut-target]',

  /** Erkennung eines Tippens (kein Ziehen am Fader, kein Pinch, kein Scrollen). */
  tap: {
    /** Maximale Bewegung zwischen Drücken und Loslassen (Bildschirm-Pixel). */
    slopPx: 8,
    /** So lange (ms) zählt ein Tippen für das darauffolgende click-Ereignis. */
    clickWindowMs: 700,
    /** Direkt nach dem Schließen durch Tippen auf dasselbe Element: nicht neu öffnen (ms). */
    reopenGuardMs: 500
  },

  /** Maße und Platzierung (Bildschirm-Pixel, unabhängig vom Zoom der Ansicht). */
  popover: {
    maxWidthPx: 300,
    minWidthPx: 200,
    /** Mindestabstand zum Rand des sichtbaren Bereichs. */
    viewportMarginPx: 8,
    /** Abstand zwischen Element und Fenster (Platz für den Pfeil). */
    anchorGapPx: 12,
    arrowSizePx: 12,
    /** Der Pfeil bleibt mindestens so weit von den Fensterecken entfernt. */
    arrowEdgePx: 16,
    /** Reihenfolge der bevorzugten Seiten; die erste, bei der das Fenster ganz passt, gewinnt. */
    placementOrder: ['top', 'bottom', 'right', 'left'],
    /** Ist das Element größer als dieser Anteil des Bereichs, zeigt das Fenster auf die Tippstelle. */
    largeAnchorFraction: 0.4,
    /** Größe des gedachten Ankers an der Tippstelle. */
    pointAnchorSizePx: 12,
    zIndex: 900
  },

  /** Beschriftungen (deutsch). */
  labels: {
    close: 'Erklärung schließen',
    tip: 'Tipp',
    toggle: 'Erklärungen',
    toggleOn: 'Erklärungen beim Antippen: an',
    toggleOff: 'Erklärungen beim Antippen: aus',
    toggleHint: 'Beim Antippen eines Bedienelements kurz erklären, was es macht'
  },

  /**
   * Allgemeiner Text nach Elementtyp für Elemente ohne eigenen Text (js/explain/fallback.js).
   * Nur in Geräteansichten (nicht QL1). Die erste passende Regel gewinnt.
   */
  fallback: {
    enabled: true,
    scopeSelector: '[data-device-view]',
    maxLabelLength: 48,
    rules: [
      { selector: '.cs-fader, [role="slider"]', title: 'Fader', text: 'Schieberegler „{label}“. Zum Ändern den Fader nach oben oder unten ziehen.' },
      { selector: '.cs-encoder, .av-ring, .av-slider', title: 'Drehregler', text: 'Regler „{label}“. Drehen bzw. Ziehen ändert den zugehörigen Wert.' },
      { selector: '.av-led, .cs-led', title: 'Anzeige-LED', text: 'Leuchtanzeige „{label}“. Sie zeigt den Zustand des Geräts und lässt sich nicht bedienen.' },
      { selector: 'button, [role="button"], .cs-key, .av-btn', title: 'Taste', text: 'Taste „{label}“. Antippen löst die zugehörige Funktion am Gerät aus.' },
      { selector: '.cs-screen, .av-panel, .atem-tile', title: 'Anzeige', text: 'Anzeigefläche „{label}“. Sie zeigt den aktuellen Zustand des Geräts.' },
      { selector: '.cs-frame', title: 'Bereich', text: 'Bereich „{label}“: Hier sind zusammengehörige Bedienelemente gruppiert.' }
    ]
  },

  /** Hinweis für Entwickler: längere Texte werden in Tests bemängelt. */
  maxTextLength: 220
};
