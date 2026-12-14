/**
 * eb-projector/explanations.js – Erklärtexte des Beamers (Format: js/explain/registry.js).
 * Gerät und Fernbedienung teilen sich Texte über Muster (`eb-*-power` = eb-body-power und eb-remote-power).
 */
export default {
  // --- Bild und Objektiv -----------------------------------------------------------
  'eb-screen': { title: 'Leinwand', text: 'Zeigt das projizierte Bild. Hier siehst du, ob es scharf, gerade und groß genug ist.' },
  'eb-zoom-ring': { title: 'Zoomring', text: 'Mit dem Ring am Objektiv machst du das Bild größer oder kleiner, ohne den Beamer zu verschieben.', tip: 'Erst Bildgröße mit Zoom, dann Schärfe mit dem Fokusring einstellen.' },
  'eb-focus-ring': { title: 'Fokusring', text: 'Stellt die Bildschärfe ein. Drehe, bis die Schrift am Bildrand klar lesbar ist.' },
  'eb-h-keystone': { title: 'H-Keystone-Schieber', text: 'Gleicht ein Trapez aus, wenn der Beamer seitlich zur Leinwand steht. Schieben, bis die Bildkanten senkrecht sind.' },

  'eb-hdmi-in': { title: 'HDMI IN', text: 'Eingang für das HDMI-Kabel, z. B. vom HDMI OUT des ATEM oder von einem Laptop.', tip: 'Danach mit der HDMI-Taste oder Source Search die Quelle wählen.' },

  // --- Anzeigen -------------------------------------------------------------------------
  'eb-led-power': { title: 'POWER-Anzeige', text: 'Leuchtet bei Betrieb. Blinkt, solange der Beamer aufwärmt oder abkühlt – dann nicht ausstecken.' },
  'eb-led-status': { title: 'STATUS-Anzeige', text: 'Zeigt den Zustand des Beamers. Blinkt sie orange oder rot, liegt eine Störung vor.' },
  'eb-led-lamp': { title: 'LAMP-Anzeige', text: 'Zeigt den Zustand der Lichtquelle. Blinkt sie, ist sie zu heiß oder muss gewechselt werden.' },

  // --- Tasten (Gerät und Fernbedienung) --------------------------------------------------------
  'eb-*-power': { title: 'Power', text: 'Schaltet den Beamer ein. Zum Ausschalten die Taste zweimal drücken und die Abkühlzeit abwarten.' },
  'eb-*-source-search': { title: 'Source Search', text: 'Sucht automatisch nach einem Eingang mit Signal und schaltet darauf um.', tip: 'Zeigt der Beamer „Kein Signal“, hier beginnen.' },
  'eb-remote-computer': { title: 'Computer', text: 'Schaltet auf den Computer-Eingang (VGA) um.' },
  'eb-remote-hdmi': { title: 'HDMI', text: 'Schaltet auf den HDMI-Eingang um, z. B. für Laptop oder Videoregie.' },
  'eb-remote-usb': { title: 'USB', text: 'Schaltet auf den USB-Eingang um, z. B. für Bilder vom USB-Stick.' },
  'eb-*-menu': { title: 'Menu', text: 'Öffnet oder schließt das Einstellungsmenü des Beamers.' },
  'eb-*-esc': { title: 'Esc', text: 'Geht im Menü eine Ebene zurück oder schließt das Menü.' },
  'eb-*-enter': { title: 'Enter', text: 'Bestätigt die Auswahl im Menü.' },
  'eb-body-up': { title: '▲ am Gerät', text: 'Ohne Menü: Trapezkorrektur senkrecht (V-Keystone). Im Menü: nach oben.' },
  'eb-body-down': { title: '▼ am Gerät', text: 'Ohne Menü: Trapezkorrektur senkrecht (V-Keystone). Im Menü: nach unten.' },
  'eb-body-left': { title: '◀ am Gerät', text: 'Im Menü: nach links oder Wert verringern.' },
  'eb-body-right': { title: '▶ am Gerät', text: 'Im Menü: nach rechts oder Wert erhöhen.' },
  'eb-remote-up': { title: '▲', text: 'Im Menü: nach oben.' },
  'eb-remote-down': { title: '▼', text: 'Im Menü: nach unten.' },
  'eb-remote-left': { title: '◀', text: 'Im Menü: nach links oder Wert verringern.' },
  'eb-remote-right': { title: '▶', text: 'Im Menü: nach rechts oder Wert erhöhen.' },
  'eb-remote-aspect': { title: 'Aspect', text: 'Wechselt das Seitenverhältnis (z. B. 16:9 und 4:3), wenn das Bild gestaucht oder abgeschnitten wirkt.' },
  'eb-remote-color-mode': { title: 'Color Mode', text: 'Schaltet den Farbmodus um, z. B. Dynamisch für helle Räume oder Kino für dunkle.' },
  'eb-remote-av-mute': { title: 'A/V Mute', text: 'Blendet Bild und Ton kurz aus (schwarz), ohne den Beamer auszuschalten. Noch einmal drücken zeigt das Bild wieder.' },
  'eb-remote-freeze': { title: 'Freeze', text: 'Friert das aktuelle Bild ein, während die Quelle weiterläuft, z. B. um etwas vorzubereiten.' },
  'eb-remote-vol-down': { title: 'Vol −', text: 'Stellt den Ton des Beamers leiser.' },
  'eb-remote-vol-up': { title: 'Vol +', text: 'Stellt den Ton des Beamers lauter.' },
  'eb-remote-zoom-out': { title: 'E-Zoom −', text: 'Verkleinert den vergrößerten Bildausschnitt wieder (digitaler Zoom, nicht der Objektivring).' },
  'eb-remote-zoom-in': { title: 'E-Zoom +', text: 'Vergrößert einen Bildausschnitt digital, z. B. um Details zu zeigen.' }
};
