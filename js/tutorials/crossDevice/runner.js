/**
 * tutorials/crossDevice/runner.js – Ablauf geräteübergreifender Tutorials in
 * der Setup-Ansicht (js/devices/setupView.js).
 *
 * Nutzt dieselben Bausteine wie die Geräte (Chat-Panel, Antwort-Provider,
 * Schritt-Engine, Highlighter). Neu ist nur die Verteilung auf mehrere Flächen:
 *  - Highlighter und Touchscreen-Fenster werden pro Schritt an die Fläche des
 *    Schritts (step.device) weitergereicht; vorher wechselt der Fokus (am
 *    Handy der Tab) auf diese Fläche, damit Zoom und Markierung dort wirken.
 *  - Zubehör-Schritte (step.accessory) markieren die Infokarte in der
 *    Verbindungsleiste (Sender, Kabel) statt eines Bedienelements.
 */
import { createLocalAnswerProvider } from '../answerProvider.js';
import { createHighlighter } from '../highlighter.js';
import { createTutorialEngine } from '../tutorialEngine.js';
import { createChatPanel } from '../chatPanel.js';
import { prefixIds } from '../../devices/deviceTutorials.js';
import { resolveTarget } from '../targets.js';

/** Fenster eines Schritts: eigener Wert oder der des letzten Schritts davor auf DEMSELBEN Gerät. */
function screenForStep(steps, index) {
  const device = steps[index].device;
  for (let i = index; i >= 0; i--) {
    if (steps[i].device !== device) continue;
    if ('screen' in steps[i]) return { id: steps[i].screen, params: steps[i].screenParams ?? {} };
  }
  return null;
}

/** Schlüsselwort-Intents aus den Tutorials (Schema js/tutorials/intents.js). */
const intentsFor = (tutorials) => tutorials.map((tutorial) => ({
  id: tutorial.id,
  keywords: [
    { words: tutorial.keywords ?? [], weight: 2 },
    { words: tutorial.title.toLowerCase().split(/[^a-zäöüß0-9]+/).filter((word) => word.length > 3), weight: 1 },
    // Zusätzliche Schlüsselwörter des Tutorials (optional, z. B. Synonyme auf Deutsch).
    ...(tutorial.intentWords ?? [])
  ],
  reply: tutorial.summary + ' Ich zeige dir die Schritte auf den Geräten – die Markierung wechselt zwischen den Flächen.',
  tutorial: tutorial.id
}));

/**
 * @param {Object} options
 * @param {HTMLElement} options.panel                Chat-Panel des Setups
 * @param {string} options.key                       Setup-Schlüssel (für eindeutige IDs)
 * @param {Object[]} options.tutorials               geräteübergreifende Tutorials dieses Setups
 * @param {(id: string) => { root: HTMLElement, screenWindows?: { show: Function, hide: Function } }|null} options.pane
 * @param {(id: string, view?: string|null) => void} options.focusPane   Fläche fokussieren (Tab am Handy); view = Ansicht bei Flächen mit mehreren (QL1)
 * @param {(id: string|null) => void} options.markAccessory  Infokarte markieren (null = keine)
 * @param {{ focus: Function, overview: Function }} [options.zoom]
 * @param {() => void} options.rescale
 * @param {{ greeting: string, examples: string[], placeholder: string, fallback: string }} options.text
 */
export function initCrossDeviceRunner({ panel, key, tutorials, pane, focusPane, markAccessory, zoom, rescale, text }) {
  const getTutorial = (id) => tutorials.find((tutorial) => tutorial.id === id) ?? null;
  const highlighters = new Map();
  const highlighterFor = (id) => {
    const surface = pane(id);
    if (!surface) return null;
    if (!highlighters.has(id)) highlighters.set(id, createHighlighter(surface.root));
    return highlighters.get(id);
  };
  let current = null;

  const highlighter = {
    highlight(target) {
      highlighters.forEach((entry) => entry.clear());
      if (!target || !current?.device) return null;
      return highlighterFor(current.device)?.highlight(target) ?? null;
    },
    clear: () => highlighters.forEach((entry) => entry.clear()),
    current: () => [...highlighters.values()].map((entry) => entry.current()).find(Boolean) ?? null
  };

  const screenWindows = {
    show() {
      if (!current?.device) return;
      const screen = screenForStep(current.tutorial.steps, current.index);
      const windows = pane(current.device)?.screenWindows;
      if (screen && windows) windows.show(screen.id, { ...current.params, ...screen.params });
    },
    hide() {
      current?.tutorial.steps.map((step) => step.device).filter(Boolean)
        .forEach((id) => pane(id)?.screenWindows?.hide());
    }
  };

  let chat;
  let activeParams = {};
  const engine = createTutorialEngine({
    state: null,
    screenWindows,
    highlighter,
    getTutorial,
    onTarget: (node) => zoom?.focus(node),
    onFinish: () => { markAccessory(null); zoom?.overview(); },
    onChange(snap) {
      if (snap.active) {
        const step = snap.tutorial.steps[snap.index];
        current = { tutorial: snap.tutorial, index: snap.index, device: step.device ?? null, params: activeParams };
        // Fläche mit mehreren Ansichten (QL1): Ansicht des Schritts, sonst die des Ziels (Register).
        if (step.device) focusPane(step.device, step.view ?? (step.target ? resolveTarget(step.target, activeParams)?.view : null));
        markAccessory(step.accessory ?? null);
      }
      chat.renderStep(snap);
      if (!snap.active) {
        screenWindows.hide();
        current = null;
        if (snap.reason === 'finished') chat.addMessage('system', '✓ „' + snap.tutorial.title + '“ abgeschlossen.');
        if (snap.reason === 'stopped') chat.addMessage('system', 'Tutorial beendet.');
      }
    }
  });

  const startTutorial = (id, params) => {
    const tutorial = getTutorial(id);
    if (!tutorial) return;
    if (engine.isActive()) engine.stop();
    activeParams = { ...tutorial.params, ...(params ?? {}) };
    chat.addMessage('system', '▶ ' + tutorial.title);
    engine.start(id, params);
  };

  const provider = createLocalAnswerProvider({
    getTutorial,
    intents: intentsFor(tutorials),
    fallback: { reply: text.fallback, suggestions: tutorials.map((tutorial) => ({ tutorial: tutorial.id, label: tutorial.title })) },
    useChannel: false
  });

  async function ask(question) {
    chat.addMessage('user', question);
    const hideTyping = chat.showTyping();
    let answer;
    try {
      answer = await provider.answer(question, {});
    } catch (error) {
      console.error(error);
      answer = { text: 'Da ist etwas schiefgelaufen. Bitte nochmal versuchen.' };
    }
    hideTyping();
    chat.addMessage('bot', answer.text, answer.suggestions ?? []);
    if (answer.tutorial) startTutorial(answer.tutorial.id, answer.tutorial.params);
  }

  chat = createChatPanel({
    root: panel,
    tutorials,
    onAsk: ask,
    onStartTutorial: startTutorial,
    controls: { next: engine.next, prev: engine.prev, stop: engine.stop },
    onLayoutChange: rescale
  });
  prefixIds(panel, key);
  const input = panel.querySelector('input[name="question"]');
  if (input) input.placeholder = text.placeholder;
  chat.addMessage('bot', text.greeting, [
    ...text.examples.map((example) => ({ label: example, question: example })),
    ...tutorials.map((tutorial) => ({ label: tutorial.title, tutorial: tutorial.id, title: tutorial.summary }))
  ]);

  return { engine, startTutorial, ask, stop: () => engine.stop() };
}
