/**
 * tutorials/index.js – Verdrahtet das Tutorial-System:
 * Chat (chatPanel) → answerProvider → tutorialEngine → highlighter +
 * screenWindows auf der virtuellen Konsole.
 *
 * Eine echte KI wird angebunden, indem hier statt des lokalen Providers
 * createRemoteAnswerProvider({ endpoint, fallback }) übergeben wird.
 */
import { TUTORIALS, getTutorial } from './data/index.js';
import { createLocalAnswerProvider } from './answerProvider.js';
import { createHighlighter } from './highlighter.js';
import { createScreenWindows } from './screenWindows.js';
import { createTutorialEngine } from './tutorialEngine.js';
import { createChatPanel } from './chatPanel.js';

/**
 * @param {Object} options
 * @param {HTMLElement} options.panel        #tutorial-panel
 * @param {HTMLElement} options.windowLayer  Fensterebene des Touchscreens
 * @param {ReturnType<import('../state.js').createState>} options.state
 * @param {() => void} options.rescale       aktive Ansicht neu skalieren
 * @param {{ focus: (node: HTMLElement) => void, overview: () => void }} options.zoom  Zoom auf das Ziel / zurück
 * @param {{ answer: Function }} [options.answerProvider]
 */
export function initTutorials({ panel, windowLayer, state, rescale, zoom, answerProvider }) {
  const provider = answerProvider ?? createLocalAnswerProvider({ getTutorial, tutorials: TUTORIALS });
  const highlighter = createHighlighter();
  const screenWindows = createScreenWindows(windowLayer);
  let chat;

  const engine = createTutorialEngine({
    state,
    screenWindows,
    highlighter,
    getTutorial,
    onTarget: (node) => zoom.focus(node),
    onFinish: () => zoom.overview(),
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
      view: document.body.dataset.view,
      selectedChannel: state.get().selectedId,
      tutorials: TUTORIALS.map(({ id, title, summary, params, featured }) => ({ id, title, summary, params, featured }))
    };
    let answer;
    try {
      answer = await provider.answer(question, context);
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
    // Begrüßung: nur hervorgehobene Tutorials als Chips (alle über "Welche Tutorials gibt es?").
    tutorials: TUTORIALS.filter((tutorial) => tutorial.featured),
    onAsk: ask,
    onStartTutorial: startTutorial,
    controls: { next: engine.next, prev: engine.prev, stop: engine.stop },
    onLayoutChange: rescale
  });
  chat.greet('Hallo! Frag mich etwas zur QL1 – ich zeige dir die Schritte direkt auf der Konsole. Zum Beispiel:');

  return { engine, ask, startTutorial, screenWindows };
}
