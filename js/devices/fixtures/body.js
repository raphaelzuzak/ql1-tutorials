/**
 * fixtures/body.js – Gesamtansicht der Leuchte (links): Gehäuseteile aus der
 * Modell-Konfiguration (model.body.parts) und die leuchtende Linse.
 *
 * Teile: { shape: 'rect'|'ellipse', x, y, width, height, radius?, color?, role?, control? }
 * Rollen: 'lens' (leuchtet), 'led' (Status-LED), 'marker' (Rahmen um das Bedienfeld),
 * sonst Gehäuse. `control` (Suffix) macht ein Teil antippbar/erklärbar:
 * data-control = <prefix>-<control>.
 */
import { el, place } from '../../dom.js';
import { FIXTURE_LAYOUT, OVERVIEW_CAPTION, UNSURE_LABEL, GLOW_OFF } from './config.js';

export function buildOverview(parent, model) {
  const L = FIXTURE_LAYOUT.overview;
  const { caption, footnote } = FIXTURE_LAYOUT;
  const box = el('section', 'fx-overview');
  place(box, L.x, L.y, L.width, L.height);
  box.style.borderRadius = `${L.radius}px`;
  box.dataset.control = `${model.prefix}-overview`;
  box.append(Object.assign(el('h3', 'fx-caption', `${OVERVIEW_CAPTION} · ${model.short}`), { style: `left:${caption.inset}px;top:${caption.inset / 2}px;font-size:${caption.fontSize}px;height:${caption.height}px;line-height:${caption.height}px` }));

  const stageTop = caption.height + caption.inset / 2;
  const stage = el('div', 'fx-stage');
  place(stage, caption.inset, stageTop, L.width - caption.inset * 2, L.height - stageTop - footnote.height - caption.inset * 1.5);
  const lenses = [];
  const leds = [];
  model.body.parts.forEach((part) => {
    const node = el(part.role === 'button' ? 'button' : 'div', `fx-part fx-part--${part.shape ?? 'rect'}${part.role ? ` fx-part--${part.role}` : ''}`);
    if (part.role === 'button') { node.type = 'button'; node.setAttribute('aria-label', part.aria ?? part.control); }
    place(node, part.x, part.y, part.width, part.height);
    if (part.radius !== undefined) node.style.borderRadius = `${part.radius}px`;
    if (part.color) node.style.background = part.color;
    if (part.text) { node.textContent = part.text; node.style.fontSize = `${part.fontSize}px`; }
    if (part.control) node.dataset.control = `${model.prefix}-${part.control}`;
    if (part.role === 'lens') lenses.push(node);
    if (part.role === 'led') leds.push(node);
    stage.append(node);
  });
  box.append(stage);

  const note = el('p', 'fx-footnote');
  place(note, footnote.inset, L.height - footnote.height - footnote.inset / 2, L.width - footnote.inset * 2, footnote.height);
  note.style.fontSize = `${footnote.fontSize}px`;
  note.append(el('b', 'fx-badge', UNSURE_LABEL), document.createTextNode(` ${model.unsureShort}`));
  box.append(note);
  parent.append(box);

  /** Leuchtet die Linse in Farbe/Helligkeit (level 0…1). */
  function setGlow({ color, level } = GLOW_OFF) {
    lenses.forEach((lens) => {
      lens.style.setProperty('--fx-glow', color);
      lens.style.setProperty('--fx-level', String(level));
    });
    box.classList.toggle('is-lit', level > 0);
  }
  /** Status-LED der Leuchte (z. B. Gerät an / Signal). */
  function setLed(color) { leds.forEach((led) => led.style.setProperty('--fx-led', color)); }
  setGlow(GLOW_OFF);
  return { box, setGlow, setLed };
}
