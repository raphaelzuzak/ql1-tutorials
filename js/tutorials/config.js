/**
 * tutorials/config.js – Zentrale Konstanten des Tutorial-Systems
 * (Highlight-Darstellung, Ablauf, Chat, Intent-Erkennung).
 * Layout-Positionen der Bedienelemente stehen NICHT hier, sondern kommen aus
 * den data-control-Elementen der Ansichten (siehe targets.js).
 */

/** Darstellung der Hervorhebung (wird als CSS-Variablen gesetzt). */
export const HIGHLIGHT = {
  /** Farbe des pulsierenden Rahmens. */
  color: '#ff2d2d',
  /** Rahmenbreite in Konsolen-Designpixeln (skaliert mit der Konsole mit). */
  outlineWidthPx: 2,
  /** Abstand des Rahmens zum Element. */
  outlineOffsetPx: 1,
  /** Radius des äußeren Leuchtens beim stärksten Puls. */
  glowPx: 10,
  /** Dauer eines Pulses. */
  pulseMs: 1100,
  /** CSS-Klasse am hervorgehobenen Element. */
  className: 'tut-highlight'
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
  /** Ab dieser Fensterbreite liegt der Chat rechts, darunter unten (muss zu @media in tutorial.css passen). */
  dockRightMinWidthPx: 769,
  /** Beispielfragen, die als Chips angeboten werden. */
  examples: [
    'Wie aktiviere ich den Automixer?',
    'Gitarre auf Kanal 2 ist zu höhenlastig, mach sie bassiger',
    'Gitarre auf Kanal 2 eine Oktave tiefer (Octaver)'
  ]
};

/** Intent-Erkennung (lokaler Antwort-Provider). */
export const INTENT = {
  /** Mindestpunktzahl, ab der ein Intent als erkannt gilt. */
  minScore: 2,
  /** Gültiger Kanalbereich für "Kanal N" (QL1: 16 Fader-Kanäle auf der Oberfläche). */
  minChannel: 1,
  maxChannel: 16
};
