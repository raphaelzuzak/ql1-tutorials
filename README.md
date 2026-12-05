# QL1 Tutorials

Interaktive Web-App für Yamaha-QL1-Tutorials. Die Oberfläche bildet das echte QL1 möglichst originalgetreu nach und führt Schritt für Schritt durch Tutorials. Die App läuft im Browser auf allen Geräten (iPhone, iPad, Android, Mac, Windows), ist modular aufgebaut und vermeidet Magic Numbers zugunsten benannter Konstanten.

## Aktueller Stand

- Ladeanzeige mit Fortschritt in Prozent
- QL1-Draufsicht nach Foto und Handbuch: SENDS ON FADER, Touchscreen (schematische SELECTED CHANNEL VIEW), Selected Channel (GAIN, PAN, DYNAMICS 1/2, HPF, EQ, TOUCH AND TURN), USER DEFINED KEYS 1–12, FADER BANK, 16 Channel Strips + Master A/B (SEL, CUE, Meter, ON, Kanalname, Kanalfarbe, 100-mm-Fader mit dB-Skala)
- Bedienbar mit Maus, Touch und Tastatur: SEL wählt den Kanal (der Touchscreen folgt), CUE/ON schalten, Fader und Regler lassen sich ziehen
- Tutorial-Liste (Automixer einrichten, Gain & HPF, EQ einstellen) – Inhalte folgen

## Struktur

```
index.html                 Grundgerüst, Ladeanzeige, Einstieg (ES-Modul)
css/app.css                Seitenlayout, Ladeanzeige, Tutorial-Panel
css/ql1.css                Optik der Konsole (Farben, Material)
js/config.js               Alle Maße, Positionen und Konstanten (dokumentiert)
js/state.js                Zentraler Zustand (selektierter Kanal, ON/CUE, Fader, Regler)
js/dom.js                  Kleine DOM-/SVG-Helfer
js/console.js              Baut die Konsole zusammen, Skalierung
js/app.js                  Laden, Tutorial-Liste, Skalierung nach dem Einblenden
js/components/             button, knob, fader, meter, channelStrip, touchscreen, sectionLabel
js/sections/               sendsOnFader, userDefinedKeys, selectedChannel, faderBank, keyGrid
```

Alle Bedienelemente tragen ein `data-control`-Attribut (z. B. `strip-3-sel`, `selected-channel-hpf`, `touch-and-turn`), über das Tutorials sie später hervorheben können.

Unsichere Positionen oder Beschriftungen sind im Code mit `// UNSICHER:` markiert.

Kein Build-Schritt: reine ES-Module, läuft direkt auf GitHub Pages.

## Lokal starten

```
cd /workspace/ql1-tutorials
python3 -m http.server 8000
```

Anschließend http://localhost:8000 im Browser öffnen. (ES-Module brauchen einen Server, ein Doppelklick auf `index.html` reicht nicht.)

## Referenzquellen

- Yamaha QL5/QL1 Owner's Manual, Abschnitt „Controls and functions / Top panel“ (S. 11–15): https://cdn11.bigcommerce.com/s-sath7bqsj0/content/PDFs/QL1-QL5_Owner_s_Manual.pdf (auch in der Yamaha Manual Library: https://usa.yamaha.com/support/manuals/)
- Yamaha-Produktseite QL1 mit Produktfotos (Draufsicht): https://yamaha.co.za/product/ql1/
- Technische Daten (16 + 2 Fader, 100-mm-Motorfader, +10 dB bis −138 dB, −∞): https://www.thomannmusic.com/yamaha_ql1.htm, https://www.canford.co.uk/Products/95-8951_YAMAHA-QL1-MIXER-Digital-Dante-16-mono-8stereo-inputs-8-outputs-16+2-faders

Die Referenzbilder selbst sind nicht im Repository enthalten (Urheberrecht).

## Öffentliche URL

GitHub Pages: https://raphaelzuzak.github.io/ql1-tutorials/
