/**
 * nlu/ql1Answer.js – Antwortlogik des lokalen QL1-Chats.
 *
 * Reihenfolge:
 *  1. "Hilfe/Welche Tutorials?"          → Liste aller Tutorials
 *  2. Klangproblem (+ Instrument/Kanal)  → Rat + Tutorial-Knöpfe (TONE_ROUTES)
 *  3. Erklärfrage ("Was macht der HPF?") → Glossar + Tutorial-Angebot
 *  4. Themen-Intent mit Sicherheit       → Tutorial starten; knapp → nachfragen
 *  5. sonst hilfreicher Fallback mit Vorschlägen
 * Ergebnis = Answer-Schnittstelle aus answerProvider.js (+ kind/intent/
 * confidence/entities zur Diagnose und für Tests).
 */
import { INTENT } from '../config.js';
import { fillTemplate } from '../targets.js';
import { analyze, rankIntents, conceptsOfKind } from './matcher.js';
import { INTENTS } from './intents.js';
import { GLOSSARY, INSTRUMENTS, TONE_ROUTES } from './knowledge.js';

/** Anzeigename, wenn kein Instrument genannt wurde, aber ein Kanal. */
const GENERIC_SOURCE = 'das Signal';

const formatHz = (hz) => (hz >= 1000 ? `${(hz / 1000).toLocaleString('de-CH')} kHz` : `${hz} Hz`);

/**
 * @param {string} question
 * @param {{ getTutorial: (id: string) => any, tutorials: Array<Object> }} deps
 */
export function answerQl1(question, { getTutorial, tutorials }) {
  const analysis = analyze(question);
  const { concepts, entities } = analysis;
  const has = (concept) => concepts.has(concept);
  const meta = { entities, concepts: [...concepts.keys()] };

  /** Parameter für ein Tutorial: Standard + genannte Werte (nur bekannte Schlüssel). */
  const paramsFor = (id, extra = {}) => {
    const defaults = getTutorial(id)?.params ?? {};
    const params = { ...defaults, ...extra };
    for (const key of ['channel', 'scene', 'mix', 'dca']) {
      if (entities[key] !== undefined && key in defaults) params[key] = entities[key];
    }
    return params;
  };
  const suggestion = (id, label, params = paramsFor(id)) => ({ tutorial: id, label: label ?? getTutorial(id)?.title ?? id, params });
  const notes = (params) => {
    let text = '';
    if (entities.channelOutOfRange !== undefined && 'channel' in params) {
      // UNSICHER: Kanäle ab 17 liegen auf der QL1 in weiteren Faderbänken; die Simulation zeigt nur 1–16.
      text += ` (Kanal ${entities.channelOutOfRange} liegt nicht auf der simulierten Faderbank 1–${INTENT.maxChannel}, ich nehme Kanal ${params.channel}.)`;
    }
    if (entities.hz) text += ` Du hast ${formatHz(entities.hz)} genannt – stelle FREQUENCY ungefähr darauf.`;
    return text;
  };

  // 1. Hilfe / Liste
  const topics = conceptsOfKind(concepts, 'topic:');
  if (has('ask:list') && topics.length === 0) {
    return { kind: 'help', text: `Ich kann dir ${tutorials.length} Abläufe Schritt für Schritt auf der Konsole zeigen. Wähle eines aus oder frag frei, z. B. "Was macht der HPF?" oder "Stimme auf Kanal 3 klingt dumpf".`, suggestions: tutorials.map((t) => suggestion(t.id, t.title)), ...meta };
  }

  // 2. Klangproblem
  const problems = conceptsOfKind(concepts, 'prob:');
  if (problems.length && !has('topic:octave')) {
    const instrument = conceptsOfKind(concepts, 'inst:')[0];
    const routes = [...new Map(problems.map((problem) => [TONE_ROUTES[problem].tutorial, problem])).values()];
    const build = (problem) => {
      const route = TONE_ROUTES[problem];
      const info = INSTRUMENTS[instrument];
      const defaults = getTutorial(route.tutorial)?.params ?? {};
      const params = paramsFor(route.tutorial, {
        instrument: info?.label ?? (entities.channel ? GENERIC_SOURCE : defaults.instrument),
        channel: entities.channel ?? info?.channel ?? defaults.channel
      });
      const special = route.byInstrument?.[instrument];
      return { route, special, params };
    };
    if (routes.length > 1) {
      return { kind: 'disambiguate', intent: 'tone', text: 'Das klingt nach mehreren Baustellen. Womit fangen wir an?', suggestions: routes.slice(0, INTENT.maxSuggestions).map((problem) => { const { route, params } = build(problem); return suggestion(route.tutorial, route.label, params); }), ...meta };
    }
    const { route, special, params } = build(routes[0]);
    const alternatives = special?.alternatives ?? route.alternatives ?? [];
    return {
      kind: 'tone', intent: route.tutorial, confidence: 1,
      text: fillTemplate(special?.text ?? route.text, params) + notes(params),
      suggestions: [suggestion(route.tutorial, route.label, params), ...alternatives.map((alt) => suggestion(alt.tutorial, alt.label, paramsFor(alt.tutorial, { channel: params.channel })))],
      ...meta
    };
  }

  // Themen-Intents bewerten (für 3. und 4.)
  const ranked = rankIntents(concepts, INTENTS);
  const [top, second] = ranked;
  /** Konzepte, die ein Kandidat tatsächlich getroffen hat. */
  const matched = (candidate) => Object.keys(candidate.intent.signals).filter(has);
  const topIsSpecific = top && top.confidence >= INTENT.minConfidence && matched(top).some((concept) => concept.startsWith('action:'));

  // 3. Erklärfrage (außer die Frage nennt eine konkrete Aktion: "Automixer-Parameter")
  if (has('ask:explain') && !topIsSpecific) {
    const topic = topics.find((concept) => GLOSSARY[concept]);
    if (topic) {
      const entry = GLOSSARY[topic];
      return { kind: 'explain', intent: topic, confidence: 1, text: `${entry.title}: ${entry.text} Soll ich es dir auf der Konsole zeigen?`, suggestions: [suggestion(entry.tutorial, `Zeig es mir: ${getTutorial(entry.tutorial)?.title ?? entry.title}`)], ...meta };
    }
  }

  // 4. Themen-Intents. Knapp dahinter liegende Kandidaten zählen nur als
  // Alternative, wenn sie etwas treffen, das der beste nicht trifft
  // ("Automixer kurz" → Kurzfassung, nicht Nachfrage gegen "Automixer").
  if (top && top.confidence >= INTENT.minConfidence) {
    const topMatched = new Set(matched(top));
    const close = ranked.filter((c) => c !== top && c.confidence >= INTENT.minConfidence && top.confidence - c.confidence <= INTENT.ambiguityMargin
      && c.intent.tutorial !== top.intent.tutorial && matched(c).some((concept) => !topMatched.has(concept)));
    if (second && close.length) {
      const options = [top, ...close].slice(0, INTENT.maxSuggestions);
      return { kind: 'disambiguate', intent: top.intent.id, confidence: top.confidence, text: 'Meinst du eines davon?', suggestions: options.map((c) => suggestion(c.intent.tutorial)), ...meta };
    }
    const params = paramsFor(top.intent.tutorial);
    return { kind: 'start', intent: top.intent.id, confidence: top.confidence, text: fillTemplate(top.intent.reply, params) + notes(params), tutorial: { id: top.intent.tutorial, params }, ...meta };
  }
  if (top && top.confidence >= INTENT.suggestConfidence) {
    const options = ranked.filter((c) => c.confidence >= INTENT.suggestConfidence).slice(0, INTENT.maxSuggestions);
    return { kind: 'suggest', intent: top.intent.id, confidence: top.confidence, text: options.length > 1 ? 'Meinst du eines davon?' : `Meinst du "${getTutorial(top.intent.tutorial)?.title}"?`, suggestions: options.map((c) => suggestion(c.intent.tutorial)), ...meta };
  }

  // 5. Fallback: Teil-Treffer (ohne Pflichtkonzepte) oder Empfehlungen
  const partial = rankIntents(concepts, INTENTS, { ignoreRequires: true }).slice(0, INTENT.maxSuggestions);
  if (partial.length) {
    return { kind: 'fallback', confidence: 0, text: 'Da bin ich nicht ganz sicher. Meinst du eines davon?', suggestions: partial.map((c) => suggestion(c.intent.tutorial)), ...meta };
  }
  const featured = tutorials.filter((t) => t.featured).slice(0, INTENT.maxSuggestions);
  return {
    kind: 'fallback', confidence: 0,
    text: 'Dazu habe ich noch kein Tutorial. Frag z. B. nach Gain, EQ, HPF, Szenen, Dante, Monitor-Mix, DCA, USB oder beschreibe ein Klangproblem ("Kick braucht mehr Druck"). Oder wähle:',
    suggestions: [...featured.map((t) => suggestion(t.id, t.title)), { label: 'Alle Tutorials', question: 'Welche Tutorials gibt es?' }],
    ...meta
  };
}
