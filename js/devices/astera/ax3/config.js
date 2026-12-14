/**
 * astera/ax3/config.js – Astera AX3 LightDrop (id: astera-ax3).
 *
 * Die AX3 hat kein Display, nur einen Knopf: DMX-Adresse und Profil werden in der Astera App
 * („DMX Configuration“ → Send → Leuchte antippen) gesetzt, Farbe und Helligkeit ebenfalls per App.
 * Quelle: Astera User Manual AX3 Lightdrop (Kap. 7.6 „Button“, 8.15 „DMX Settings“:
 * Adresse, DMX Failure, DMX-Profile, Kanalbelegung). UNSICHER: Profil-Auswahl der AX3 (hier die
 * Profilnamen der Astera App), Aussehen der App-Maske (nachgezeichnet, nicht die echte App).
 */
import { ASTERA_MANUFACTURER, ASTERA_PROFILES } from '../fixture/config.js';

const PROFILE_LABELS = ASTERA_PROFILES.map((profile) => profile.label);
const SWATCHES = [
  { id: 'red', label: 'Rot', color: '#ff0000' },
  { id: 'green', label: 'Grün', color: '#00ff00' },
  { id: 'blue', label: 'Blau', color: '#0000ff' },
  { id: 'pink', label: 'Pink', color: '#ff3577' },
  { id: 'warm', label: 'Warmweiß 3200 K', color: '#ffb259' },
  { id: 'cool', label: 'Kaltweiß 6500 K', color: '#ffdba7' }
];

export const MODEL = {
  id: 'astera-ax3',
  prefix: 'astera-ax3',
  label: 'AX3',
  short: 'AX3',
  name: 'Astera AX3 LightDrop',
  manufacturer: ASTERA_MANUFACTURER,
  unsureShort: 'Kein Display: Einstellungen über die Astera App (nachgezeichnet).',
  unsure: [
    'Die AX3 hat nur einen Knopf; die App-Maske „DMX Configuration“ ist nachgezeichnet, nicht die echte App.',
    'Die Profil-Auswahl der AX3 entspricht den Profilnamen der Astera App (echte Liste: astera-led.com).'
  ],
  addressWhere: 'in der Astera App unter „DMX Configuration“ und tippst die Leuchte zum Übernehmen an',
  modeWord: 'DMX-Profil',
  modeWhere: 'in der Astera App unter „DMX Configuration“ wählst',
  colourReply: 'Die AX3 hat keine Farbtasten: Farbe und Helligkeit stellst du in der Astera App ein. Ich zeige dir die Schritte.',
  modeKey: 'profile',
  dmxModes: ASTERA_PROFILES,
  defaults: { profile: 'Dim RGB', strobe: 'OFF', address: 1, color: '', level: 100 },

  body: {
    parts: [
      { shape: 'ellipse', x: 36, y: 90, width: 200, height: 200, role: 'body', control: 'body' },
      { shape: 'ellipse', x: 56, y: 110, width: 160, height: 160, role: 'lens', control: 'lens' },
      { shape: 'ellipse', x: 108, y: 310, width: 56, height: 56, role: 'button', control: 'button', aria: 'Knopf der Leuchte' },
      { shape: 'ellipse', x: 126, y: 378, width: 20, height: 20, role: 'led', control: 'led' }
    ]
  },
  panel: { kind: 'form' },
  form: {
    title: 'Astera App · DMX Configuration',
    rows: [
      { id: 'profile', label: 'DMX-Profil', kind: 'cycle', key: 'profile', values: PROFILE_LABELS },
      { id: 'strobe', label: 'Strobe-Kanal', kind: 'cycle', key: 'strobe', values: ['OFF', 'SINGLE'] },
      { id: 'address', label: 'Startadresse', kind: 'stepper', key: 'address', min: 1, max: 512, step: 1 }
    ],
    send: {
      label: 'Senden',
      toast: 'Gesendet: Die Leuchte flackert, jetzt tippen.',
      done: 'Übernommen: Die Leuchte hat die neue Konfiguration.',
      idleHint: 'Sendet die Einstellung; danach die Leuchte antippen.',
      pendingHint: 'Leuchte flackert: kurz auf den Knopf der AX3 tippen.'
    },
    button: { idle: 'Knopf: kurz drücken zeigt den Status, halten schaltet ein/aus.' },
    colours: { key: 'color', label: 'Farbe', swatches: SWATCHES },
    level: { key: 'level', label: 'Helligkeit', min: 0, max: 100, step: 10, unit: '%' },
    pendingLed: '#4aa3ff',
    layout: { padding: 24, top: 56, rowHeight: 40, rowGap: 10, labelWidth: 150, stepWidth: 56, valueWidth: 220, gap: 10, fontSize: 18, sendWidth: 200, sendExtra: 12, sectionGap: 16, swatchSize: 44, toastBottom: 28 }
  },
  ledOn: '#35d07f',
  activeMode: (values) => ASTERA_PROFILES.find((profile) => profile.label === values.profile) ?? null,
  channelCount(values) {
    const profile = ASTERA_PROFILES.find((entry) => entry.label === values.profile) ?? ASTERA_PROFILES[1];
    return profile.channels + (values.strobe === 'OFF' ? 0 : 1);
  },
  glow(state) {
    const swatch = SWATCHES.find((entry) => entry.id === state.color);
    return swatch ? { color: swatch.color, level: state.level / 100 } : { color: '#000000', level: 0 };
  },
  targets: {
    body: 'Gehäuse der AX3',
    button: 'Knopf der Leuchte',
    led: 'Status-LED',
    'form-send': 'Senden',
    'form-profile-prev': 'DMX-Profil zurück ◀', 'form-profile-next': 'DMX-Profil weiter ▶', 'form-profile-value': 'DMX-Profil',
    'form-strobe-prev': 'Strobe zurück ◀', 'form-strobe-next': 'Strobe weiter ▶', 'form-strobe-value': 'Strobe-Kanal',
    'form-address-prev': 'Adresse −', 'form-address-next': 'Adresse +', 'form-address-value': 'Startadresse',
    'level-minus': 'Helligkeit −', 'level-plus': 'Helligkeit +', 'level-value': 'Helligkeit',
    ...Object.fromEntries(SWATCHES.map((sw) => [`colour-${sw.id}`, `Farbe ${sw.label}`]))
  },
  explain: {
    overview: { title: 'AX3 LightDrop', text: 'Kleine Akku-Leuchte ohne Display. Sie hat nur einen Knopf; alles Weitere läuft über die Astera App oder DMX.' },
    body: { title: 'Gehäuse', text: 'Die AX3 ist klein und wird per Bluetooth/CRMX gesteuert. Einstellungen am Gerät selbst gibt es nur über den Knopf.' },
    lens: { title: 'Leuchtfläche', text: 'Zeigt eine Vorschau der Ausgabe: gewählte Farbe und Helligkeit aus der App.' },
    button: { title: 'Knopf', text: 'Kurz drücken: Status zeigen bzw. in der App „Leuchte antippen“ (Konfiguration übernehmen). Halten: ein/aus; mehr halten: Blue Mode (Koppeln) und Reset.', tip: 'Zwei Knöpfe sind parallel verdrahtet, jeder funktioniert.' },
    led: { title: 'Status-LED', text: 'Leuchtet grün, wenn die AX3 bereit ist; blau, wenn sie auf „Antippen“ der App wartet.' },
    panel: { title: 'Astera App (nachgezeichnet)', text: 'Vergrößerte, schematische Maske „DMX Configuration“ der Astera App. UNSICHER: nicht die echte App-Oberfläche.' },
    info: { title: 'DMX-Profile', text: 'Die DMX-Profile (wie in der Astera App) mit Kanalzahl. Zeigt, was die Leuchte aktuell eingestellt hat – erst nach Senden und Antippen.' },
    'info-current': { title: 'Aktuelle Konfiguration der Leuchte', text: 'Zeigt Profil, Kanalzahl und den belegten Adressbereich, den die Leuchte gerade verwendet.' },
    'form-send': { title: 'Senden', text: 'Schickt Profil, Strobe-Kanal und Startadresse an die Leuchten. Sie flackern; danach tippst du die gewünschte Leuchte an.' },
    'form-profile-value': { title: 'DMX-Profil', text: 'Legt die Kanalbelegung fest, z. B. „Dim RGB“ = Dimmer, Rot, Grün, Blau. Es muss zum Profil im Lichtpult passen.' },
    'form-profile-prev': { title: 'Profil zurück', text: 'Wählt das vorige DMX-Profil.' },
    'form-profile-next': { title: 'Profil weiter', text: 'Wählt das nächste DMX-Profil.' },
    'form-strobe-value': { title: 'Strobe-Kanal', text: 'Optional: ein zusätzlicher DMX-Kanal für Strobe (SINGLE). Er erhöht die Kanalzahl um 1.' },
    'form-strobe-prev': { title: 'Strobe zurück', text: 'Schaltet die Strobe-Option um.' },
    'form-strobe-next': { title: 'Strobe weiter', text: 'Schaltet die Strobe-Option um.' },
    'form-address-value': { title: 'Startadresse', text: 'Erster DMX-Kanal der Leuchte (1–512). Der Wert muss im Pult beim Patchen identisch sein.' },
    'form-address-prev': { title: 'Adresse −', text: 'Verringert die Startadresse um 1.' },
    'form-address-next': { title: 'Adresse +', text: 'Erhöht die Startadresse um 1.' },
    'level-value': { title: 'Helligkeit', text: 'Gesamthelligkeit der Leuchte in Prozent (nur App, ohne DMX).' },
    'level-minus': { title: 'Helligkeit −', text: 'Dimmt die Leuchte um 10 %.' },
    'level-plus': { title: 'Helligkeit +', text: 'Macht die Leuchte um 10 % heller.' },
    'colour-red': { title: 'Rot', text: 'Setzt die Leuchte auf Rot.' },
    'colour-green': { title: 'Grün', text: 'Setzt die Leuchte auf Grün.' },
    'colour-blue': { title: 'Blau', text: 'Setzt die Leuchte auf Blau.' },
    'colour-pink': { title: 'Pink', text: 'Setzt die Leuchte auf Pink.' },
    'colour-warm': { title: 'Warmweiß 3200 K', text: 'Warmweißes Licht wie Halogen.' },
    'colour-cool': { title: 'Kaltweiß 6500 K', text: 'Kaltweißes Tageslicht.' }
  }
};
