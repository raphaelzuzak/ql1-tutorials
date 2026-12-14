/**
 * fixtures/deviceKit.js – Macht aus einer Modell-Konfiguration ein Gerätemodul
 * im Format von js/devices/index.js + deviceTutorials.js:
 *   { id, design, build, targets, tutorials, intents, fallback, examples,
 *     explanations, greeting, placeholder }
 * Zusätzlich (für Verbindungen/Setups): dmxModes, dmx, manufacturer, modelName, unsure.
 *
 * Highlight-Ziele und Erklärtexte entstehen aus den Tasten/Bereichen der Konfiguration:
 *   data-control = <prefix>-key-<id>, <prefix>-display, <prefix>-lens, <prefix>-overview,
 *   <prefix>-panel, <prefix>-info, <prefix>-info-current, <prefix>-info-mode-<modus> …
 */
import { FIXTURE_DESIGN, DMX } from './config.js';
import { buildFixture } from './buildFixture.js';

/** Ziele: Tasten, Bereiche und modellspezifische Zusatzziele (model.targets: { suffix: label }). */
function buildTargets(model) {
  const p = model.prefix;
  const targets = {};
  const add = (suffix, label) => { targets[`${p}-${suffix}`] = { control: `${p}-${suffix}`, label }; };
  (model.panel.keys ?? []).forEach((key) => add(`key-${key.id}`, key.targetLabel ?? `Taste ${key.aria ?? key.label}`));
  add('overview', 'Gesamtansicht der Leuchte');
  add('panel', 'Bedienfeld');
  add('info', 'DMX-Kasten (Modi)');
  add('info-current', 'Aktueller Modus mit belegten Kanälen');
  model.dmxModes.forEach((mode) => add(`info-mode-${mode.id}`, `Modus ${mode.label}`));
  if (model.panel.kind !== 'form') add('display', 'Display');
  add('lens', 'Linse (Leuchtanzeige)');
  Object.entries(model.targets ?? {}).forEach(([suffix, label]) => add(suffix, label));
  return targets;
}

/** Erklärtexte: model.explain { suffix: { title, text, tip? } } plus Texte an den Tasten (key.explain). */
function buildExplanations(model) {
  const p = model.prefix;
  const table = {};
  (model.panel.keys ?? []).forEach((key) => { if (key.explain) table[`${p}-key-${key.id}`] = key.explain; });
  Object.entries(model.explain ?? {}).forEach(([suffix, entry]) => { table[`${p}-${suffix}`] = entry; });
  model.dmxModes.forEach((mode) => {
    table[`${p}-info-mode-${mode.id}`] = { title: mode.label, text: `${mode.channels} DMX-Kanäle. ${mode.note}`, tip: 'Im Lichtpult muss dasselbe Profil mit derselben Kanalzahl gepatcht werden.' };
  });
  return table;
}

/** Chat-Daten: ein Intent je Tutorial + Hilfe. */
function buildIntents(model, tutorials) {
  const [address, mode, colour] = tutorials;
  const label = model.short;
  const intents = [
    {
      id: `${model.id}-address`,
      keywords: [
        { words: ['adresse', 'startadresse', 'dmx adresse', 'address', 'adressieren', 'patch', 'patchen'], weight: 4 },
        { words: ['dmx', 'einstellen', 'setzen', 'aendern', 'leuchte'], weight: 1 }
      ],
      reply: `Die DMX-Startadresse stellst du ${model.addressWhere}. Ich zeige dir die Schritte am ${label}.`,
      tutorial: address.id
    },
    {
      id: `${model.id}-mode`,
      keywords: [
        { words: ['modus', 'mode', 'profil', 'profile', 'kanalzahl', 'kanaele', 'kanal', 'channel', 'channels', 'betriebsart', 'tabelle'], weight: 4 },
        { words: ['dmx', 'waehlen', 'einstellen', 'umstellen', 'aendern'], weight: 1 }
      ],
      reply: `Den DMX-Modus (${model.modeWord}) legt fest, wie viele Kanäle der ${label} belegt. Ich zeige dir, wo du ihn ${model.modeWhere}.`,
      tutorial: mode.id
    },
    {
      id: `${model.id}-colour`,
      keywords: [
        { words: ['farbe', 'farben', 'color', 'colour', 'rot', 'blau', 'gruen', 'weiss', 'farbton', 'helligkeit', 'intensitaet', 'intensity', 'dimmer', 'dimmen', 'heller', 'dunkler'], weight: 4 },
        { words: ['einstellen', 'aendern', 'waehlen', 'setzen', 'leuchte'], weight: 1 }
      ],
      reply: model.colourReply,
      tutorial: colour.id
    },
    {
      id: `${model.id}-help`,
      keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
      reply: `Am ${label} kann ich dir diese Abläufe zeigen:`,
      suggestions: tutorials.map((t) => ({ tutorial: t.id, label: t.title }))
    }
  ];
  const suggestions = tutorials.map((t) => ({ tutorial: t.id, label: t.title }));
  return {
    intents,
    fallback: { reply: `Dazu habe ich für den ${label} noch kein Tutorial. Ich zeige dir die DMX-Adresse, den DMX-Modus und Farbe/Intensität.`, suggestions },
    examples: ['Wie stelle ich die DMX-Adresse ein?', 'Wie wähle ich den DMX-Modus?', 'Wie ändere ich die Farbe?']
  };
}

/**
 * @param {Object} model      Modell-Konfiguration
 * @param {Object[]} tutorials  Tutorials in der Reihenfolge [Adresse, Modus, Farbe/Intensität]
 */
export function createFixtureDevice(model, tutorials) {
  const chat = buildIntents(model, tutorials);
  return {
    id: model.id,
    design: { width: FIXTURE_DESIGN.width, height: FIXTURE_DESIGN.height },
    build(content) {
      const { screenWindows } = buildFixture(content, model);
      return { screenWindows };
    },
    targets: buildTargets(model),
    tutorials,
    intents: chat.intents,
    fallback: chat.fallback,
    examples: chat.examples,
    explanations: buildExplanations(model),
    greeting: `Hallo! Ich zeige dir am ${model.name}, wie du die DMX-Adresse, den DMX-Modus und Farbe/Intensität einstellst. Zum Beispiel:`,
    placeholder: 'Frag z. B. „Wie stelle ich die DMX-Adresse ein?“',
    // Für Verbindungen/Setups (js/devices/connections.js): stabile ID, Modi und Kanalzahlen.
    manufacturer: model.manufacturer,
    modelName: model.name,
    dmx: { minAddress: DMX.minAddress, maxAddress: DMX.maxAddress },
    dmxModes: model.dmxModes.map(({ id, label, channels }) => ({ id, label, channels })),
    unsure: model.unsure
  };
}
