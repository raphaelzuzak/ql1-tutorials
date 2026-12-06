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
