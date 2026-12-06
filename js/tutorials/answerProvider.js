/**
 * tutorials/answerProvider.js – Schnittstelle zwischen Chat und "KI".
 *
 * Jeder Provider erfüllt dieselbe Schnittstelle:
 *
 *   provider.answer(question: string, context: AnswerContext): Promise<Answer>
 *
 *   AnswerContext = { view: string, selectedChannel: string,
 *                     tutorials: Array<{ id, title, summary, params }> }
 *   Answer = {
 *     text: string,                         // Antworttext für den Chat
 *     tutorial?: { id: string, params?: {} },   // sofort starten
 *     suggestions?: Array<{ label: string, tutorial: string, params?: {} }>
 *   }
 *
 * Heute: createLocalAnswerProvider() – vordefinierte Antworten (intents.js).
 * Später: createRemoteAnswerProvider({ endpoint }) – schickt Frage und
 * Kontext an ein eigenes Backend (das z. B. ein LLM aufruft) und erwartet
 * dasselbe Answer-JSON zurück. Tutorials und Highlights bleiben unverändert.
 */
import { CHAT } from './config.js';
import { INTENTS, FALLBACK } from './intents.js';
import { matchIntent } from './intentMatcher.js';
import { fillTemplate } from './targets.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Lokaler Provider: erkennt Intents per Schlüsselwort.
 * Ohne weitere Angaben gelten die QL1-Intents (intents.js). Andere Geräte
 * (js/devices/) übergeben eigene `intents`/`fallback` und schalten die
 * QL1-Kanalerkennung mit `useChannel: false` ab.
 * Optional liest `extractParams(question)` gerätespezifische Parameter aus der
 * Frage (z. B. „Kamera 2“ → { input: 2 }); ohne Angabe ändert sich nichts.
 * @param {{ getTutorial: (id: string) => any, intents?: Array<Object>,
 *           fallback?: { reply: string, suggestions?: Array<Object> }, useChannel?: boolean,
 *           extractParams?: (question: string) => Record<string, any> }} deps
 */
export function createLocalAnswerProvider({ getTutorial, intents = INTENTS, fallback = FALLBACK, useChannel = true, extractParams }) {
  return {
    name: 'local',
    async answer(question) {
      await wait(CHAT.localReplyDelayMs);
      const result = matchIntent(question, intents);
      const { match } = result;
      const channel = useChannel ? result.channel : null;
      const outOfRange = useChannel ? result.outOfRange : null;
      if (!match) return { text: fallback.reply, suggestions: fallback.suggestions };

      const { intent } = match;
      const tutorialId = intent.tutorial ?? intent.suggestions?.[0]?.tutorial;
      const defaults = getTutorial(tutorialId)?.params ?? {};
      const params = { ...defaults, ...(channel ? { channel } : {}), ...(extractParams?.(question) ?? {}) };
      let text = fillTemplate(intent.reply, params);
      if (outOfRange) {
        // UNSICHER: Kanäle 17–32 liegen auf der QL1 in der zweiten Faderbank;
        // die Simulation zeigt nur die Bank 1–16.
        text += ` (Kanal ${outOfRange} liegt nicht auf der simulierten Faderbank 1–16, ich nehme Kanal ${params.channel}.)`;
      }
      return {
        text,
        tutorial: intent.tutorial ? { id: intent.tutorial, params } : undefined,
        suggestions: intent.suggestions?.map((suggestion) => ({ ...suggestion, params }))
      };
    }
  };
}

/**
 * Vorlage für eine echte KI. Noch nicht aktiv (kein Backend vorhanden).
 * API-Schlüssel gehören NIE in diese Datei/den Browser, sondern ins Backend.
 * @param {{ endpoint: string, fallback?: ReturnType<typeof createLocalAnswerProvider> }} options
 */
export function createRemoteAnswerProvider({ endpoint, fallback }) {
  return {
    name: 'remote',
    async answer(question, context) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, context })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
      } catch (error) {
        console.warn('Remote-KI nicht erreichbar, nutze lokale Antworten.', error);
        if (fallback) return fallback.answer(question, context);
        return { text: 'Die KI ist gerade nicht erreichbar.' };
      }
    }
  };
}
