/**
 * astera/ax3/tutorials.js – Tutorials der AX3 (Einstellungen über die Astera App):
 * Adresse, DMX-Profil, Farbe/Intensität.
 */
const sp = (values = {}, extra = {}) => ({ ...values, ...extra });

function configTutorial(model, { id, title, summary, params, intro, adjust, doneText, field, goalValues }) {
  const p = model.prefix;
  const sent = { ...goalValues, pending: true };
  const done = { ...goalValues, done: true };
  return {
    id: `${model.id}-${id}`,
    title,
    summary,
    params,
    steps: [
      { text: intro, target: `${p}-panel`, advance: 'next', screen: 'form', screenParams: sp() },
      { text: adjust, target: `${p}-form-${field}-next`, advance: 'next', screen: 'form', screenParams: sp() },
      { text: 'Tippe auf „Senden“: Die Einstellung geht an die Leuchten, sie flackern.', target: `${p}-form-send`, advance: 'click', screen: 'form', screenParams: sp(goalValues) },
      { text: 'Tippe die Leuchte an: Drücke kurz den Knopf der AX3 (links unten). Damit übernimmt sie die Konfiguration.', target: `${p}-button`, advance: 'click', screen: 'form', screenParams: sp(sent) },
      { text: doneText, target: `${p}-info-current`, advance: 'next', screen: 'form', screenParams: sp(done) }
    ]
  };
}

export function buildAx3Tutorials(model) {
  const p = model.prefix;
  const address = configTutorial(model, {
    id: 'address', title: 'DMX-Adresse einstellen', summary: 'Startadresse der AX3 in der Astera App setzen und übernehmen.',
    params: { goalAddress: '005' }, field: 'address', goalValues: { address: 5 },
    intro: 'Die AX3 hat kein Display. Die DMX-Adresse setzt du in der Astera App unter „DMX Configuration“ (hier nachgezeichnet). Dann „Weiter“.',
    adjust: 'Stelle die Startadresse mit + auf {goalAddress} ein (gedrückt halten wiederholt). Dann „Weiter“.',
    doneText: 'Die AX3 belegt jetzt ab Adresse {goalAddress}. Im Lichtpult patchst du dieselbe Adresse und dasselbe Profil.'
  });
  const mode = configTutorial(model, {
    id: 'mode', title: 'DMX-Modus (Profil) wählen', summary: 'DMX-Profil der AX3 in der Astera App wählen und übernehmen.',
    params: { goalProfile: 'Dim RGBW' }, field: 'profile', goalValues: { profile: 'Dim RGBW' },
    intro: 'Das DMX-Profil legt die Kanalbelegung fest. Du wählst es in der Astera App unter „DMX Configuration“. Dann „Weiter“.',
    adjust: 'Wähle mit ▶ das Profil „{goalProfile}“ (Dimmer, Rot, Grün, Blau, Weiß). Dann „Weiter“.',
    doneText: 'Die AX3 nutzt jetzt das Profil „Dim RGBW“ mit 5 Kanälen. Im Pult dasselbe Profil patchen.'
  });
  const colour = {
    id: `${model.id}-colour`,
    title: 'Farbe & Intensität einstellen',
    summary: 'Farbe und Helligkeit der AX3 in der Astera App setzen.',
    params: { goalLevel: '50' },
    steps: [
      { text: 'Wähle eine Farbe: Tippe auf das blaue Feld.', target: `${p}-colour-blue`, advance: 'click', screen: 'form', screenParams: sp() },
      { text: 'Stelle die Helligkeit mit − auf {goalLevel} % (fünfmal tippen). Dann „Weiter“.', target: `${p}-level-minus`, advance: 'next', screen: 'form', screenParams: sp({ color: 'blue', level: 100 }) },
      { text: 'Die Linse links zeigt Blau mit halber Helligkeit. Im Pult-Betrieb kommen Farbe und Dimmer per DMX (Profil „Dim RGB“).', target: `${p}-lens`, advance: 'next', screen: 'form', screenParams: sp({ color: 'blue', level: 50 }) }
    ]
  };
  return [address, mode, colour];
}
