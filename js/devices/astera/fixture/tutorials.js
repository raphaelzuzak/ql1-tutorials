/**
 * astera/fixture/tutorials.js – Tutorials der Astera-Leuchten mit Display:
 * Adresse und Profil (gemeinsame Bausteine) sowie Farbe/Intensität
 *  - AX5 / AX9 / AX10: MENU → STATIC COLOR; Helligkeit über DMX-Dimmer bzw. App
 *  - Titan Tube: Taste PALETTE (HSI) und Taste BRIGHTNESS
 */
import { buildAddressAndModeTutorials, createHelpers, climb } from '../../fixtures/tutorialKit.js';

function staticColourTutorial(model) {
  const h = createHelpers(model);
  const c = model.tutorial.colour;
  const applied = { color: c.goalColour, source: 'static', input: 'STANDALONE' };
  const steps = [
    ...climb(model, h, ['static-color'], {}),
    ...h.enter('static-color', 'Öffne „STATIC COLOR“ mit ENTER. Ab jetzt zeigt die Leuchte eine feste Farbe (Eingang STANDALONE).', {}),
    ...h.editList('static-color', 'RED', 'goalColour', c.goalColour, {}, 'die Farbe'),
    h.step('Mit MENU gehst du zurück zur Statusanzeige. Die Farbe bleibt (links leuchtet die Linse).', 'menu', 'menu', { ...applied, at: 'static-color' }),
    { text: 'Intensität: Am Gerät gibt es keinen Dimmer-Regler. Per DMX steuert der Dimmer-Kanal (Profil „Dim RGB“, Kanal 1) die Helligkeit, in der Astera App der Reiter Brightness. UNSICHER: Das Gerät bietet nur RUNTIME als indirekte Leistungsgrenze.', target: `${model.prefix}-info`, advance: 'next', screen: 'status', screenParams: applied },
    h.done('Fertig: Farbe {goalColour} fest eingestellt. Für Pult-Betrieb stellst du Eingang und Profil passend ein (siehe die Tutorials Adresse und DMX-Modus).', applied)
  ];
  return {
    id: `${model.id}-colour`,
    title: 'Farbe & Intensität einstellen',
    summary: 'Feste Farbe über STATIC COLOR wählen und sehen, wie die Helligkeit gesteuert wird.',
    params: { goalColour: c.goalColour },
    steps
  };
}

function paletteColourTutorial(model) {
  const h = createHelpers(model);
  const c = model.tutorial.colour;
  const k = model.tutorial.keys;
  const sp = (special, page, line, values = {}) => ({ ...values, special, page, line });
  const hsi = { source: 'hsi', input: 'STANDALONE' };
  const steps = [
    h.step('Drücke PALETTE: Das Display zeigt den HSI-Bildschirm (CCT, Green, Hue, Sat). Die Tube leuchtet sofort.', 'palette', 'status', {}),
    h.step('Mit ENTER springst du Zeile für Zeile: erst von CCT zu „Green“ …', k.enter, 'special', sp('palette', 0, 0, hsi)),
    h.step('… dann zu „Hue“ (Farbton, 0–360°).', k.enter, 'special', sp('palette', 0, 1, hsi)),
    h.step('Halte + gedrückt, bis Hue {goalHue} erreicht ist (Blau). Dann „Weiter“.', k.inc, 'special', sp('palette', 0, 2, { ...hsi, hue: 0 }), 'next'),
    h.step('Jetzt die Helligkeit: Drücke BRIGHTNESS.', 'brightness', 'special', sp('palette', 0, 2, { ...hsi, hue: Number(c.goalHue) })),
    h.step('Halte − gedrückt, bis {goalBrightness} % erreicht sind. Dann „Weiter“.', k.dec, 'special', sp('brightness', 0, 0, { ...hsi, hue: Number(c.goalHue), brightness: 100 }), 'next'),
    h.done('Fertig: Blau (Hue {goalHue}) mit {goalBrightness} % Helligkeit. Im Pult-Betrieb kommen Farbe und Dimmer per DMX.', { ...hsi, hue: Number(c.goalHue), brightness: Number(c.goalBrightness) })
  ];
  return {
    id: `${model.id}-colour`,
    title: 'Farbe & Intensität einstellen',
    summary: 'Mit PALETTE (HSI) Farbe und mit BRIGHTNESS Helligkeit der Tube setzen.',
    params: { goalHue: c.goalHue, goalBrightness: c.goalBrightness },
    steps
  };
}

export function buildAsteraTutorials(model) {
  const colour = model.tutorial.colour.kind === 'palette' ? paletteColourTutorial(model) : staticColourTutorial(model);
  return [...buildAddressAndModeTutorials(model), colour];
}
