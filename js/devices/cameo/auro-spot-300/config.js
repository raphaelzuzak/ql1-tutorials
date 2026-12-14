/**
 * cameo/auro-spot-300/config.js – Cameo AURO SPOT 300 (id: cameo-300).
 *
 * Modellwahl „Cameo 300“ = AURO SPOT 300 (CLAS300, LED-Moving-Head, weißes LED, Farbrad).
 * UNSICHER: Ob Raphael genau dieses Modell meint (Alternativen: OPUS SP5 FC, OPUS S5, AURO BEAM 300).
 *
 * Quellen: Cameo-Bedienungsanleitung AURO SPOT 300 (Bedienelemente MODE/ENTER/Pfeiltasten/+/−,
 * Kapitel „Setting the DMX start address“, „Setting the operating mode“, „Static mode“,
 * Betriebsarten DMX 05CH/15CH/24CH, Slave, Auto, Sound, Static) und Open Fixture Library
 * (Kanalbelegung 5/15/24 Kanäle). Menü-Texte stammen aus der englischen Display-Anzeige.
 * UNSICHER: Reihenfolge der Menüpunkte im Detail, Tastenform und Display-Layout (nachgezeichnet).
 */
import { MOVING_HEAD_PARTS, MOVING_HEAD_DISPLAY, KEY_SLOTS, CAMEO_MANUFACTURER, keyExplain } from '../moving-head/config.js';
import { hexToWheel } from './wheel.js';

export const MODE_STATIC = 'Static';
const DMX_LABELS = ['DMX 05CH', 'DMX 15CH', 'DMX 24CH'];

/** DMX-Modi (stabil für Verbindungen: id + Kanalzahl). */
export const DMX_MODES = [
  { id: '5ch', label: 'DMX 05CH', channels: 5, note: 'Dimmer, Strobe, Auto-Programme, Reset' },
  { id: '15ch', label: 'DMX 15CH', channels: 15, note: 'Pan/Tilt, Dimmer, Farbrad, Gobos, Prisma, Fokus' },
  { id: '24ch', label: 'DMX 24CH', channels: 24, note: 'wie 15CH + Feinkanäle, Makros, Kurven' }
];

const FIELD = { digits: 3, min: 0, max: 255 };

export const MODEL = {
  id: 'cameo-300',
  prefix: 'cameo-300',
  label: 'Cameo 300',
  short: 'Auro Spot 300',
  name: 'Cameo AURO SPOT 300',
  manufacturer: CAMEO_MANUFACTURER,
  unsureShort: 'Modellwahl „Cameo 300“ = AURO SPOT 300; Menü nachgezeichnet.',
  unsure: [
    'Modellwahl: „Cameo 300“ als AURO SPOT 300 gedeutet (Alternativen: OPUS SP5 FC, OPUS S5, AURO BEAM 300).',
    'Tastenform und Display-Layout sind nachgezeichnet; Reihenfolge der Untermenüs (Settings) vereinfacht.',
    'Kanalbelegung stammt aus der Open Fixture Library, nicht direkt aus dem Handbuch.'
  ],
  addressWhere: 'am Display: MODE → DMX Address → ENTER, dann mit + und − einstellen',
  modeWord: 'DMX 05CH / 15CH / 24CH',
  modeWhere: 'unter „Mode“ im Display-Menü wählst',
  colourReply: 'Am AURO SPOT 300 setzt du Farbe und Helligkeit ohne Pult im Modus „Static“: Dimmer und Colour (Farbrad) wie DMX-Werte 0–255. Ich zeige dir die Schritte.',
  modeKey: 'mode',
  dmxModes: DMX_MODES,
  defaults: { address: 1, mode: 'DMX 24CH', dimmer: 0, colour: 0, displayRev: 'OFF', backlight: 'ON' },

  body: { parts: MOVING_HEAD_PARTS },
  targets: { base: 'Fuß mit Bedienfeld' },
  display: MOVING_HEAD_DISPLAY,
  panel: {
    kind: 'menu',
    display: MOVING_HEAD_DISPLAY,
    keys: [
      { id: 'mode', label: 'MODE', ...KEY_SLOTS.mode, aria: 'MODE', explain: keyExplain('MODE', 'Öffnet das Menü „System Settings“; im Menü geht jeder Druck eine Ebene zurück bis zur Hauptanzeige.', 'Zweimal drücken führt aus den meisten Seiten zurück zur Hauptanzeige.') },
      { id: 'enter', label: 'ENTER', ...KEY_SLOTS.enter, aria: 'ENTER', explain: keyExplain('ENTER', 'Öffnet den markierten Menüpunkt zum Ändern (Ziffern werden rot) und bestätigt den eingestellten Wert.') },
      { id: 'up', label: '▲', ...KEY_SLOTS.up, aria: 'Pfeil hoch', targetLabel: 'Pfeiltaste ▲', explain: keyExplain('Pfeil ▲', 'Wählt im Menü den Eintrag darüber.') },
      { id: 'down', label: '▼', ...KEY_SLOTS.down, aria: 'Pfeil runter', targetLabel: 'Pfeiltaste ▼', explain: keyExplain('Pfeil ▼', 'Wählt im Menü den Eintrag darunter, z. B. von „DMX Address“ zu „Mode“.') },
      { id: 'plus', label: '+', ...KEY_SLOTS.incOrRight, aria: 'Plus', repeat: true, targetLabel: '+-Taste', explain: keyExplain('+', 'Erhöht den markierten Wert (Adresse, Modus, Dimmer, Colour). Gedrückt halten wiederholt schnell; im Hauptbild dreht + die Anzeige um 180°.') },
      { id: 'minus', label: '−', ...KEY_SLOTS.decOrLeft, aria: 'Minus', repeat: true, targetLabel: '−-Taste', explain: keyExplain('−', 'Verringert den markierten Wert. Gedrückt halten wiederholt schnell.') }
    ]
  },
  menu: {
    tree: {
      id: 'root', label: 'System Settings', type: 'menu',
      items: [
        { id: 'dmx-address', label: 'DMX Address', type: 'number', key: 'address', min: 1, max: 512, digits: 3 },
        { id: 'mode', label: 'Mode', type: 'list', key: 'mode', values: [...DMX_LABELS, 'Slave', 'Auto', 'Sound', MODE_STATIC] },
        { id: 'settings', label: 'Settings', type: 'menu', items: [
          { id: 'display-rev', label: 'Display Rev', type: 'list', key: 'displayRev', values: ['OFF', 'ON'] },
          { id: 'backlight', label: 'Backlight', type: 'list', key: 'backlight', values: ['ON', 'OFF'] }
        ] },
        { id: 'system-info', label: 'System Info', type: 'info' }
      ]
    },
    keymap: {
      status: { mode: 'open' },
      menu: { mode: 'back', up: 'prev', down: 'next', enter: 'enter' },
      edit: { plus: 'inc', minus: 'dec', enter: 'confirm', mode: 'cancel' },
      special: { plus: 'inc', minus: 'dec', enter: 'confirm', up: 'linePrev', down: 'line', mode: 'back' }
    }
  },
  specials: {
    static: {
      pages: [{
        id: 'static', title: 'Static',
        fields: [
          { key: 'dimmer', label: 'Dimmer', ...FIELD },
          { key: 'colour', label: 'Colour', ...FIELD, describe: (value) => hexToWheel(value).name }
        ]
      }]
    }
  },
  status(values) {
    if (DMX_LABELS.includes(values.mode)) {
      return [
        { text: values.mode.replace('CH', 'Ch'), cls: 'is-title' },
        { text: String(values.address).padStart(3, '0'), cls: 'is-big' },
        { text: 'Press Mode To Navigate', cls: 'is-hint' },
        { text: 'No DMX', cls: 'is-warn' }
      ];
    }
    return [{ text: 'Operating Mode', cls: 'is-title' }, { text: values.mode, cls: 'is-big' }, { text: 'Press Mode To Navigate', cls: 'is-hint' }];
  },
  noSignal: (values) => DMX_LABELS.includes(values.mode),
  onConfirm(node, value) {
    if (node.key === 'mode' && value === MODE_STATIC) return 'special:static';
    return null;
  },
  activeMode: (values) => DMX_MODES.find((mode) => mode.label === values.mode) ?? null,
  channelCount(values) { return (DMX_MODES.find((mode) => mode.label === values.mode) ?? DMX_MODES[0]).channels; },
  info: { noDmx: 'Kein DMX-Modus aktiv (Standalone): Static, Auto, Sound oder Slave.' },
  glow(snap) {
    const { values } = snap;
    if (values.mode !== MODE_STATIC) return { color: '#000000', level: 0 };
    return { color: hexToWheel(values.colour).color, level: values.dimmer / 255 };
  },
  explain: {
    display: { title: 'Display', text: 'Zeigt Betriebsart und DMX-Startadresse. Im DMX-Betrieb steht oben der Modus (z. B. DMX 24Ch), groß die Adresse; „No DMX“ heißt: kein Signal.', tip: 'Die Adresse am Gerät muss zur Adresse im Lichtpult passen.' },
    overview: { title: 'Leuchte', text: 'Gesamtansicht des Moving Heads. Das Bedienfeld mit Display und Tasten sitzt im Fuß; rechts ist es vergrößert dargestellt.' },
    base: { title: 'Fuß mit Bedienfeld', text: 'Im Fuß sitzen Display und Tasten (MODE, ENTER, Pfeile, + und −). Rechts siehst du sie vergrößert.' },
    lens: { title: 'Linse', text: 'Zeigt eine Vorschau, was die Leuchte ausgibt: Farbe aus dem Farbrad, Helligkeit aus dem Dimmer (nur im Static-Modus, ohne Pult).' },
    panel: { title: 'Bedienfeld', text: 'Vergrößerte, schematische Darstellung von Display und Tasten des AURO SPOT 300.' },
    info: { title: 'DMX-Modi', text: 'Die drei DMX-Modi des AURO SPOT 300 mit Kanalzahl. Der aktive Modus ist hervorgehoben.' },
    'info-current': { title: 'Aktueller Modus', text: 'Zeigt Modus, Kanalzahl und den belegten Adressbereich. Der nächste Kopf in der Kette beginnt dahinter.' }
  },
  tutorial: {
    keys: { open: 'mode', next: 'down', enter: 'enter', inc: 'plus', dec: 'minus', back: 'mode' },
    address: { nodeId: 'dmx-address', goal: 5 },
    mode: {
      path: ['mode'], start: 'DMX 24CH', goal: 'DMX 15CH', what: 'die Betriebsart',
      title: 'DMX-Modus wählen',
      summary: 'Betriebsart DMX 05CH / 15CH / 24CH im Menü „Mode“ wählen.',
      enterText: 'Bestätige „Mode“ mit ENTER. Die Betriebsart wird rot.',
      doneText: 'Die Hauptanzeige zeigt jetzt „DMX 15Ch“. Der Kopf belegt 15 Kanäle; im Pult musst du die Fixture-Variante mit 15 Kanälen patchen.'
    },
    colour: {
      path: ['mode'], start: 'DMX 24CH', goal: MODE_STATIC, what: 'die Betriebsart', special: 'static',
      enterText: 'Bestätige „Mode“ mit ENTER. Die Betriebsart wird rot.',
      baseValues: { mode: MODE_STATIC, dimmer: 0, colour: 0 },
      params: { goalDimmer: '255', goalColour: '011', goalColourName: 'Red (Rot)' },
      fields: [
        { key: 'dimmer', from: 0, to: 255, text: 'Static-Modus: Die Zeile „Dimmer“ ist markiert. Halte + gedrückt, bis {goalDimmer} (100 %) erreicht ist. Dann „Weiter“.' },
        { key: 'colour', from: 0, to: 11, text: 'Jetzt „Colour“ (Farbrad): Stelle mit + den Wert {goalColour} ein: {goalColourName}. Links in der Gesamtansicht leuchtet die Linse. Dann „Weiter“.' }
      ],
      finish: 'Verlasse die Static-Seite mit MODE. Die Einstellung bleibt aktiv.',
      doneText: 'Fertig: Dimmer 255 und Farbrad auf Rot, ohne Lichtpult. Mit DMX steuert später das Pult dieselben Kanäle (Dimmer und Colour).'
    }
  }
};
