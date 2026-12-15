/**
 * software/objektiv-simulator/device.js – Gerätemodul „Objektiv-Simulator“
 * (Video → Software).
 *
 * Bindet die bestehende Seite objektiv-simulator.html per iframe ein.
 * Die Füll-Regeln werden zusätzlich als <style>-Element eingefügt, damit die
 * Einbettung auch dann den Gerätebereich füllt, wenn embed.css (noch) nicht
 * geladen ist oder aus dem Browser-Cache fehlt.
 *
 * Das iframe erhält seine Quelle erst, wenn der Geräte-Container sichtbar ist
 * und eine Größe hat: Alle Geräte werden beim Start in versteckten Containern
 * aufgebaut, und Safari/iOS kann iframes, die in display:none geladen wurden,
 * nach dem Einblenden leer lassen.
 *
 * Das Gerät hat keine Tutorials und keine Erklärtexte; Chat-Inhalte sind
 * deshalb leer, aber vollständig gesetzt, damit das gemeinsame Tutorial-System
 * (deviceTutorials.js) ohne Fehler startet. Das Chat-Panel wird für dieses
 * Gerät ausgeblendet (embed.css).
 */
import { EMBED, FILL_STYLE_ID } from './config.js';

function ensureStylesheet() {
  if (document.querySelector(`link[href="${EMBED.stylesheet}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = EMBED.stylesheet;
  document.head.append(link);
}

/**
 * Füll-Layout als eigenes <style>-Element (Regeln aus embed.css). Ein
 * Stylesheet mit !important gewinnt gegen die Inline-Werte des gemeinsamen
 * Scalers; ein Inline-!important auf transform würde der Scaler dagegen beim
 * nächsten Skalieren entfernen. So füllt die Einbettung den Gerätebereich
 * auch, wenn embed.css fehlt oder noch nicht geladen ist.
 */
function ensureFillStyle() {
  if (document.getElementById(FILL_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = FILL_STYLE_ID;
  style.textContent = EMBED.fillCss;
  document.head.append(style);
}

function isShown(container) {
  return Boolean(container) && !container.hidden && container.clientWidth > 0 && container.clientHeight > 0
    && getComputedStyle(container).display !== 'none';
}

/** Setzt die iframe-Quelle, sobald der Container zum ersten Mal sichtbar ist. */
function loadWhenShown(container, frame) {
  let loaded = false;
  const tryLoad = () => {
    if (loaded || !isShown(container)) return;
    loaded = true;
    frame.src = EMBED.src;
    observer.disconnect();
    mutations.disconnect();
  };
  const observer = new ResizeObserver(tryLoad);
  const mutations = new MutationObserver(tryLoad);
  observer.observe(container);
  mutations.observe(container, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
  // #app ist während des Ladens display:none; danach blendet der Router das Gerät ein.
  mutations.observe(document.getElementById('app') ?? document.body, { attributes: true, attributeFilter: ['style', 'hidden'] });
  window.addEventListener('hashchange', () => requestAnimationFrame(tryLoad));
  requestAnimationFrame(tryLoad);
}

export default {
  id: 'objektiv-simulator',
  build(content) {
    ensureStylesheet();
    const container = content.closest('.device-view');
    container?.classList.add(EMBED.containerClass);
    ensureFillStyle();
    const frame = document.createElement('iframe');
    frame.className = 'device-embed__frame';
    frame.title = EMBED.title;
    content.append(frame);
    if (container) loadWhenShown(container, frame);
    else frame.src = EMBED.src;
    return {};
  },
  targets: {},
  tutorials: [],
  intents: [],
  fallback: { reply: 'Für den Objektiv-Simulator gibt es noch keine Tutorials.' },
  examples: [],
  greeting: 'Objektiv-Simulator – Tutorials folgen.'
};
