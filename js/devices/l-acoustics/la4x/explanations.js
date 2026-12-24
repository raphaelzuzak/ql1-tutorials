/**
 * l-acoustics/la4x/explanations.js – Erklärfenster (Format: js/explain/registry.js).
 * Quelle: LA4X owner's manual (EN) v16.1.
 */
export const EXPLANATIONS = {
  'la4x-power': {
    title: 'POWER-Taste',
    text: 'Etwa 1 Sekunde drücken schaltet den LA4X ein. Die Startsequenz dauert ca. 6 Sekunden („Initializing Controller“), danach leuchtet die LED grün. Nochmals 1 Sekunde drücken schaltet aus; die LED leuchtet dann rot, solange Netzspannung anliegt.',
    tip: 'Aus dem Standby (nur über LA Network Manager) holt man das Gerät durch 1 Sekunde Drücken des Encoders zurück.'
  },
  'la4x-display': {
    title: 'LCD-Display (2 × 24 Zeichen)',
    text: 'Hauptbildschirm: oben Speicherplatz und Name des Presets sowie die letzte Stelle der IP-Adresse, unten je Ausgang der Typ (z. B. LF, MF, HF, SB, PA) und der zugeordnete Eingang (z. B. LF_A = Eingang A).',
    tip: 'Ein Stern am Ende der ersten Zeile bedeutet ungespeicherte Änderungen an den Preset-Parametern.'
  },
  'la4x-encoder': {
    title: 'Encoder (MENU)',
    text: 'Drücken öffnet vom Hauptbildschirm das Hauptmenü und bestätigt wie OK eine Auswahl. Drehen blättert durch Menüs und Listen oder ändert Werte.',
    tip: 'Gedrückt halten zeigt die Identifikation (IP-Adresse) in LA Network Manager. Gedrückt drehen ändert Gain in 1-dB-Schritten.'
  },
  'la4x-enc-left': { title: 'Encoder nach links drehen', text: 'Hilfstaste der Simulation: dreht den Encoder gegen den Uhrzeigersinn (vorheriger Eintrag, kleinerer Wert). Am echten Gerät dreht man den Encoder selbst.' },
  'la4x-enc-right': { title: 'Encoder nach rechts drehen', text: 'Hilfstaste der Simulation: dreht den Encoder im Uhrzeigersinn (nächster Eintrag, größerer Wert). Am echten Gerät dreht man den Encoder selbst.' },
  'la4x-esc': {
    title: 'ESC-Taste',
    text: 'Bricht ab oder geht zurück, vom Hauptmenü zurück zum Hauptbildschirm.',
    tip: 'ESC oder OK gedrückt halten zeigt Eingangspegel, Eingangsauswahl, Eingangsmodus und Gruppen. ESC und OK zusammen gedrückt halten sperrt/entsperrt die Frontplatte.'
  },
  'la4x-ok': {
    title: 'OK-Taste',
    text: 'Bestätigt eine Auswahl oder öffnet ein Untermenü (wie das Drücken des Encoders).',
    tip: 'ESC oder OK gedrückt halten zeigt Eingangspegel, Eingangsauswahl, Eingangsmodus und Gruppen.'
  },
  'la4x-out-*': {
    title: 'OUT{1}-Taste',
    text: 'Kurz drücken (unter 0,3 s) schaltet Ausgang {1} stumm oder wieder laut. Die LED darüber leuchtet weiß, wenn der Ausgang stumm ist. Nach dem Laden eines Werks-Presets sind alle Ausgänge stumm.',
    tip: 'Gedrückt halten zeigt den Gain der Ausgänge mit gemeinsamem Eingang; dann mit dem Encoder ändern (0,1 dB, gedrückt drehen 1 dB). In PRESET PARAMETERS wählt Halten den Ausgang für Gain, Delay, Polarität oder Eingang.'
  },
  'la4x-status-led': { title: 'STATUS-LED', text: 'Grün: normaler Betrieb. Rot: Firmware-Update oder Fehler, ein Schutzsystem ist aktiv.' },
  'la4x-lnet-led': { title: 'L-NET-LED', text: 'Grün, wenn der LA4X von einer Software wie LA Network Manager ferngesteuert wird; sonst aus. Die Bedienung an der Frontplatte bleibt möglich.' },
  'la4x-meter-*': {
    title: 'LED-Meter Ausgang {1}',
    text: 'Zeigt den Pegel von Ausgang {1}: SIGNAL (ab 0,1 V), −20, −10, −5 dB, LIMIT/CLIP (orange = Limiter mit mindestens 3 dB Absenkung, rot = Clipping). LOAD leuchtet, wenn eine Last erkannt wird.',
    tip: 'Hält man ESC oder OK gedrückt, zeigen die Meter die Eingangspegel IN A bis IN D.'
  },
  'la4x-logo': { title: 'L-Acoustics LA4X', text: 'Verstärker-Controller mit 4 Eingängen und 4 Ausgängen, DSP mit Lautsprecher-Presets und L-NET-Fernsteuerung.' },
  'la4x-grille': { title: 'Lüftungsgitter', text: 'Lufteinlass mit Schaumstofffilter. Nicht abdecken; Filter regelmässig reinigen.' } // UNSICHER: Reinigungsintervall nicht geprüft
};
