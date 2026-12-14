/**
 * atem-mini-pro/explanations.js – Erklärtexte der Videoregie (Format: js/explain/registry.js).
 * Schlüssel = data-control-ID (wie in targets.js); `*` = beliebiger Teil, als {1} im Text.
 */
export default {
  // --- Eingänge und Übergänge ----------------------------------------------------
  'atem-input-*': { title: 'Eingangstaste {1}', text: 'Wählt Kamera/Quelle {1}. Im Program-Preview-Modus kommt sie auf Preview, im Cut-Bus-Modus sofort auf Sendung.', tip: 'Rot = Program (live), grün = Preview.' },
  'atem-cut': { title: 'CUT', text: 'Schaltet das Preview-Bild sofort auf Program. Preview und Program tauschen die Plätze.' },
  'atem-auto': { title: 'AUTO', text: 'Schaltet das Preview-Bild mit dem gewählten Übergang und der eingestellten Dauer auf Program.' },
  'atem-ftb': { title: 'FTB (Fade to Black)', text: 'Blendet das Programmbild weich nach Schwarz aus – und beim nächsten Druck wieder ein.', tip: 'Gut für Anfang und Ende einer Sendung.' },
  'atem-effect-mix': { title: 'MIX', text: 'Wählt die Überblendung als Übergang für AUTO: Das alte Bild blendet weich ins neue.' },
  'atem-effect-dip': { title: 'DIP', text: 'Wählt den Übergang über eine Farbe: Das alte Bild blendet erst zur Farbe, dann ins neue.' },
  'atem-effect-wipe-h': { title: 'WIPE horizontal', text: 'Wählt eine Wischblende von links nach rechts als Übergang für AUTO.' },
  'atem-effect-wipe-v': { title: 'WIPE vertikal', text: 'Wählt eine Wischblende von oben nach unten als Übergang für AUTO.' },
  'atem-effect-push': { title: 'DVE Push', text: 'Wählt den Übergang, bei dem das neue Bild das alte aus dem Bild schiebt.' },
  'atem-effect-squeeze': { title: 'DVE Squeeze', text: 'Wählt den Übergang, bei dem das alte Bild zusammengedrückt wird und das neue erscheint.' },
  'atem-duration-*': { title: 'Dauer {1} s', text: 'Legt fest, wie lange der AUTO-Übergang dauert.' },
  'atem-still': { title: 'STILL', text: 'Wählt ein gespeichertes Standbild (z. B. Logo) aus dem Medienspeicher als Quelle.' },
  'atem-pip-on': { title: 'PICTURE IN PICTURE: ON', text: 'Blendet ein kleines Bild im großen Bild ein, z. B. den Sprecher neben der Präsentation.' },
  'atem-pip-off': { title: 'PICTURE IN PICTURE: OFF', text: 'Schaltet das eingeblendete Bild im Bild wieder aus.' },
  'atem-pip-pos-tl': { title: 'PIP: oben links', text: 'Setzt das eingeblendete Bild in die obere linke Ecke des Programmbildes.' },
  'atem-pip-pos-tr': { title: 'PIP: oben rechts', text: 'Setzt das eingeblendete Bild in die obere rechte Ecke des Programmbildes.' },
  'atem-pip-pos-bl': { title: 'PIP: unten links', text: 'Setzt das eingeblendete Bild in die untere linke Ecke des Programmbildes.' },
  'atem-pip-pos-br': { title: 'PIP: unten rechts', text: 'Setzt das eingeblendete Bild in die untere rechte Ecke des Programmbildes.' },
  'atem-key-on': { title: 'KEY: ON', text: 'Schaltet den Key ein, z. B. ein Logo oder eine Grafik, die über das Bild gelegt wird.' },
  'atem-key-off': { title: 'KEY: OFF', text: 'Schaltet den Key wieder aus.' },

  // --- Aufnahme, Stream, Ausgänge ---------------------------------------------------
  'atem-disk-*': { title: 'DISK {1}', text: 'Wählt die USB-Disk {1} als Aufnahmeziel. Sie muss vor der Aufnahme angeschlossen sein.' },
  'atem-record-rec': { title: 'REC', text: 'Startet die Aufnahme des Programmbildes auf die gewählte USB-Disk.', tip: 'Vorher prüfen, ob die Disk erkannt und nicht voll ist.' },
  'atem-record-stop': { title: 'STOP (RECORD)', text: 'Beendet die laufende Aufnahme und schließt die Datei sauber ab.' },
  'atem-stream-onair': { title: 'ON AIR', text: 'Startet den Livestream, sobald die Streaming-Software verbunden ist. Ab jetzt sieht das Publikum das Programmbild.' },
  'atem-stream-off': { title: 'STREAM OFF', text: 'Beendet den Livestream.' },
  'atem-out-pgm': { title: 'VIDEO OUT: PGM', text: 'Legt das Programmbild auf den gewählten HDMI-Ausgang, z. B. für Beamer oder Screens.' },
  'atem-out-mv': { title: 'VIDEO OUT: M/V (Multiview)', text: 'Legt die Multiview-Ansicht (alle Quellen auf einem Bild) auf den Ausgang – das Bild für den Regieplatz.' },
  'atem-out-*': { title: 'VIDEO OUT {1}', text: 'Legt den Eingang {1} direkt auf den HDMI-Ausgang, z. B. für ein Rückbild auf der Bühne.' },

  'atem-hdmi-out': { title: 'HDMI OUT', text: 'Ausgang für Multiview oder Programmbild. Hier kommt das Kabel zum Beamer oder Monitor an.', tip: 'Was auf dem Ausgang liegt, wählst du mit VIDEO OUT (PGM für den Beamer).' },

  // --- Audio ---------------------------------------------------------------------------
  'atem-audio-mic*-up': { title: 'MIC {1}: Pegel ▲', text: 'Stellt den Pegel des Mikrofons {1} lauter.' },
  'atem-audio-mic*-down': { title: 'MIC {1}: Pegel ▼', text: 'Stellt den Pegel des Mikrofons {1} leiser.' },
  'atem-audio-mic*-on': { title: 'MIC {1}: ON', text: 'Das Mikrofon {1} ist immer hörbar, egal welches Bild gerade auf Sendung ist.' },
  'atem-audio-mic*-off': { title: 'MIC {1}: OFF', text: 'Schaltet das Mikrofon {1} stumm.' },
  'atem-audio-in*-up': { title: 'Eingang {1}: Pegel ▲', text: 'Stellt den Ton des HDMI-Eingangs {1} lauter.' },
  'atem-audio-in*-down': { title: 'Eingang {1}: Pegel ▼', text: 'Stellt den Ton des HDMI-Eingangs {1} leiser.' },
  'atem-audio-in*-on': { title: 'Eingang {1}: ON', text: 'Der Ton von Eingang {1} ist immer hörbar, auch wenn sein Bild nicht auf Sendung ist.' },
  'atem-audio-in*-off': { title: 'Eingang {1}: OFF', text: 'Schaltet den Ton von Eingang {1} stumm.' },
  'atem-audio-in*-afv': { title: 'Eingang {1}: AFV', text: 'AFV (Audio Follows Video): Der Ton von Eingang {1} ist nur zu hören, wenn sein Bild auf Sendung ist.' },

  // --- Multiview und Monitor ---------------------------------------------------------------
  'atem-monitor': { title: 'Multiview-Monitor', text: 'Zeigt alle Eingänge sowie Program und Preview auf einem Bildschirm – das Arbeitsbild der Regie.' },
  'atem-mv-program': { title: 'PROGRAM', text: 'Das große rote Fenster zeigt, was gerade live auf Sendung ist.' },
  'atem-mv-preview': { title: 'PREVIEW', text: 'Das grüne Fenster zeigt das nächste Bild. Es geht mit CUT oder AUTO auf Sendung.' },
  'atem-mv-input-*': { title: 'Eingang {1} im Multiview', text: 'Zeigt das Bild von Eingang {1}. Roter Rand: live, grüner Rand: Preview.' },
  'atem-mv-media': { title: 'Medienspeicher', text: 'Zeigt das Standbild aus dem Medienspeicher.' },
  'atem-mv-stream': { title: 'Stream-Anzeige', text: 'Zeigt, ob der Livestream läuft.' },
  'atem-mv-disk': { title: 'Aufnahme-Anzeige', text: 'Zeigt Aufnahmestatus und verbleibende Zeit der USB-Disk.' },
  'atem-mv-audio': { title: 'Audio-Anzeige', text: 'Pegelanzeige des Tons. Sie sollte im grünen bis gelben Bereich bleiben, nicht im roten.' },

  // --- ATEM Software Control ----------------------------------------------------------------
  'atem-sw-cut-bus': { title: 'Cut Bus', text: 'Eine Eingangstaste schaltet das Bild sofort auf Sendung, ohne Preview.' },
  'atem-sw-program-preview': { title: 'Program Preview', text: 'Eine Eingangstaste legt das Bild zuerst auf Preview. Erst CUT oder AUTO schaltet es live.', tip: 'Sicherer im Livebetrieb.' }
};
