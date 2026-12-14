/**
 * fixtures/tutorialKit.js – Bausteine für die einfachen Leuchten-Tutorials
 * (DMX-Adresse, DMX-Modus, Farbe/Intensität) von Modellen mit Menü-Display.
 *
 * Jeder Schritt setzt das Display selbst (screen = Ansicht der Menü-Maschine,
 * screenParams = Position/Werte), damit „Weiter“ und „Zurück“ immer ein
 * stimmiges Bild zeigen; echte Tastendrücke wirken zusätzlich live.
 * Tutorial-Parameter heißen `goal…` und kollidieren so nicht mit den Menüwerten.
 *
 * model.tutorial: {
 *   keys:   { open, next, enter, inc, dec, back }   Tasten-IDs (model.panel.keys)
 *   address:{ nodeId, goal }
 *   mode:   { path: [Knoten-IDs], goal, start, title, note }
 * }
 */

function walk(node, id) {
  if (node.id === id) return node;
  for (const child of node.items ?? []) {
    const hit = walk(child, id);
    if (hit) return hit;
  }
  return null;
}

export function createHelpers(model) {
  const { keys } = model.tutorial;
  const tree = model.menu.tree;
  const target = (id) => `${model.prefix}-key-${id}`;
  const label = (id) => model.panel.keys.find((key) => key.id === id)?.label ?? id;
  const node = (id) => walk(tree, id);
  const parentOf = (id) => {
    const find = (parent) => (parent.items ?? []).some((child) => child.id === id) ? parent : (parent.items ?? []).map(find).find(Boolean) ?? null;
    return find(tree);
  };
  const step = (text, targetId, screen, screenParams = {}, advance = 'click') =>
    ({ text, target: targetId ? target(targetId) : undefined, advance: targetId ? advance : 'next', screen, screenParams });

  return {
    label, node, step, target,
    /** Menü öffnen (Display zeigt die Hauptanzeige). */
    open(values) {
      return [step(`Drücke ${label(keys.open)}, um das Menü zu öffnen.`, keys.open, 'status', values)];
    },
    /** In einer Ebene zum Eintrag `id` scrollen (je ein Schritt pro Tastendruck). */
    scrollTo(parent, id, values) {
      const items = parent.items;
      const goal = items.findIndex((item) => item.id === id);
      const steps = [];
      for (let i = 0; i < goal; i++) {
        steps.push(step(`Drücke ${label(keys.next)}${goal > 1 ? ` (${i + 1} von ${goal})` : ''}, bis „${items[goal].label}“ erscheint.`, keys.next, 'menu', { ...values, at: items[i].id }));
      }
      return steps;
    },
    /** ENTER auf einem Eintrag (öffnet Untermenü oder Bearbeitung). */
    enter(id, text, values) {
      return [step(text ?? `Bestätige „${node(id).label}“ mit ${label(keys.enter)}.`, keys.enter, 'menu', { ...values, at: id })];
    },
    /** Zahl bearbeiten: einstellen (Weiter), mit ENTER übernehmen. */
    editNumber(id, from, goalParam, goal, values, what) {
      return [
        step(`Stelle mit ${label(keys.inc)} und ${label(keys.dec)} ${what} auf {${goalParam}} ein (gedrückt halten wiederholt). Dann „Weiter“.`, keys.inc, 'edit', { ...values, at: id, value: from }, 'next'),
        step(`Übernimm den Wert mit ${label(keys.enter)}.`, keys.enter, 'edit', { ...values, at: id, value: goal })
      ];
    },
    /** Listeneintrag wählen: Weiter, ENTER. */
    editList(id, from, goalParam, goal, values, what) {
      return [
        step(`Wähle mit ${label(keys.inc)} oder ${label(keys.dec)} ${what} „{${goalParam}}“. Dann „Weiter“.`, keys.inc, 'edit', { ...values, at: id, value: from }, 'next'),
        step(`Übernimm die Auswahl mit ${label(keys.enter)}.`, keys.enter, 'edit', { ...values, at: id, value: goal })
      ];
    },
    /** Zurück zur Hauptanzeige (je Ebene ein Druck). */
    back(pathIds, values) {
      return pathIds.map((id, i) => {
        const at = pathIds[pathIds.length - 1 - i];
        return step(i === 0 ? `Drücke ${label(keys.back)}, um zurückzugehen.` : `Noch einmal ${label(keys.back)}: zurück zur Hauptanzeige.`, keys.back, 'menu', { ...values, at });
      });
    },
    done(text, values) { return step(text, null, 'status', values); },
    parentOf
  };
}

/** Pfad (Knoten-IDs) → Schritte: öffnen, scrollen, ENTER auf jeder Ebene bis zum letzten Knoten ausschließlich. */
export function climb(model, helpers, path, values) {
  const steps = [...helpers.open(values)];
  let parent = model.menu.tree;
  path.forEach((id, depth) => {
    steps.push(...helpers.scrollTo(parent, id, values));
    if (depth < path.length - 1) {
      steps.push(...helpers.enter(id, undefined, values));
      parent = helpers.node(id);
    }
  });
  return steps;
}

/**
 * Standard-Tutorials Adresse + Modus für Menü-Leuchten.
 * @returns {Object[]} [adresse, modus]
 */
export function buildAddressAndModeTutorials(model) {
  const h = createHelpers(model);
  const { address, mode } = model.tutorial;
  const addressKey = model.addressKey ?? 'address';
  const modeKey = model.modeKey ?? 'mode';
  const addressNode = h.node(address.nodeId);
  const addressPath = model.tutorial.addressPath ?? [address.nodeId];

  const addressSteps = [
    ...climb(model, h, addressPath, {}),
    ...h.enter(address.nodeId, `Bestätige „${addressNode.label}“ mit ${h.label(model.tutorial.keys.enter)}. Die Ziffern werden rot.`, {}),
    ...h.editNumber(address.nodeId, model.defaults[addressKey], 'goalAddress', address.goal, {}, 'die Startadresse'),
    ...h.back(addressPath, { [addressKey]: address.goal }),
    h.done('Die Hauptanzeige zeigt jetzt die neue Adresse {goalAddress}. Genau diese Adresse (und denselben Modus) legst du im Lichtpult beim Patchen an.', { [addressKey]: address.goal })
  ];

  const modePath = mode.path;
  const modeNodeId = modePath[modePath.length - 1];
  const modeSteps = [
    ...climb(model, h, modePath, {}),
    ...h.enter(modeNodeId, mode.enterText, {}),
    ...h.editList(modeNodeId, mode.start, 'goalMode', mode.goal, {}, mode.what ?? 'den Modus'),
    ...h.back(modePath, { [modeKey]: mode.goal }),
    h.done(mode.doneText, { [modeKey]: mode.goal })
  ];

  return [
    {
      id: `${model.id}-address`,
      title: 'DMX-Adresse einstellen',
      summary: `Startadresse am ${model.short} im Display setzen.`,
      params: { goalAddress: String(address.goal).padStart(3, '0') },
      steps: addressSteps
    },
    {
      id: `${model.id}-mode`,
      title: mode.title ?? 'DMX-Modus wählen',
      summary: mode.summary,
      params: { goalMode: mode.goal },
      steps: modeSteps
    }
  ];
}
