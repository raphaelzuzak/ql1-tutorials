/**
 * devices/deviceTutorials.js – Tutorial-System für ein weiteres Gerät.
 *
 * Nutzt dieselben Bausteine wie das QL1 (js/tutorials/): Chat-Panel,
 * Antwort-Provider, Schritt-Engine und Highlighter. Gerätespezifisch sind
 * nur die Daten aus dem Gerätemodul (device.js):
 *  - targets    Highlight-Ziele (werden ins zentrale Register targets.js
 *               eingetragen; Schlüssel tragen ein Gerätepräfix)
 *  - screens    Touchscreen-Fenster (screenWindows.js im Gerätemodul)
 *  - tutorials  Tutorial-Daten (ein Tutorial pro Datei)
 *  - intents/fallback/examples/greeting/placeholder  Chat-Inhalte
 *  - extractParams (optional)  Parameter aus der Frage lesen (z. B. „Kamera 2“)
 * Die QL1-Instanz (js/tutorials/index.js) bleibt davon unberührt.
 */
import { TARGETS } from '../tutorials/targets.js';
import { createLocalAnswerProvider } from '../tutorials/answerProvider.js';
import { createHighlighter } from '../tutorials/highlighter.js';
import { createTutorialEngine } from '../tutorials/tutorialEngine.js';
import { createChatPanel } from '../tutorials/chatPanel.js';
import { crossAnswer } from '../tutorials/crossDevice/bridge.js';

/** Trägt Geräteziele ins zentrale Register ein (ohne vorhandene zu überschreiben). */
function registerTargets(targets) {
  Object.entries(targets).forEach(([key, target]) => {
    if (key in TARGETS) {
      console.warn(`Highlight-Ziel existiert bereits und wird nicht überschrieben: ${key}`);
      return;
    }
    TARGETS[key] = target;
  });
}

/**
 * IDs im Panel eindeutig machen (das QL1-Panel nutzt dieselben IDs) und
 * aria-Verweise mitziehen.
 */
export function prefixIds(root, prefix) {
  const ids = [...root.querySelectorAll('[id]')].map((node) => node.id);
  ids.forEach((id) => { root.querySelector(`#${CSS.escape(id)}`).id = `${prefix}-${id}`; });
  ['aria-controls', 'aria-labelledby'].forEach((attr) => {
    root.querySelectorAll(`[${attr}]`).forEach((node) => {
      const value = node.getAttribute(attr);
      if (ids.includes(value)) node.setAttribute(attr, `${prefix}-${value}`);
    });
  });
  const labelled = root.getAttribute('aria-labelledby');
  if (ids.includes(labelled)) root.setAttribute('aria-labelledby', `${prefix}-${labelled}`);
}

/**
 * @param {Object} options
 * @param {Object} options.device        Gerätemodul (default export von device.js)
 * @param {HTMLElement} options.root     Pult-Element (Highlights nur darin suchen)
 * @param {HTMLElement} options.panel    Chat-Panel des Geräts
 * @param {{ show: Function, hide: Function }} options.screenWindows  Fenster des Touchscreens (chamsys/screenWindows.js)
 * @param {() => void} options.rescale
 * @param {{ focus: (node: HTMLElement|null) => void, overview: () => void }} [options.zoom]  Zoom-Führung (js/layout.js, ZOOM_GUIDE)
 */
export function initDeviceTutorials({ device, root, panel, screenWindows, rescale, zoom }) {
  registerTargets(device.targets);
  const getTutorial = (id) => device.tutorials.find((tutorial) => tutorial.id === id) ?? null;
  const provider = createLocalAnswerProvider({
    getTutorial,
    intents: device.intents,
    fallback: device.fallback,
    useChannel: false,
    extractParams: device.extractParams
  });
  const highlighter = createHighlighter(root);
  let chat;

  const engine = createTutorialEngine({
    state: null,
    screenWindows,
    highlighter,
    getTutorial,
    onTarget: (node) => zoom?.focus(node),
    onFinish: () => zoom?.overview(),
    onChange(snap) {
      chat.renderStep(snap);
      if (!snap.active && snap.reason === 'finished') chat.addMessage('system', `✓ „${snap.tutorial.title}“ abgeschlossen.`);
      if (!snap.active && snap.reason === 'stopped') chat.addMessage('system', 'Tutorial beendet.');
    }
  });

  const startTutorial = (id, params) => {
    const tutorial = getTutorial(id);
    if (!tutorial) return;
    if (engine.isActive()) engine.stop();
    chat.addMessage('system', `▶ ${tutorial.title}`);
    engine.start(id, params);
  };

  async function ask(question) {
    chat.addMessage('user', question);
    const hideTyping = chat.showTyping();
    const context = {
      device: device.id,
      tutorials: device.tutorials.map(({ id, title, summary, params }) => ({ id, title, summary, params }))
    };
    let answer;
    try {
      // Fragen zu Setups über mehrere Geräte („QL1 mit Dante Controller verbinden“) öffnen die Setup-Ansicht.
      answer = crossAnswer(question, device.id) ?? await provider.answer(question, context);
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
    tutorials: device.tutorials,
    onAsk: ask,
    onStartTutorial: startTutorial,
    controls: { next: engine.next, prev: engine.prev, stop: engine.stop },
    onLayoutChange: rescale
  });
  prefixIds(panel, device.id);
  const input = panel.querySelector('input[name="question"]');
  if (input && device.placeholder) input.placeholder = device.placeholder;
  // Begrüßung mit geräteeigenen Beispielfragen (chatPanel.greet() nutzt die QL1-Beispiele).
  chat.addMessage('bot', device.greeting, [
    ...device.examples.map((example) => ({ label: example, question: example })),
    ...device.tutorials.map((tutorial) => ({ label: tutorial.title, tutorial: tutorial.id, title: tutorial.summary }))
  ]);

  return { engine, ask, startTutorial };
}
