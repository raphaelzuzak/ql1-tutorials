/**
 * yamaha/dm3/explanations.js – Erklärfenster für alle Bedienelemente der Yamaha DM3.
 */
export const EXPLANATIONS = {
  'dm3-clock-status': {
    title: 'Word Clock Status (DM3)',
    text: 'Zeigt die aktive Taktquelle und Sample-Rate der DM3 (48 kHz oder 96 kHz).'
  },
  'dm3-dante-status': {
    title: 'Dante-Status (nur DM3 Dante)',
    text: 'Die DM3 gibt es in zwei Varianten: Nur die DM3 (Dante-Version) besitzt ein 16×16-Dante-Interface. Die DM3 Standard hat keinen Dante-Anschluss.'
  },
  'dm3-tnt-readout': {
    title: 'TOUCH AND TURN Wertanzeige',
    text: 'Zeigt oben rechts im 9″-Touchscreen immer den aktuell ausgewählten Parameter an, den du gerade mit dem [TOUCH AND TURN]-Regler veränderst.'
  },
  'dm3-scene-badge': {
    title: 'Aktive Szene (DM3)',
    text: 'Zeigt die aktuell geladene Szene. Ein Tipp öffnet direkt die SCENE LIST zum Speichern (STORE) oder Abrufen (RECALL).'
  },
  'dm3-tab-home': { title: 'HOME', text: 'Zeigt die Übersichtsseite des ausgewählten Kanals mit Schnellzugriff auf Input, EQ/HPF, Scene und Setup/Patch.' },
  'dm3-tab-input': { title: 'INPUT / HA GAIN', text: 'Öffnet den Vorverstärker-Bereich (HA Gain, +48V Phantomspeisung und Eingangsquelle).' },
  'dm3-tab-eq': { title: 'EQ / HPF Screen', text: 'Öffnet den 4-Band-Parametric-EQ. Auf der DM3 sitzt auch der Hochpassfilter (HPF) direkt in diesem Bildschirm.' },
  'dm3-tab-scene': { title: 'SCENE LIST', text: 'Öffnet die Szenenliste zum Speichern (STORE) und Abrufen (RECALL) kompletter Mix-Einstellungen.' },
  'dm3-tab-setup': { title: 'SETUP / PATCH', text: 'Öffnet die Patch-Einstellungen (SETUP → PATCH → DANTE PATCH bei der DM3 Dante-Version).' },
  'dm3-enc-tnt': { title: 'TOUCH AND TURN Drehregler', text: 'Der zentrale physische Drehregler der Yamaha DM3: Tippe einen Parameter auf dem 9″-Touchscreen an und drehe ihn hier präzise ein.' },
  'dm3-enc-phones': { title: 'PHONES Regler', text: 'Regelt die Kopfhörer-Lautstärke für CUE/Solo und Monitor-Abhören.' },
  'dm3-btn-home': { title: 'HOME Taste', text: 'Springt aus jedem Untermenü sofort zurück auf die Startansicht des 9″-Touchscreens.' },
  'dm3-btn-sof': { title: 'SENDS ON FADER (SOF)', text: 'Legt die Send-Pegel zu einem Mix- oder Matrix-Bus direkt auf die 8 Kanal-Motorfader.' },
  'dm3-bank-*': { title: 'Fader Bank ($1)', text: 'Schaltet die 8 Kanal-Fader auf den gewählten Layer (CH 1–8, CH 9–16, ST/FX, MIX/MTX oder Custom 1/2).' },
  'dm3-udk-*': { title: 'User Defined Key $1', text: 'Eine der 6 frei belegbaren Schnellzugriffstasten der DM3 (z. B. Tap Tempo, Mute FX, Scene +/−).' },
  'dm3-card-input': { title: 'INPUT / HA GAIN', text: 'Öffnet den Eingangs-Vorverstärker (Gain & +48V) für den gewählten Kanal.' },
  'dm3-card-eq': { title: '4-Band EQ & HPF', text: 'Öffnet den EQ-Screen inklusive Hochpassfilter (HPF) für den gewählten Kanal.' },
  'dm3-card-scene': { title: 'SCENE LIST', text: 'Öffnet die Szenenverwaltung der DM3.' },
  'dm3-card-dante': { title: 'SETUP › DANTE PATCH', text: 'Öffnet das Dante-Patching (nur bei der DM3 Dante-Version verfügbar).' },
  'dm3-scr-*': { title: 'Touchscreen-Steuerelement (DM3)', text: 'Direkte Touch-Bedienung im 9″-Touchscreen der DM3.' },
  'dm3-patch-*': { title: 'Dante-Patch-Kreuzung (DM3 Dante)', text: 'Weist dem gewählten DM3-Kanal den entsprechenden Dante-Eingang (z. B. Tio1608-D2) zu.' },
  'dm3-sel-*': { title: 'SEL Kanal $1', text: 'Wählt Kanal $1 aus, sodass der 9″-Touchscreen und TOUCH AND TURN diesen Kanal steuern.' },
  'dm3-on-*': { title: 'ON Kanal $1', text: 'Schaltet Kanal $1 aktiv (grün) oder stumm (aus).' },
  'dm3-cue-*': { title: 'CUE Kanal $1', text: 'Schaltet Kanal $1 auf den Kopfhörer-Abhörbus (PHONES).' },
  'dm3-fader-*': { title: 'Motorfader Kanal $1', text: '100-mm-Motorfader der DM3 (8 Kanal-Fader + 1 Stereo-Master).' },
  'dm3-scribble-*': { title: 'Kanal-Anzeige (CH $1)', text: 'Zeigt Kanalnummer, Name und Farbcodierung.' }
};
