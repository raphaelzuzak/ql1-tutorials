/**
 * astera/fixture/config.js – Gemeinsames der Astera-Leuchten mit Display
 * (AX5, AX9, AX10, Titan Tube): Menübaum, Tasten, Statusanzeige, DMX-Profile,
 * Farbtabelle und Vorschau-Farbe. Das Modell (js/devices/astera/<modell>/config.js)
 * liefert Name, Gehäuse-Zeichnung und Besonderheiten über asteraMenuModel(spec).
 *
 * Quellen: Astera Technical Reference Manuals AX5, AX10, FP1 Titan Tube (Kap. „Control panel“,
 * „Status screen“, „Main menu options“, „DMX Settings“, „Select a static color“,
 * „Adjust color via the Color Palette button“). Die DMX-Profile benennen wir wie die Astera App
 * (js/devices/astera/app/config.js, DMX.tables); die echten Profil-Tabellen stehen auf
 * astera-led.com (UNSICHER: Auswahl je Modell).
 */
import { hsvToHex, cctToHex } from '../../fixtures/glow.js';

export const ASTERA_MANUFACTURER = 'Astera LED Technology';

/** Vordefinierte Farben (Handbuch 7.13.1, Tabelle „Predefined Colors“, RGB 0–255). */
export const STATIC_COLORS = {
  RED: '#ff0000', ORANGE: '#ff6b00', YELLOW: '#ffa012', GREEN: '#00ff00', CYAN: '#00ffe0', BLUE: '#0000ff',
  VIOLET: '#7f54ff', PINK: '#ff3577', BLACK: '#000000', '2700K': '#ffa646', '3200K': '#ffb259',
  '4000K': '#ffc173', '5500K': '#ffd396', '6500K': '#ffdba7'
};
export const STATIC_COLOR_NAMES = Object.keys(STATIC_COLORS);

/** DMX-Profile (Namen wie in der Astera App); channels = Kanäle ohne Strobe. */
export const ASTERA_PROFILES = [
  { id: 'rgb', label: 'RGB', channels: 3, note: 'Rot, Grün, Blau' },
  { id: 'dim-rgb', label: 'Dim RGB', channels: 4, note: 'Dimmer, Rot, Grün, Blau' },
  { id: 'dim-cct-gm', label: 'Dim CCT GM', channels: 3, note: 'Dimmer, Farbtemperatur, Grün/Magenta' },
  { id: 'rgbw', label: 'RGBW', channels: 4, note: 'Rot, Grün, Blau, Weiß' },
  { id: 'dim-rgbw', label: 'Dim RGBW', channels: 5, note: 'Dimmer, Rot, Grün, Blau, Weiß' }
];
const PROFILE_LABELS = ASTERA_PROFILES.map((profile) => profile.label);

/** Display (zwei Zeilen wie ein LCD; Sonderseiten zeigen bis zu vier Zeilen). */
export const ASTERA_DISPLAY = { x: 24, y: 56, width: 604, height: 190, fontSize: 30, lineHeight: 44, style: 'lcd', rows: 4 };

const ROW = { y: 266, height: 64, fontSize: 20 };
const ROW2 = { y: 342, height: 56, fontSize: 18 };
const k = (id, label, x, width, extra = {}) => ({ id, label, x, y: ROW.y, width, height: ROW.height, fontSize: ROW.fontSize, ...extra });

export const LEGEND = { text: 'Statusanzeige → MENU oder + öffnet das Hauptmenü. + / − blättern, ENTER öffnet und bestätigt, MENU geht zurück.', x: 24, y: ROW2.y, width: 604, height: ROW2.height, fontSize: 14 };

/** Tasten: POWER, MENU, −, +, ENTER (AX5/AX9/AX10) – Titan Tube bekommt PALETTE und BRIGHTNESS dazu. */
export function asteraKeys({ palette = false } = {}) {
  const keys = [
    k('power', 'POWER', 24, 96, { aria: 'POWER', explain: { title: 'POWER', text: 'Schaltet das Display ein oder aus (am Gerät: kurz drücken = aus, 3 Sekunden halten = an).', tip: 'Lange halten bei eingeschalteter Leuchte startet den „Blue Mode“ zum Koppeln mit der Astera App.' } }),
    k('menu', 'MENU', 132, 104, { aria: 'MENU', explain: { title: 'MENU', text: 'Öffnet aus der Statusanzeige das Hauptmenü. Im Menü geht jeder Druck eine Ebene zurück, bis die Statusanzeige erscheint.' } }),
    k('minus', '−', 248, 88, { repeat: true, aria: 'Minus', targetLabel: '−-Taste', explain: { title: '−', text: 'Blättert im Menü zum vorigen Eintrag und verringert den Wert beim Bearbeiten. Gedrückt halten wiederholt.' } }),
    k('plus', '+', 348, 88, { repeat: true, aria: 'Plus', targetLabel: '+-Taste', explain: { title: '+', text: 'Öffnet aus der Statusanzeige das Menü, blättert zum nächsten Eintrag und erhöht den Wert beim Bearbeiten. Gedrückt halten wiederholt.' } }),
    k('enter', 'ENTER', 448, 180, { aria: 'ENTER', explain: { title: 'ENTER', text: 'Öffnet den angezeigten Menüpunkt zum Bearbeiten und übernimmt den eingestellten Wert.' } })
  ];
  if (palette) {
    keys.push(
      { id: 'palette', label: 'PALETTE', x: 24, y: ROW2.y, width: 300, height: ROW2.height, fontSize: ROW2.fontSize, aria: 'Color Palette', targetLabel: 'Taste Color Palette', explain: { title: 'Color Palette', text: 'Öffnet den HSI-Bildschirm (CCT, Green, Hue, Sat). Nochmal drücken zeigt die Static-Color-Liste.', tip: 'Die Farbe leuchtet sofort; der Eingang wechselt auf Standalone.' } },
      { id: 'brightness', label: 'BRIGHTNESS', x: 336, y: ROW2.y, width: 292, height: ROW2.height, fontSize: ROW2.fontSize, aria: 'Brightness', targetLabel: 'Taste Brightness', explain: { title: 'Brightness', text: 'Stellt die Helligkeit (oder die Laufzeit) der Tube mit + und − ein.' } }
    );
  }
  return keys;
}

/** Hauptmenü nach Handbuch Kap. „Main menu options“; `pixels` ergänzt DMX Settings um PIXELS (Titan Tube). */
export function asteraTree({ pixels = false } = {}) {
  const dmxItems = [
    { id: 'dmx-profile', label: 'DMX PROFILE', type: 'list', key: 'profile', values: PROFILE_LABELS },
    ...(pixels ? [{ id: 'dmx-pixels', label: 'PIXELS', type: 'list', key: 'pixels', values: ['1', '4', '8', '16'] }] : []),
    { id: 'dmx-strobe', label: 'STROBE', type: 'list', key: 'strobe', values: ['OFF', 'SINGLE'] },
    { id: 'dimmer-curve', label: 'DIMMER CURVE', type: 'list', key: 'curve', values: ['STANDARD', 'HALOGEN', 'THEATER', 'TV', 'FAST'] },
    { id: 'dmx-fail', label: 'DMX FAIL', type: 'list', key: 'fail', values: ['HOLD', 'STANDALONE', 'BLACK', 'EMERGENCY LIGHT'] }
  ];
  return {
    id: 'root', label: 'Main menu', type: 'menu',
    items: [
      { id: 'input-select', label: 'INPUT SELECT', type: 'list', key: 'input', values: ['AUTO', 'CRMX', 'WIRED DMX', 'STANDALONE'] },
      { id: 'static-color', label: 'STATIC COLOR', type: 'list', key: 'color', values: STATIC_COLOR_NAMES },
      { id: 'dmx-address', label: 'DMX ADDRESS', type: 'number', key: 'address', min: 1, max: 512, digits: 3 },
      { id: 'dmx-settings', label: 'DMX SETTINGS', type: 'menu', items: dmxItems },
      { id: 'unpair-crmx', label: 'UNPAIR CRMX', type: 'action', action: 'unpair' },
      { id: 'runtime', label: 'RUNTIME', type: 'number', key: 'runtime', min: 1, max: 20, unit: 'h' },
      { id: 'info', label: 'INFO', type: 'info' },
      { id: 'reset-settings', label: 'RESET SETTINGS', type: 'action', action: 'reset' }
    ]
  };
}

const KEYMAP = {
  wrap: true,
  powerKey: 'power',
  status: { menu: 'open', plus: 'open' },
  menu: { menu: 'back', plus: 'next', minus: 'prev', enter: 'enter' },
  edit: { plus: 'inc', minus: 'dec', enter: 'confirm', menu: 'cancel' },
  special: { plus: 'inc', minus: 'dec', enter: 'confirm', menu: 'back' }
};

const INPUT_LINE = { AUTO: 'INPUT: DETECTING', CRMX: 'CRMX: NO LINK', 'WIRED DMX': 'XLR DMX: NO SIGNAL', STANDALONE: 'STANDALONE' };

/** Zusätzliche Tasten und Sonderseiten der Titan Tube (Color Palette, Brightness). */
const TITAN_SPECIALS = {
  palette: {
    pages: [
      { id: 'hsi', fields: [
        { key: 'cct', label: 'CCT', min: 1750, max: 20000, step: 50, unit: 'K' },
        { key: 'green', label: 'Green', min: -100, max: 100, step: 5, unit: '%' },
        { key: 'hue', label: 'Hue', min: 0, max: 360, step: 5, wrap: true },
        { key: 'sat', label: 'Sat', min: 0, max: 100, step: 5, unit: '%' }
      ] },
      { id: 'static', fields: [{ key: 'color', label: 'Static Color', type: 'list', values: STATIC_COLOR_NAMES }] }
    ]
  },
  brightness: { pages: [{ id: 'brightness', fields: [{ key: 'brightness', label: 'Brightness', min: 0, max: 100, step: 5, unit: '%' }] }] }
};

/**
 * Baut die Modell-Konfiguration einer Astera-Leuchte mit Display.
 * @param {Object} spec  { id, label, short, name, parts, overviewNote, unsure, unsureShort,
 *                         strobeSegments?, titan?: boolean, explain?: Object, defaults?: Object }
 */
export function asteraMenuModel(spec) {
  const titan = Boolean(spec.titan);
  const tree = asteraTree({ pixels: titan });
  const keymap = JSON.parse(JSON.stringify(KEYMAP));
  if (titan) {
    ['status', 'menu', 'edit', 'special'].forEach((view) => { keymap[view].palette = 'special:palette'; keymap[view].brightness = 'special:brightness'; });
  }
  const pixelsOf = (values) => (titan ? Number(values.pixels) : 1);
  const profileOf = (values) => ASTERA_PROFILES.find((profile) => profile.label === values.profile) ?? ASTERA_PROFILES[1];
  const colourOf = (snap) => (snap.view === 'edit' && snap.at === 'static-color' ? snap.value : snap.values.color);

  return {
    id: spec.id,
    prefix: spec.id,
    label: spec.label,
    short: spec.short,
    name: spec.name,
    manufacturer: ASTERA_MANUFACTURER,
    unsureShort: spec.unsureShort,
    unsure: spec.unsure,
    addressWhere: 'am Display: MENU, dann + bis „DMX ADDRESS“, ENTER und mit + / − einstellen',
    modeWord: 'DMX-Profil',
    modeWhere: 'unter MENU → DMX SETTINGS → DMX PROFILE wählst',
    colourReply: titan
      ? 'Die Farbe stellst du an der Tube mit der Taste PALETTE ein (HSI: Hue und Sat), die Helligkeit mit BRIGHTNESS. Ich zeige dir die Schritte.'
      : 'Die Farbe stellst du am Gerät unter MENU → STATIC COLOR ein; die Helligkeit kommt über DMX (Dimmer-Kanal) oder die Astera App. Ich zeige dir die Schritte.',
    modeKey: 'profile',
    dmxModes: ASTERA_PROFILES,
    defaults: { address: 1, input: 'AUTO', color: 'RED', source: 'none', profile: 'Dim RGB', strobe: 'OFF', curve: 'STANDARD', fail: 'HOLD', runtime: 10, pixels: '16', cct: 3200, green: 0, hue: 0, sat: 100, brightness: 100, ...spec.defaults },
    body: { parts: spec.parts },
    targets: { body: 'Gehäuse der Leuchte' },
    display: ASTERA_DISPLAY,
    panel: { kind: 'menu', display: ASTERA_DISPLAY, keys: asteraKeys({ palette: titan }), legend: titan ? undefined : LEGEND },
    menu: { tree, keymap },
    specials: titan ? TITAN_SPECIALS : {},
    status(values) {
      const address = String(values.address).padStart(3, '0');
      return [{ text: INPUT_LINE[values.input] }, { text: `SET:${address} DMX:${address}` }];
    },
    onConfirm(node, value, values) {
      if (node.key === 'color') { values.source = 'static'; values.input = 'STANDALONE'; }
      return null;
    },
    onSpecialChange(name, page, field, values) {
      if (name === 'palette') values.source = page.id === 'hsi' ? 'hsi' : 'static';
      values.input = 'STANDALONE';
    },
    actions: {
      reset: (values, machine) => { machine.reset(); return 'Einstellungen zurückgesetzt'; },
      unpair: () => 'CRMX-Kopplung gelöst (Demo)'
    },
    activeMode: (values) => profileOf(values),
    channelCount(values) {
      const strobe = values.strobe === 'OFF' ? 0 : 1;
      return profileOf(values).channels * pixelsOf(values) + strobe;
    },
    info: { noDmx: 'Kein DMX-Profil aktiv.' },
    glow(snap) {
      const { values } = snap;
      if (titan && values.source === 'hsi') {
        const color = values.sat > 0 ? hsvToHex(values.hue, values.sat / 100) : cctToHex(values.cct);
        return { color, level: values.brightness / 100 };
      }
      if (values.source !== 'static' && !(snap.view === 'edit' && snap.at === 'static-color')) return { color: '#000000', level: 0 };
      const name = colourOf(snap);
      const level = name === 'BLACK' ? 0 : titan ? values.brightness / 100 : 1;
      return { color: STATIC_COLORS[name] ?? '#ffffff', level };
    },
    explain: {
      display: { title: 'Display', text: 'Textdisplay der Leuchte: oben der aktive Eingang, darunter die DMX-Adresse („SET“ und „DMX“). Im Menü steht oben die Ebene, darunter der Eintrag.', tip: 'Nach drei Minuten ohne Tastendruck springt die Anzeige zurück zur Statusanzeige.' },
      overview: { title: 'Leuchte', text: spec.overviewNote },
      lens: { title: 'Leuchtfläche', text: 'Zeigt eine Vorschau der Ausgabe: Farbe aus STATIC COLOR (bzw. HSI bei der Titan Tube), Helligkeit je nach Modell. Ohne Signal bleibt sie dunkel.' },
      panel: { title: 'Bedienfeld', text: 'Vergrößerte, schematische Darstellung von Display und Tasten. UNSICHER: Tastenform nachgezeichnet.' },
      info: { title: 'DMX-Profile', text: 'Die DMX-Profile (wie in der Astera App) mit Kanalzahl. Das aktive Profil ist hervorgehoben; ein Strobe-Kanal kommt dazu, wenn er aktiviert ist.' },
      'info-current': { title: 'Aktuelles Profil', text: 'Zeigt Profil, Kanalzahl und den belegten Adressbereich. Die nächste Leuchte beginnt dahinter.' },
      ...spec.explain
    },
    tutorial: {
      keys: { open: 'menu', next: 'plus', enter: 'enter', inc: 'plus', dec: 'minus', back: 'menu' },
      address: { nodeId: 'dmx-address', goal: 5 },
      mode: {
        path: ['dmx-settings', 'dmx-profile'], start: 'Dim RGB', goal: 'Dim RGBW', what: 'das Profil',
        title: 'DMX-Modus (Profil) wählen',
        summary: 'Im Menü DMX SETTINGS das DMX-Profil wählen (Kanalbelegung).',
        enterText: 'Öffne „DMX PROFILE“ mit ENTER.',
        doneText: 'Das Profil „Dim RGBW“ belegt 5 Kanäle (Dimmer, Rot, Grün, Blau, Weiß). Im Pult dasselbe Profil patchen und die Startadresse gleich setzen; die Astera App kann beides auch aus der Ferne setzen.'
      },
      colour: { kind: titan ? 'palette' : 'static', goalColour: 'BLUE', goalHue: '240', goalBrightness: '40' }
    }
  };
}
