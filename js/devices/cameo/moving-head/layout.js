/**
 * cameo/moving-head/layout.js – Bildschirmabhängige Abstände der Cameo-Moving-Heads.
 * Auf niedrigen Querformat-Bildschirmen (Handy quer) bekommt nur der eigene
 * Geräte-Container unten einen Abstand, damit die Zoom-Leiste der App den
 * DMX-Kasten nicht überdeckt. Alle Werte stehen in RESPONSIVE (moving-head/config.js).
 */
import { RESPONSIVE, PORTRAIT } from './config.js';

const CAMEO_IDS = ['cameo-300', 'cameo-600'];

export function applyCameoLayout() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const { maxHeightPx, reserveBottomPx } = RESPONSIVE.shortLandscape;
  const query = window.matchMedia(`(max-height: ${maxHeightPx}px) and (orientation: landscape)`);

  const update = () => {
    let changed = false;
    CAMEO_IDS.forEach((id) => {
      const container = document.getElementById(`${id}-container`);
      if (!container) return;
      const value = query.matches ? `${reserveBottomPx}px` : '';
      if (container.style.paddingBottom !== value) {
        container.style.paddingBottom = value;
        changed = true;
      }
      const tall = window.innerHeight > window.innerWidth && !container.classList.contains('is-setup-pane');
      const top = tall ? `${PORTRAIT.reserveTopPx}px` : '';
      if (container.style.paddingTop !== top) {
        container.style.paddingTop = top;
        changed = true;
      }
    });
    // Die Skalierung (js/scaling.js) rechnet bei resize neu und berücksichtigt den Abstand.
    if (changed) window.dispatchEvent(new Event('resize'));
  };

  // Die Geräte-Container entstehen erst nach dem Laden dieses Moduls.
  // Deshalb wird der Seitenaufbau beobachtet, bis beide Container da sind.
  update();
  if (CAMEO_IDS.some((id) => !document.getElementById(`${id}-container`))) {
    const observer = new MutationObserver(() => {
      update();
      if (CAMEO_IDS.every((id) => document.getElementById(`${id}-container`))) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  // Beim Anzeigen eines Geräts ändert sich die Containergröße, ohne dass resize feuert.
  if (typeof ResizeObserver !== 'undefined') {
    const sizeObserver = new ResizeObserver(() => update());
    const observeAll = () => CAMEO_IDS.forEach((id) => {
      const container = document.getElementById(`${id}-container`);
      if (container && !container.dataset.cameoObserved) {
        container.dataset.cameoObserved = 'true';
        sizeObserver.observe(container);
      }
    });
    observeAll();
    new MutationObserver(observeAll).observe(document.body, { childList: true, subtree: true });
  }
  query.addEventListener('change', update);
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', () => setTimeout(update, 0));
}

/**
 * Hochformat-Anordnung: Gesamtansicht oben, Bedienfeld darunter, DMX-Kasten unten.
 * Wird von der gemeinsamen Skalierung aufgerufen (portrait.apply), wenn sich die
 * Fläche zwischen Hoch- und Querformat entscheidet. Im Querformat werden die
 * ursprünglichen Inline-Positionen wiederhergestellt.
 */
const saved = new WeakMap();

const PROPS = ['left', 'top', 'width', 'height', 'transform', 'transformOrigin'];

function remember(root, nodes) {
  if (saved.has(root)) return saved.get(root);
  const state = nodes.map((node) => ({ node, style: Object.fromEntries(PROPS.map((prop) => [prop, node.style[prop]])) }));
  saved.set(root, state);
  return state;
}

function setBox(node, box) {
  node.style.left = `${box.x}px`;
  node.style.top = `${box.y}px`;
  node.style.width = `${box.width}px`;
  node.style.height = `${box.height}px`;
}

export function applyPortraitLayout(root, portrait) {
  if (!root) return;
  const overview = root.querySelector(':scope > .fx-overview');
  const panel = root.querySelector(':scope > .fx-panel');
  const info = root.querySelector(':scope > .fx-info');
  if (!overview || !panel || !info) return;
  const stage = overview.querySelector('.fx-stage');
  const footnote = overview.querySelector('.fx-footnote');
  const state = remember(root, [overview, panel, info, stage, footnote].filter(Boolean));
  const isPortrait = root.dataset.cameoPortrait === 'true';
  if (!portrait) {
    if (!isPortrait) return;
    state.forEach(({ node, style }) => PROPS.forEach((prop) => { node.style[prop] = style[prop]; }));
    root.dataset.cameoPortrait = 'false';
    return;
  }
  if (isPortrait) return; const original = new Map(state.map(({ node, style }) => [node, style]));
  const px = (value) => parseFloat(value) || 0;
  setBox(overview, PORTRAIT.overview);
  setBox(panel, PORTRAIT.panel);
  setBox(info, PORTRAIT.info);
  if (stage && footnote) {
    const stageBox = original.get(stage);
    const footBox = original.get(footnote);
    const overviewBox = original.get(overview);
    // Abstände wie im Querformat: Fußnote unten, Zeichnung zwischen Überschrift und Fußnote.
    const bottomGap = px(overviewBox.height) - px(footBox.top) - px(footBox.height);
    const sideInset = px(stageBox.left);
    footnote.style.top = `${PORTRAIT.overview.height - px(footBox.height) - bottomGap}px`;
    footnote.style.width = `${PORTRAIT.overview.width - sideInset * 2}px`;
    const areaTop = px(stageBox.top);
    const areaHeight = px(footnote.style.top) - bottomGap - areaTop;
    const areaWidth = PORTRAIT.overview.width - sideInset * 2;
    const scale = Math.min(areaWidth / px(stageBox.width), areaHeight / px(stageBox.height));
    stage.style.transformOrigin = '0 0';
    stage.style.transform = `scale(${scale})`;
    stage.style.left = `${sideInset + (areaWidth - px(stageBox.width) * scale) / 2}px`;
    stage.style.top = `${areaTop + (areaHeight - px(stageBox.height) * scale) / 2}px`;
  }
  root.dataset.cameoPortrait = "true";
}
