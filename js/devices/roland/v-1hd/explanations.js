/**
 * v-1hd/explanations.js – Erklärtexte des Roland V-1HD (Format: js/explain/registry.js).
 * Inhalte nach „V-1HD Owner's Manual“, Panel Descriptions.
 */
export default {
  'v1hd-a-*': { title: 'A-{1}', text: 'Wählt Eingang {1} für Bus A. Ist Bus A gerade live, schaltet das Bild sofort um. Im MEMORY-Modus Speicherplatz {1}.' },
  'v1hd-b-*': { title: 'B-{1}', text: 'Wählt Eingang {1} für Bus B. Mit dem A/B-Fader oder TRANSFORMER ▼ geht Bus B auf Sendung.' },
  'v1hd-fader': { title: 'A/B-Fader', text: 'T-Bar zum Überblenden zwischen Bus A (oben) und Bus B (unten). In Menüs ändert er den Wert.', tip: 'Antippen startet hier im Simulator die automatische Überblendung.' },
  'v1hd-wipe': { title: 'WIPE', text: 'Übergangsart WIPE: Das neue Bild schiebt sich mit einer Kante über das alte.' },
  'v1hd-mix': { title: 'MIX', text: 'Übergangsart MIX: Das alte Bild blendet weich ins neue über. Im Menü: vorige Seite.' },
  'v1hd-cut': { title: 'CUT', text: 'Übergangsart CUT: Das Bild wechselt sofort ohne Effekt. Im Menü: nächste Seite.' },
  'v1hd-trans-a': { title: 'TRANSFORMER ▲', text: 'Schaltet ohne Fader auf das Bild von Bus A, mit der gewählten Übergangsart. Im Menü: Zeile nach oben.' },
  'v1hd-trans-b': { title: 'TRANSFORMER ▼', text: 'Schaltet ohne Fader auf das Bild von Bus B, mit der gewählten Übergangsart. Im Menü: Zeile nach unten.' },
  'v1hd-bpm-sync': { title: 'BPM SYNC', text: 'Wenn an, schaltet der V-1HD im Takt der Musik (BPM) automatisch zwischen Bus A und B hin und her.' },
  'v1hd-output-fade': { title: 'OUTPUT FADE', text: 'Blendet das Ausgangsbild nach links zu Schwarz oder nach rechts zu Weiß aus. Mitte = normales Bild.' },
  'v1hd-freeze': { title: 'FREEZE', text: 'Friert das Eingangsbild ein; die Taste leuchtet, solange das Bild eingefroren ist.' },
  'v1hd-memory': { title: 'MEMORY', text: 'Zeigt das MEMORY-Menü; A-1 bis B-4 sind dann Speicherplätze 1–8 (kurz = abrufen, lange = speichern).' },
  'v1hd-bpm': { title: '(TAP) BPM', text: 'Im Takt antippen setzt das Tempo für BPM SYNC. Zwei Sekunden halten öffnet das SETUP-Menü.' },
  'v1hd-audio': { title: 'AUDIO', text: 'Öffnet das AUDIO-Menü für Pegel der HDMI-Eingänge, AUDIO IN, MIC und MASTER OUT.' },
  'v1hd-effects-*-on': { title: 'EFFECTS [ON]', text: 'Schaltet den Effekt für diesen Bus ein oder aus (z. B. Filter, PinP oder Key, je nach Einstellung).' },
  'v1hd-effects-*': { title: 'EFFECTS-Regler', text: 'Stellt die Stärke bzw. Art des Effekts auf diesem Bus ein (z. B. Filter, PinP oder Key).' },
  'v1hd-hdcp': { title: 'HDCP-Anzeige', text: 'Leuchtet oder blinkt je nach HDCP-Einstellung (Kopierschutz) und angeschlossenen HDCP-Geräten.' },
  'v1hd-out-monitor': { title: 'Monitor am OUTPUT', text: 'Zeigt das Endbild, das über HDMI OUTPUT zum Beamer, Stream oder Recorder geht.' },
  'v1hd-mv-pgm': { title: 'Programmbild', text: 'Das Endbild am OUTPUT-Anschluss, inklusive Effekt und Ausblendung.' },
  'v1hd-multiview': { title: 'Monitor am PREVIEW', text: 'Zeigt ab Werk alle vier Eingänge als 4-fach-Bild (MULTI-VIEW). Hier erscheinen auch die Menüs.' },
  'v1hd-mv-in-*': { title: 'Eingang {1}', text: 'Livebild von HDMI INPUT {1}. Rot = auf Sendung, grün = auf dem anderen Bus vorbereitet.' },
  'v1hd-rear': { title: 'Rückseite', text: 'Schematische Ansicht der Anschlüsse: vier HDMI-Eingänge, OUTPUT, PREVIEW und Audio.' },
  'v1hd-hdmi-in-*': { title: 'HDMI INPUT {1}', text: 'Eingang für Kamera, Laptop oder Player; liegt auf den Tasten A-{1} und B-{1}.' },
  'v1hd-hdmi-out': { title: 'HDMI OUTPUT', text: 'Programm-Ausgang: hier kommt der Beamer, ein Stream-Encoder oder ein Recorder an.' },
  'v1hd-preview-out': { title: 'PREVIEW', text: 'Vorschau-Ausgang für einen Regiemonitor: 4-fach-Multiview, Programm- oder Vorschaubild; zeigt auch die Menüs.' },
  'v1hd-audio-in': { title: 'AUDIO IN', text: 'Cinch-Eingang für ein Mischpult oder einen Musik-Player.' },
  'v1hd-audio-out': { title: 'AUDIO OUT', text: 'Cinch-Ausgang mit dem Audiomix, z. B. für Recorder oder Verstärker.' },
  'v1hd-mic': { title: 'MIC', text: 'Mikrofoneingang; der Pegel steht im AUDIO-Menü (MIC LEVEL).' },
  'v1hd-phones': { title: 'PHONES', text: 'Kopfhörerausgang zum Abhören des Audiomixes.' },
  'v1hd-menu-*': { title: 'Menüpunkt', text: 'Eintrag im V-1HD-Menü. Am Gerät mit TRANSFORMER ▲/▼ wählen und mit dem A/B-Fader ändern; hier genügt Antippen.' }
};
