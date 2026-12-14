/**
 * cameo/opus-sp6-ip/config.js – Cameo OPUS SP6 IP (id: cameo-600).
 *
 * Modellwahl „Cameo 600“ = OPUS SP6 IP (600-W-LED-Profil-Moving-Head, CMY + Farbrad).
 * UNSICHER: Ob Raphael dieses Modell meint (Alternativen: OPUS H6 IP – ebenfalls 600-W-Klasse,
 * OPUS SP5 FC, OPUS S5). Quellen: cameolight.com („OPUS 600 W class“) und GDTF-Profil
 * (DMX-Modi 34CH Basic, 39CH Standard, 56CH Extended).
 * UNSICHER: Das Menü ist vom OPUS SP5 FC (Handbuch: ENTER → Control → DMX Address / DMX Mode /
 * Stand-Alone → Static; Werte mit LEFT/RIGHT) übernommen; für den SP6 IP liegt kein Handbuch vor.
 */
import { MOVING_HEAD_PARTS, MOVING_HEAD_DISPLAY, KEY_SLOTS, CAMEO_MANUFACTURER, keyExplain } from '../moving-head/config.js';
import { cmyToHex } from '../../fixtures/glow.js';

const STATIC = 'Static';
const DMX_LABELS = ['34CH Basic', '39CH Standard', '56CH Extended'];
const FIELD = { digits: 3, min: 0, max: 255 };

export const DMX_MODES = [
  { id: '34ch', label: '34CH Basic', channels: 34, note: 'Pan/Tilt, Dimmer, CMY, Farbrad, Gobos (reduziert)' },
  { id: '39ch', label: '39CH Standard', channels: 39, note: 'zusätzlich Zoom, Fokus, Framing, Prismen' },
  { id: '56ch', label: '56CH Extended', channels: 56, note: 'alle Funktionen mit Feinkanälen' }
];

const cmy = (value) => 1 - value / 255;

export const MODEL = {
  id: 'cameo-600',
  prefix: 'cameo-600',
  label: 'Cameo 600',
  short: 'OPUS SP6 IP',
  name: 'Cameo OPUS SP6 IP',
  manufacturer: CAMEO_MANUFACTURER,
  unsureShort: 'Modellwahl „Cameo 600“ = OPUS SP6 IP; Menü vom SP5 FC übernommen.',
  unsure: [
    'Modellwahl: „Cameo 600“ als OPUS SP6 IP gedeutet (Alternativen: OPUS H6 IP, OPUS SP5 FC, OPUS S5).',
    'Menü und Tasten stammen vom OPUS SP5 FC (kein SP6-Handbuch gefunden); der SP6 IP hat ein Touch-Display, hier nachgezeichnet.',
    'DMX-Modi (34/39/56) stammen aus dem GDTF-Profil, nicht aus dem Hersteller-Handbuch.'
  ],
  addressWhere: 'am Display: ENTER → Control → DMX Address, dann mit ◄ und ► einstellen',
  modeWord: '34CH Basic / 39CH Standard / 56CH Extended',
  modeWhere: 'unter „Control → DMX Mode“ wählst',
  colourReply: 'Am OPUS SP6 IP setzt du Farbe und Helligkeit ohne Pult im Stand-Alone-Modus „Static“: Dimmer und die CMY-Farbmischung. Ich zeige dir die Schritte.',
  modeKey: 'mode',
  dmxModes: DMX_MODES,
  defaults: { address: 1, mode: '39CH Standard', standalone: 'Off', dimmer: 0, cyan: 255, magenta: 255, yellow: 255, displayRev: 'OFF' },

  body: { parts: MOVING_HEAD_PARTS },
  targets: { base: 'Fuß mit Bedienfeld' },
  display: { ...MOVING_HEAD_DISPLAY },
  panel: {
    kind: 'menu',
    display: MOVING_HEAD_DISPLAY,
    keys: [
      { id: 'mode', label: 'MODE', ...KEY_SLOTS.mode, aria: 'MODE', explain: keyExplain('MODE', 'Geht im Menü eine Ebene zurück; zweimal gedrückt landest du wieder in der Hauptanzeige.') },
      { id: 'enter', label: 'ENTER', ...KEY_SLOTS.enter, aria: 'ENTER', explain: keyExplain('ENTER', 'Öffnet aus der Hauptanzeige das Hauptmenü, wählt einen Menüpunkt und bestätigt Werte.') },
      { id: 'up', label: '▲', ...KEY_SLOTS.up, aria: 'Pfeil hoch', targetLabel: 'Pfeiltaste ▲ (UP)', explain: keyExplain('UP ▲', 'Wählt den Menüpunkt darüber; auf der Static-Seite die Zeile darüber.') },
      { id: 'down', label: '▼', ...KEY_SLOTS.down, aria: 'Pfeil runter', targetLabel: 'Pfeiltaste ▼ (DOWN)', explain: keyExplain('DOWN ▼', 'Wählt den Menüpunkt darunter; auf der Static-Seite die Zeile darunter.') },
      { id: 'right', label: '►', ...KEY_SLOTS.incOrRight, aria: 'Pfeil rechts', repeat: true, targetLabel: 'Pfeiltaste ► (RIGHT)', explain: keyExplain('RIGHT ►', 'Erhöht den Wert (Adresse, Dimmer, Farbe) oder blättert zum nächsten Modus. Gedrückt halten wiederholt.') },
      { id: 'left', label: '◄', ...KEY_SLOTS.decOrLeft, aria: 'Pfeil links', repeat: true, targetLabel: 'Pfeiltaste ◄ (LEFT)', explain: keyExplain('LEFT ◄', 'Verringert den Wert oder blättert zum vorigen Modus. Gedrückt halten wiederholt.') }
    ]
  },
  menu: {
    tree: {
      id: 'root', label: 'Main menu', type: 'menu',
      items: [
        { id: 'control', label: 'Control', type: 'menu', items: [
          { id: 'dmx-address', label: 'DMX Address', type: 'number', key: 'address', min: 1, max: 512, digits: 3 },
          { id: 'dmx-mode', label: 'DMX Mode', type: 'list', key: 'mode', values: DMX_LABELS },
          { id: 'stand-alone', label: 'Stand-Alone', type: 'list', key: 'standalone', values: ['Off', STATIC] }
        ] },
        { id: 'settings', label: 'Settings', type: 'menu', items: [
          { id: 'display-rev', label: 'Display Reverse', type: 'list', key: 'displayRev', values: ['OFF', 'ON'] }
        ] },
        { id: 'info', label: 'Info', type: 'info' }
      ]
    },
    keymap: {
      status: { enter: 'open' },
      menu: { mode: 'back', up: 'prev', down: 'next', enter: 'enter' },
      edit: { right: 'inc', left: 'dec', enter: 'confirm', mode: 'cancel' },
      special: { right: 'inc', left: 'dec', enter: 'confirm', up: 'linePrev', down: 'line', mode: 'back' }
    }
  },
  specials: {
    static: {
      pages: [{
        id: 'static', title: 'Static',
        fields: [
          { key: 'dimmer', label: 'Dimmer', ...FIELD },
          { key: 'cyan', label: 'Cyan', ...FIELD },
          { key: 'magenta', label: 'Magenta', ...FIELD },
          { key: 'yellow', label: 'Yellow', ...FIELD }
        ]
      }]
    }
  },
  status(values) {
    if (values.standalone === STATIC) {
      return [{ text: 'Stand-Alone', cls: 'is-title' }, { text: STATIC, cls: 'is-big' }, { text: 'Press ENTER for menu', cls: 'is-hint' }];
    }
    return [
      { text: 'Signal: None', cls: 'is-warn' },
      { text: values.mode, cls: 'is-title' },
      { text: String(values.address).padStart(3, '0'), cls: 'is-big' },
      { text: 'Press ENTER for menu', cls: 'is-hint' }
    ];
  },
  noSignal: (values) => values.standalone !== STATIC,
  onConfirm(node, value) {
    if (node.key === 'standalone' && value === STATIC) return 'special:static';
    return null;
  },
  activeMode: (values) => (values.standalone === STATIC ? null : DMX_MODES.find((mode) => mode.label === values.mode) ?? null),
  channelCount(values) { return (DMX_MODES.find((mode) => mode.label === values.mode) ?? DMX_MODES[1]).channels; },
  info: { noDmx: 'Kein DMX-Modus aktiv (Stand-Alone Static).' },
  glow(snap) {
    const { values } = snap;
    if (values.standalone !== STATIC) return { color: '#000000', level: 0 };
    return { color: cmyToHex(cmy(values.cyan), cmy(values.magenta), cmy(values.yellow)), level: values.dimmer / 255 };
  },
  explain: {
    display: { title: 'Display', text: 'Zeigt Signalstatus, DMX-Modus und Startadresse. „Signal: None“ heißt: kein DMX-Signal.', tip: 'Adresse und Modus müssen zur Fixture im Lichtpult passen.' },
    overview: { title: 'Leuchte', text: 'Gesamtansicht des Moving Heads OPUS SP6 IP. Display und Tasten sitzen im Fuß; rechts ist das Bedienfeld vergrößert.' },
    base: { title: 'Fuß mit Bedienfeld', text: 'Im Fuß sitzen Display und Tasten (MODE, ENTER, Pfeile). Rechts siehst du sie vergrößert.' },
    lens: { title: 'Linse', text: 'Vorschau der Ausgabe: Farbe aus der CMY-Mischung, Helligkeit aus dem Dimmer (nur im Stand-Alone-Modus „Static“).' },
    panel: { title: 'Bedienfeld', text: 'Vergrößerte, schematische Darstellung von Display und Tasten. UNSICHER: nach dem Menü des OPUS SP5 FC nachgezeichnet.' },
    info: { title: 'DMX-Modi', text: 'Die DMX-Modi des OPUS SP6 IP mit Kanalzahl. Der aktive Modus ist hervorgehoben.' },
    'info-current': { title: 'Aktueller Modus', text: 'Zeigt Modus, Kanalzahl und den belegten Adressbereich. Der nächste Kopf in der Kette beginnt dahinter.' }
  },
  tutorial: {
    keys: { open: 'enter', next: 'down', enter: 'enter', inc: 'right', dec: 'left', back: 'mode' },
    address: { nodeId: 'dmx-address', goal: 5 },
    addressPath: ['control', 'dmx-address'],
    mode: {
      path: ['control', 'dmx-mode'], start: '39CH Standard', goal: '34CH Basic', what: 'den DMX-Modus',
      title: 'DMX-Modus wählen',
      summary: 'Im Menü Control → DMX Mode den Kanalmodus wählen (34 / 39 / 56 Kanäle).',
      enterText: 'Bestätige „DMX Mode“ mit ENTER.',
      doneText: 'Die Hauptanzeige zeigt jetzt „34CH Basic“. Der Kopf belegt 34 Kanäle; im Pult die Fixture-Variante mit 34 Kanälen patchen.'
    },
    colour: {
      path: ['control', 'stand-alone'], start: 'Off', goal: STATIC, what: 'den Stand-Alone-Modus', special: 'static',
      enterText: 'Bestätige „Stand-Alone“ mit ENTER.',
      baseValues: { standalone: STATIC, dimmer: 0, cyan: 255, magenta: 255, yellow: 255 },
      params: { goalDimmer: '255' },
      fields: [
        { key: 'dimmer', from: 0, to: 255, text: 'Static-Seite: „Dimmer“ ist markiert. Halte ► gedrückt, bis {goalDimmer} (100 %) erreicht ist. Dann „Weiter“.' },
        { key: 'cyan', from: 255, to: 0, useDec: true, text: 'Jetzt „Cyan“ (255 = offen, 0 = voll eingeschwenkt). Halte ◄ gedrückt, bis 000 erscheint: das Licht wird cyan. Dann „Weiter“.' }
      ],
      finish: 'Verlasse die Static-Seite mit MODE. Die Einstellung bleibt aktiv.',
      doneText: 'Fertig: Dimmer 255 und Cyan eingeschwenkt, ohne Lichtpult. Mit DMX steuert das Pult dieselben Funktionen (Dimmer, Cyan/Magenta/Yellow).'
    }
  }
};
