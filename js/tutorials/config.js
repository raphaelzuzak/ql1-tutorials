/**
 * tutorials/config.js – Zentrale Konstanten des Tutorial-Systems
 * (Highlight-Darstellung, Ablauf, Chat, Intent-Erkennung).
 * Layout-Positionen der Bedienelemente stehen NICHT hier, sondern kommen aus
 * den data-control-Elementen der Ansichten (siehe targets.js).
 */

/**
 * Darstellung der Hervorhebung (Overlay-Rahmen, siehe highlighter.js).
 * Rahmen und Glühen sind in BILDSCHIRM-Pixeln angegeben: Sie bleiben bei jeder
 * Skalierung/Zoomstufe gleich dick (css/tutorial.css rechnet über --ui-scale um).
 * Positionen/Größen der einzelnen Ziele: js/tutorials/targets.js.
 */
export const HIGHLIGHT = {
  /** Farbe des pulsierenden Rahmens. */
  color: '#ff2d2d',
  /** Rahmenbreite (Bildschirm-Pixel). */
  outlineWidthScreenPx: 3,
  /** Eckenradius des Rahmens (Bildschirm-Pixel). */
  radiusScreenPx: 4,
  /** Radius des äußeren Leuchtens beim stärksten Puls (Bildschirm-Pixel). */
  glowScreenPx: 14,
  /** Dauer eines Pulses. */
  pulseMs: 1100,
  /**
   * Standard-Polster um das Zielelement in DESIGN-Pixeln (Koordinaten der
   * Ansicht), damit der Rahmen das Element nicht berührt.
   */
  paddingPx: 2,
  /** CSS-Klasse des Overlays. */
  overlayClass: 'tut-overlay'
};

/** Ablauf der Schritte. */
export const FLOW = {
  /**
   * Verzögerung nach einem Klick auf das markierte Element, bevor der nächste
   * Schritt erscheint (die Originalaktion, z. B. SEL, soll sichtbar werden).
   */
  advanceDelayMs: 250,
  /**
   * Wartezeit nach einem automatischen Ansichtswechsel (#rear → #front),
   * bis Skalierung und Layout stehen.
   */
  viewSwitchSettleMs: 60
};

/** Chat-Bereich. */
export const CHAT = {
  /** Höchstzahl gespeicherter Nachrichten (ältere werden entfernt). */
  maxMessages: 60,
  /** Simulierte "Denkpause" der lokalen Antworten, damit der Ablauf natürlich wirkt. */
  localReplyDelayMs: 200,
  /** Beispielfragen, die als Chips angeboten werden. */
  examples: [
    'Wie aktiviere ich den Automixer?',
    'Gitarre auf Kanal 2 ist zu höhenlastig, mach sie bassiger',
    'Was macht der HPF?',
    'Welche Tutorials gibt es?'
  ]
};

/** Intent-Erkennung (lokaler Antwort-Provider). */
/** Textvergleich des QL1-Chats (nlu/text.js). */
export const NLU = {
  /** Wortstämme kürzer als dies werden nicht gebildet ("bass" bleibt "bass"). */
  stemMinLength: 4,
  /** Mindestlänge eines Begriffs mit prefix: true. */
  prefixMinLength: 4,
  /** Begriffe ab dieser Länge erkennen auch Zusammensetzungen ("gitarrenkanal"). */
  compoundMinLength: 6,
  /** Erlaubte Tippfehler je Begriffslänge (Damerau-Levenshtein). */
  fuzzy: [{ minLength: 6, typos: 1 }, { minLength: 10, typos: 2 }],
  /** Gewicht eines Tippfehler-/Zusammensetzungs-Treffers (sicher = 1). */
  fuzzyStrength: 0.8,
  /** Wörter, die nie als Tippfehler eines Begriffs gelten ("danke" ≠ "dante"). */
  noFuzzyTokens: ['danke', 'bitte', 'hallo', 'kanal', 'kanaele', 'heute', 'spaet', 'gerne', 'super', 'sende']
};

export const INTENT = {
  /** Mindestpunktzahl, ab der ein Geräte-Intent (altes Schema, js/devices/) als erkannt gilt. */
  minScore: 2,
  /** QL1-Chat (nlu/): ab dieser Sicherheit (0–1) wird ein Tutorial direkt gestartet. */
  minConfidence: 0.6,
  /** Ab dieser Sicherheit werden Vorschläge ("Meintest du …?") angeboten. */
  suggestConfidence: 0.35,
  /** Liegen die zwei besten Treffer näher beieinander, wird nachgefragt. */
  ambiguityMargin: 0.15,
  /** Höchstzahl Vorschlagsknöpfe bei Nachfrage/Fallback. */
  maxSuggestions: 4,
  /** Gültige Nummern für "Mix N" und "DCA N" (QL1: 16 Mix, 16 DCA). */
  maxMix: 16,
  maxDca: 16,
  /** Gültiger Kanalbereich für "Kanal N" (QL1: 16 Fader-Kanäle auf der Oberfläche). */
  minChannel: 1,
  maxChannel: 16
};
