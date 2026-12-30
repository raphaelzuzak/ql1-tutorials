/**
 * yamaha/dm7/explanations.js – Erklärfenster für alle Bedienelemente der Yamaha DM7.
 */
export const EXPLANATIONS = {
  'dm7-clock-status': {
    title: 'Word Clock Status (DM7)',
    text: 'Zeigt die aktuelle Taktquelle und Sample-Rate der DM7 (nativ bis 96 kHz). Alle Dante-Geräte im Netzwerk müssen auf derselben Sample-Rate laufen.'
  },
  'dm7-dante-status': {
    title: 'Dante-Status (144×144)',
    text: 'Die Yamaha DM7 besitzt ein integriertes Dante-Interface (144×144 Kanäle bei 96 kHz) mit Primary- und Secondary-Ports für redundante Netzwerke.'
  },
  'dm7-utility-screen': {
    title: '7″ Utility Screen',
    text: 'Der kleine Zusatz-Touchscreen rechts zeigt dauerhaft wichtige Systemdaten wie aktive Szene, ausgewählten Kanal, Clock-Status und Schnellzugriffe.'
  },
  'dm7-scene-badge': {
    title: 'Aktive Szene',
    text: 'Zeigt Nummer und Titel der geladenen Szene. Ein Tipp öffnet direkt die SCENE LIST zum Speichern (STORE) oder Abrufen (RECALL).'
  },
  'dm7-tab-ch': { title: 'CH VIEW', text: 'Zeigt die Übersicht des aktuell ausgewählten Kanals (HA, HPF, EQ, Patch, Scene).' },
  'dm7-tab-gain': { title: 'HA / HPF', text: 'Öffnet die Vorverstärker-Einstellungen (Head Amp Gain, +48V Phantomspeisung) und den Hochpassfilter (HPF).' },
  'dm7-tab-eq': { title: '4-Band Parametric EQ', text: 'Öffnet den 4-bandigen parametrischen Equalizer des ausgewählten Kanals mit grafischer Frequenzkurve.' },
  'dm7-tab-dante': { title: 'DANTE PATCH', text: 'Öffnet die Dante-Eingangszuordnung, um Stagebox-Kanäle (z. B. Rio3224-D2) auf DM7-Kanäle zu patchen.' },
  'dm7-tab-scene': { title: 'SCENE LIST', text: 'Öffnet die Szenenliste der DM7 zum Speichern, Benennen und Abrufen kompletter Pulteinstellungen.' },
  'dm7-enc-gain': { title: 'HA GAIN Encoder', text: 'Physischer Drehregler für die Eingangsverstärkung (Head Amp Gain) des ausgewählten Kanals.' },
  'dm7-enc-hpf': { title: 'HPF Encoder', text: 'Regelt die Einsatzfrequenz des Hochpassfilters (Trittschallfilter) für den ausgewählten Kanal.' },
  'dm7-enc-eq': { title: 'EQ Encoder', text: 'Schnellzugriff auf den Equalizer des ausgewählten Kanals.' },
  'dm7-enc-tnt': { title: 'TOUCH & TURN Regler', text: 'Dreht immer genau den Parameter, der zuletzt auf einem der beiden 12,1″-Touchscreens angetippt wurde.' },
  'dm7-btn-store': { title: 'SCENE STORE', text: 'Speichert den aktuellen Mischpultzustand auf den gewählten Szenen-Speicherplatz.' },
  'dm7-btn-recall': { title: 'SCENE RECALL', text: 'Ruft die gewählte Szene ab und fährt die Motorfader sowie alle Parameter in die gespeicherte Position.' },
  'dm7-btn-scenelist': { title: 'SCENE LIST Taste', text: 'Öffnet die vollständige Szenen-Übersicht auf dem Haupt-Touchscreen.' },
  'dm7-btn-sof': { title: 'SENDS ON FADER (SOF)', text: 'Legt die Send-Pegel zu einem Mix- oder Matrix-Bus direkt auf die Motorfader – ideal für Monitormischungen.' },
  'dm7-bank-*': { title: 'Fader Bank ($1)', text: 'Schaltet die 12 Kanal-Fader auf den gewählten Layer (Eingänge, Mix-Busse, DCA-Gruppen oder Custom Fader Bank).' },
  'dm7-udk-*': { title: 'User Defined Key $1', text: 'Frei belegbare Schnellzugriffs-Taste der DM7 (z. B. Tap Tempo, Talkback, FX-Mute oder Szenenwechsel).' },
  'dm7-sel-*': { title: 'SEL Kanal $1', text: 'Wählt Kanal $1 als Selected Channel aus. Alle Parameter im Touchscreen und an den Encodern beziehen sich auf diesen Kanal.' },
  'dm7-on-*': { title: 'ON Kanal $1', text: 'Schaltet Kanal $1 aktiv (leuchtet grün) oder stumm (aus).' },
  'dm7-cue-*': { title: 'CUE Kanal $1', text: 'Schaltet Kanal $1 auf den Kopfhörer-/Monitor-Abhörbus (PFL/AFL).' },
  'dm7-fader-*': { title: 'Motorfader Kanal $1', text: '100-mm-Motorfader zur Pegelregelung von Kanal $1. Tippen auf die Skala setzt den Fader.' },
  'dm7-scribble-*': { title: 'Kanal-Display (CH $1)', text: 'Zeigt Kanalnummer, Name und Farbcodierung. Antippen wählt den Kanal ebenfalls aus.' },
  'dm7-card-gain': { title: 'HA / Gain & +48V', text: 'Öffnet die Vorverstärker- und HPF-Einstellungen für den ausgewählten Kanal.' },
  'dm7-card-eq': { title: '4-Band EQ Übersicht', text: 'Zeigt die aktuellen Band-Werte und öffnet den grafischen 4-Band-Equalizer.' },
  'dm7-card-dante': { title: 'Dante / Input Patch', text: 'Zeigt die aktuelle Dante-Quelle des Kanals und öffnet die Dante-Input-Patch-Matrix.' },
  'dm7-card-scene': { title: 'Scene Memory Übersicht', text: 'Zeigt die aktive Szene und öffnet die SCENE LIST zum Speichern und Abrufen.' },
  'dm7-scr-*': { title: 'Touchscreen-Steuerelement (DM7)', text: 'Direkte Touch-Bedienung im aktiven DM7-Fenster (Werte ändern, aktivieren oder speichern).' },
  'dm7-patch-*': { title: 'Dante-Patch-Kreuzung', text: 'Weist dem ausgewählten DM7-Eingangskanal den entsprechenden Dante-Kanal der Stagebox zu.' },
  'dm7-ov-ch-*': { title: 'Overview CH $1', text: 'Kompaktansicht von Kanal $1 auf dem zweiten 12,1″-Touchscreen mit Gain und Pegelanzeige.' }
};
