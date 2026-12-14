/**
 * cameo/moving-head/tutorials.js – Tutorials der Cameo-Moving-Heads:
 * Adresse, DMX-Modus (gemeinsame Bausteine) und Farbe/Intensität im
 * Static-Modus (Werte direkt am Gerät, wie ein DMX-Pult).
 *
 * model.tutorial.colour: { path, start, goal, special, steps: [{ field, line, from, to, text }], finish }
 */
import { buildAddressAndModeTutorials, createHelpers, climb } from '../../fixtures/tutorialKit.js';

function buildColourTutorial(model) {
  const h = createHelpers(model);
  const c = model.tutorial.colour;
  const keys = model.tutorial.keys;
  const nodeId = c.path[c.path.length - 1];
  const sp = (line, values = {}) => ({ ...c.baseValues, ...values, special: c.special, page: 0, line });
  const steps = [
    ...climb(model, h, c.path, {}),
    ...h.enter(nodeId, c.enterText, {}),
    ...h.editList(nodeId, c.start, 'goalStatic', c.goal, {}, c.what)
  ];
  // Static-Seite: je Feld einstellen (Weiter) und mit ENTER zur nächsten Zeile.
  let values = { ...c.baseValues };
  c.fields.forEach((field, index) => {
    steps.push(h.step(field.text, field.useDec ? keys.dec : keys.inc, 'special', sp(index, { ...values, [field.key]: field.from }), 'next'));
    values = { ...values, [field.key]: field.to };
    const last = index === c.fields.length - 1;
    steps.push(last
      ? h.step(c.finish, keys.back, 'special', sp(index, values))
      : h.step(`Mit ${h.label(keys.enter)} springst du zur nächsten Zeile.`, keys.enter, 'special', sp(index, values)));
  });
  steps.push(h.done(c.doneText, values));
  return {
    id: `${model.id}-colour`,
    title: 'Farbe & Intensität einstellen',
    summary: 'Im Static-Modus Dimmer und Farbe direkt am Gerät setzen.',
    params: { goalStatic: c.goal, ...c.params },
    steps
  };
}

export function buildCameoTutorials(model) {
  return [...buildAddressAndModeTutorials(model), buildColourTutorial(model)];
}
