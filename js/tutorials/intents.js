/**
 * tutorials/intents.js – Schema der einfachen Schlüsselwort-Intents, wie sie
 * die Geräte unter js/devices/ (Chamsys, grandMA3 …) verwenden
 * (Matcher: intentMatcher.js, aufgerufen von answerProvider.js, wenn ein
 * Gerät eigene `intents` übergibt).
 *
 * Ein Intent passt, wenn seine Punktzahl >= INTENT.minScore ist:
 *  - jedes gefundene Wort aus `keywords` zählt mit seinem Gewicht
 *  - `requireAll`: Liste von Wortgruppen; aus JEDER Gruppe muss mindestens
 *    ein Wort vorkommen, sonst ist der Intent ausgeschlossen
 * Wörter werden normalisiert verglichen (klein, ä→ae, ß→ss, ohne Satzzeichen)
 * und als Wortanfang gesucht ("bassig" passt auch auf "bassiger").
 * Die Antwort (`reply`) darf {channel} enthalten. `tutorial` startet direkt,
 * `suggestions` bietet Knöpfe an (Tutorial-ID + Beschriftung).
 *
 * Der QL1-Chat nutzt seit Tutorials v2 den genaueren Matcher in nlu/
 * (Synonyme, Tippfehler, Sicherheit, Erklärfragen, Klangprobleme) – siehe
 * nlu/intents.js, nlu/lexicon.js, nlu/knowledge.js.
 */

/**
 * Erkennung der Kanalnummer, z. B. "Kanal 2", "CH2", "channel 12", "Kanal Nr. 3".
 * Gruppe 1 = Nummer.
 */
export const CHANNEL_PATTERN = /\b(?:kanal|kan|ch|channel)\s*(?:nr\s*)?(\d{1,2})\b/;
