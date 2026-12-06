/**
 * tutorials/chatPanel.js – Chat-Bereich mit Schrittkarte.
 *
 * Auf breiten Bildschirmen rechts angedockt, auf schmalen unten; beides ist
 * einklappbar (Umschaltung über body[data-layout], siehe js/layout.js und
 * css/tutorial.css).
 * Enthält: Schrittkarte (Text, Fortschritt, Zurück/Weiter/Beenden),
 * Chatverlauf (Begrüßung mit Vorschlags-Chips) und Eingabefeld.
 */
import { CHAT } from './config.js';
import { el } from '../dom.js';

/**
 * @param {Object} options
 * @param {HTMLElement} options.root            #tutorial-panel
 * @param {Array<Object>} options.tutorials     Tutorial-Register
 * @param {(question: string) => void} options.onAsk
 * @param {(id: string, params?: Object) => void} options.onStartTutorial
 * @param {{ next: () => void, prev: () => void, stop: () => void }} options.controls
 * @param {() => void} options.onLayoutChange   z. B. Konsole neu skalieren
 */
export function createChatPanel({ root, tutorials, onAsk, onStartTutorial, controls, onLayoutChange }) {
  root.innerHTML = `
    <div class="tut-panel__header">
      <h2 id="tut-panel-title">Assistent</h2>
      <button type="button" class="tut-panel__toggle" aria-controls="tut-panel-body" aria-expanded="true" aria-label="Chat ein-/ausklappen"><span aria-hidden="true">▾</span></button>
    </div>
    <section class="tut-step" hidden aria-live="polite" aria-labelledby="tut-step-title">
      <div class="tut-step__head">
        <span class="tut-step__title" id="tut-step-title"></span>
        <span class="tut-step__count"></span>
      </div>
      <div class="tut-step__progress" role="progressbar" aria-valuemin="1"><span></span></div>
      <p class="tut-step__text"></p>
      <p class="tut-step__target"></p>
      <div class="tut-step__buttons">
        <button type="button" data-action="prev">Zurück</button>
        <button type="button" data-action="next" class="is-primary">Weiter</button>
        <button type="button" data-action="stop">Beenden</button>
      </div>
    </section>
    <div class="tut-panel__body" id="tut-panel-body">
      <div class="tut-chat__log" role="log" aria-live="polite" aria-label="Chatverlauf"></div>
      <form class="tut-chat__form" autocomplete="off">
        <input type="text" name="question" placeholder="Frag z. B. „Wie aktiviere ich den Automixer?“" aria-label="Frage an den Assistenten" enterkeyhint="send">
        <button type="submit">Senden</button>
      </form>
    </div>`;

  const $ = (selector) => root.querySelector(selector);
  const log = $('.tut-chat__log');
  const form = $('.tut-chat__form');
  const input = form.elements.question;
  const stepCard = $('.tut-step');
  const toggle = $('.tut-panel__toggle');

  const scrollToEnd = () => { log.scrollTop = log.scrollHeight; };

  function trim() {
    while (log.children.length > CHAT.maxMessages) log.firstElementChild.remove();
  }

  /**
   * @param {'user'|'bot'|'system'} role
   * @param {string} text
   * @param {Array<{label: string, tutorial?: string, params?: Object, question?: string}>} [suggestions]
   *        tutorial = Tutorial starten, question = Frage stellen
   */
  function addMessage(role, text, suggestions = []) {
    const message = el('div', `tut-msg tut-msg--${role}`);
    message.append(el('p', '', text));
    if (suggestions.length) {
      const row = el('div', 'tut-msg__actions');
      suggestions.forEach((suggestion) => {
        const kind = suggestion.question ? 'question' : 'tutorial';
        const button = el('button', `tut-chip tut-chip--${kind}`, kind === 'tutorial' ? `▶ ${suggestion.label}` : suggestion.label);
        button.type = 'button';
        if (suggestion.title) button.title = suggestion.title;
        if (suggestion.tutorial) button.dataset.tutorial = suggestion.tutorial;
        button.addEventListener('click', () => (suggestion.question
          ? onAsk(suggestion.question)
          : onStartTutorial(suggestion.tutorial, suggestion.params)));
        row.append(button);
      });
      message.append(row);
    }
    log.append(message);
    trim();
    scrollToEnd();
    return message;
  }

  function showTyping() {
    const message = addMessage('bot', '…');
    message.classList.add('is-typing');
    return () => message.remove();
  }

  /** Begrüßung mit Beispielfragen und allen Tutorials als Chips. */
  function greet(text) {
    addMessage('bot', text, [
      ...CHAT.examples.map((example) => ({ label: example, question: example })),
      ...tutorials.map((tutorial) => ({ label: tutorial.title, tutorial: tutorial.id, title: tutorial.summary }))
    ]);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    onAsk(question);
  });

  stepCard.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action) controls[action]?.();
  });

  function setCollapsed(collapsed) {
    root.classList.toggle('is-collapsed', collapsed);
    toggle.setAttribute('aria-expanded', String(!collapsed));
    onLayoutChange();
  }
  const flip = () => setCollapsed(!root.classList.contains('is-collapsed'));
  toggle.addEventListener('click', flip);
  // Die ganze Titelzeile ist ein großes Tippziel zum Auf-/Zuklappen.
  $('#tut-panel-title').addEventListener('click', flip);

  /** Layout kommt aus js/layout.js (body[data-layout]). */
  const isDockedBottom = () => document.body.dataset.layout === 'stacked';

  /** @param {import('./tutorialEngine.js').EngineSnapshot} snap */
  function renderStep(snap) {
    const wasHidden = stepCard.hidden;
    stepCard.hidden = !snap.active;
    root.classList.toggle('has-step', snap.active);
    if (snap.active) {
      $('.tut-step__title').textContent = snap.tutorial.title;
      $('.tut-step__count').textContent = `Schritt ${snap.index + 1} von ${snap.total}`;
      const progress = $('.tut-step__progress');
      progress.setAttribute('aria-valuemax', String(snap.total));
      progress.setAttribute('aria-valuenow', String(snap.index + 1));
      progress.firstElementChild.style.width = `${((snap.index + 1) / snap.total) * 100}%`;
      $('.tut-step__text').textContent = snap.text;
      $('.tut-step__target').textContent = snap.targetLabel
        ? `Markiert: ${snap.targetLabel}${snap.advance === 'click' ? ' – antippen oder „Weiter“' : ''}`
        : '';
      $('[data-action="prev"]').disabled = snap.index === 0;
      $('[data-action="next"]').textContent = snap.index === snap.total - 1 ? 'Fertig' : 'Weiter';
      // Auf dem Telefon den Chat einklappen, damit die Konsole Platz hat.
      if (wasHidden && isDockedBottom()) setCollapsed(true);
      // Rechts eingeklappt wären die Schritte unerreichbar → aufklappen.
      if (wasHidden && !isDockedBottom() && root.classList.contains('is-collapsed')) setCollapsed(false);
    }
    if (wasHidden !== stepCard.hidden) onLayoutChange();
  }

  // Unten angedockt (Handy hochkant) startet der Chat eingeklappt, damit die
  // Konsole den Platz bekommt; die Titelzeile bleibt als Leiste sichtbar.
  if (document.body.dataset.layout === 'stacked') root.classList.add('is-collapsed');
  toggle.setAttribute('aria-expanded', String(!root.classList.contains('is-collapsed')));

  return { addMessage, showTyping, renderStep, setCollapsed, greet };
}
