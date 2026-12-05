# QL1 Tutorials

Interaktive Web-App für Yamaha-QL1-Tutorials. Die Oberfläche bildet das echte QL1 möglichst originalgetreu nach und führt Schritt für Schritt durch Tutorials. Die App läuft im Browser auf allen Geräten (iPhone, iPad, Android, Mac, Windows), ist modular aufgebaut und vermeidet Magic Numbers zugunsten benannter Konstanten.

## Aktueller Stand

- Ladeanzeige mit Fortschritt in Prozent
- **Drei umschaltbare Ansichten** (Segment-Schalter im Header, Adresse mit `#front`, `#rear`, `#stagemix`):
  - **Vorderseite**: QL1-Draufsicht nach Foto und Handbuch: SENDS ON FADER, Touchscreen (schematische SELECTED CHANNEL VIEW), Selected Channel (GAIN, PAN, DYNAMICS 1/2, HPF, EQ, TOUCH AND TURN), USER DEFINED KEYS 1–12, FADER BANK, 16 Channel Strips + Master A/B
  - **Rückseite**: QL1-Rear-Panel (nicht QL5) mit LAMP, 8× OMNI OUT, 16× INPUT, MIDI IN/OUT, WORD CLOCK IN/OUT, GPI, DIGITAL OUT (AES/EBU), Erdungsschraube, Lüfter, Netzschalter, AC IN, SLOT 1–2, Dante PRIMARY/SECONDARY mit LINK/ACT- und 1G-LEDs, NETWORK. Antippen oder Überfahren zeigt Name und Kurzfunktion.
  - **StageMix**: Mixer-Fenster der QL-StageMix-App auf einem iPad: Meter Bridge mit Bankwahl, Navigationsspalte, 8 Kanalzüge mit EQ-Vorschau, CUE, ON, Fader (zeigt beim Ziehen den dB-Wert), Meter, Kanalname und -farbe. CH 1–16 und die Master-Kanäle ST/MONO sind mit der Vorderseite gekoppelt.
- Bedienbar mit Maus, Touch und Tastatur
- Tutorial-Liste (Automixer einrichten, Gain & HPF, EQ einstellen); die Inhalte folgen

## Architektur

### Ordner und Module

```
index.html                 Grundgerüst, Ladeanzeige, Ansichts-Schalter, drei Ansichts-Container
css/app.css                Seitenlayout, Header, Ansichts-Schalter, Ladeanzeige, Tutorial-Panel
css/ql1.css                Optik der Konsole (Vorderseite)
css/rear.css               Optik der Rückseite, Hervorhebung, Info-Label
css/stagemix.css           Optik von Tablet und StageMix
js/app.js                  Einstieg: lädt Module, baut alle Ansichten, startet den Router
js/config.js               Maße und Konstanten der Vorderseite, Ladefortschritt
js/state.js                Gemeinsamer Zustand (Kanäle 1–16, A, B: ON/CUE/Fader/Regler, Auswahl)
js/dom.js                  DOM-/SVG-Helfer (el, svg, place, onDrag …)
js/scaling.js              Gemeinsame Skalierung fester Koordinatensysteme
js/views.js                Ansichts-Router (Hash, Schalter, Skalierung beim Einblenden)
js/console.js              Vorderseite: Aufbau und Skalierung
js/components/             Bausteine der Vorderseite (button, knob, fader, meter, channelStrip …)
js/sections/               Bereiche der Vorderseite (sendsOnFader, selectedChannel, faderBank …)
js/rear/config.js          Rückseite: alle Positionen, Größen, Kurztexte (kommentiert)
js/rear/connectors.js      SVG-Zeichnungen der Steckverbinder (XLR, DIN, BNC, D-sub, RJ-45, etherCON …)
js/rear/rearPanel.js       Baut die Rückseite, Interaktion (Hover/Tap/Tastatur, Info-Label)
js/stagemix/config.js      StageMix: Bildschirm, Tablet-Rahmen, Meter Bridge, Bänke, Navigation, Kanalzüge
js/stagemix/model.js       StageMix-Kanalmodell, Kopplung an js/state.js
js/stagemix/stageMix.js    Baut das Mixer-Fenster, Bankwahl, Fader, CUE/ON
```

Kein Build-Schritt: reine ES-Module, läuft direkt auf GitHub Pages.

### Koordinaten und Skalierung

Jede Ansicht wird in einem festen Koordinatensystem gezeichnet: Vorderseite (siehe `js/config.js`), Rückseite 1200 × 720 (`REAR` in `js/rear/config.js`), StageMix 1024 × 768 plus Tablet-Rahmen (`SCREEN`/`DEVICE` in `js/stagemix/config.js`). Alle Positionen und Größen stehen kommentiert in der jeweiligen `config.js`; im Zeichencode gibt es keine unbenannten Maße. Eine CSS-Transformation skaliert das Ganze auf den verfügbaren Platz. `js/scaling.js` rechnet nur, wenn der Container sichtbar ist und eine Größe hat. Sonst würde eine versteckte Ansicht auf die Größe 0 skaliert.

### Ansichtswechsel

`js/views.js` verwaltet die Ansichten als Liste `{ id, container, scale }`. Beim Wechsel blendet der Router den Container ein und die anderen aus. Er markiert den Schalter (`aria-pressed`), setzt `body[data-view]` und ruft danach `scale()` der neuen Ansicht auf. Die Schalter setzen `location.hash`. Damit funktionieren direkte Links (`…/#rear`) sowie Zurück und Vor im Browser. Ohne Hash wird die Vorderseite gezeigt.

### Gemeinsamer Zustand

`js/state.js` ist die einzige Quelle für Kanalzustände. StageMix bildet seine Kanäle in `js/stagemix/model.js` darauf ab: CH 1–16 → `'1'`–`'16'`, ST → `'A'`, MONO → `'B'`. Alle anderen StageMix-Kanäle (CH 17–32, ST-Eingänge, Mix, Matrix, Monitor) sind lokale Demo-Kanäle, weil das QL1-Pult in der App nur 16 + 2 Fader darstellt.

### `data-control`-Namen

Alle Bedienelemente tragen ein `data-control`-Attribut, über das Tutorials sie hervorheben können:

| Ansicht | Schema | Beispiele |
|---|---|---|
| Schalter | `view-<id>` | `view-front`, `view-rear`, `view-stagemix` |
| Vorderseite | `strip-<n>-<element>`, `selected-channel-<element>` … | `strip-3-sel`, `selected-channel-hpf`, `touch-and-turn` |
| Rückseite | `rear-<anschluss>[-<nr>]` | `rear-input-1` … `rear-input-16`, `rear-omni-out-1` … `-8`, `rear-lamp`, `rear-midi-in`, `rear-midi-out`, `rear-word-clock-in`, `rear-word-clock-out`, `rear-gpi`, `rear-digital-out`, `rear-ground`, `rear-exhaust`, `rear-power`, `rear-ac-in`, `rear-slot-1`, `rear-slot-2`, `rear-dante-primary`, `rear-dante-secondary`, `rear-dante-primary-link`, `rear-dante-primary-1g`, `rear-dante-secondary-link`, `rear-dante-secondary-1g`, `rear-network` |
| StageMix | `stagemix-<kanal>[-cue\|-on\|-fader]`, `stagemix-bank-<bank>`, `stagemix-<taste>` | `stagemix-ch1-fader`, `stagemix-st-on`, `stagemix-bank-ch17-24`, `stagemix-setup`, `stagemix-sends-on-faders`, `stagemix-meter-bridge` |

Die Kanalzüge in StageMix sind feste Plätze. Ihr `data-control` folgt dem Kanal, der gerade in der gewählten Bank liegt.

### Neue Ansicht hinzufügen

1. Ordner `js/<ansicht>/` mit `config.js` (alle Maße kommentiert) und einem Modul, das `create<Ansicht>View(container, state)` exportiert und `{ scale }` zurückgibt. Für die Skalierung `createScaler` aus `js/scaling.js` verwenden.
2. In `index.html` einen Container `<div id="<ansicht>-container" class="view-container" hidden>` und einen Schalter `<button data-view="<ansicht>" data-control="view-<ansicht>">` ergänzen. Optional `css/<ansicht>.css` einbinden.
3. In `js/app.js` das Modul importieren, die Ansicht bauen und in die Liste von `initViews` eintragen. Optional einen Fortschrittsschritt in `APP.progress` (`js/config.js`).

### Unsicherheiten

Geschätzte Werte sind im Code mit `// UNSICHER:` markiert, bewusste Entscheidungen ohne Beleg mit `// ANNAHME:`. Beispiele:

- Markenembleme und Logos (Yamaha, Dante) werden nicht nachgebildet, sondern nur als Schriftzug oder neutraler Platzhalter angedeutet.
- Der Sicherheitshinweis der Rückseite ist nur als Linien angedeutet. Die Dante-LEDs leuchten statisch als Demo-Zustand.
- StageMix: Der Tablet-Rahmen ist generisch. Ohne die Layer-Tasten (CH 1-32/33-64, beim QL1 nicht nötig) sind die Bank-Blöcke gleichmäßig verteilt. Die unteren Navigationstasten sind leicht zusammengerückt. Es gilt dieselbe Faderkennlinie wie an der Konsole, und die Meterpegel sind reine Demo-Werte.

## Lokal starten

```
cd /workspace/ql1-tutorials
python3 -m http.server 8000
```

Anschließend http://localhost:8000 im Browser öffnen (direkt zur Rückseite: http://localhost:8000/#rear, StageMix: http://localhost:8000/#stagemix). (ES-Module brauchen einen Server, ein Doppelklick auf `index.html` reicht nicht.)

## Referenzquellen

- Yamaha QL5/QL1 Owner's Manual, Abschnitt „Controls and functions / Top panel“ (S. 11–15): https://cdn11.bigcommerce.com/s-sath7bqsj0/content/PDFs/QL1-QL5_Owner_s_Manual.pdf (auch in der Yamaha Manual Library: https://usa.yamaha.com/support/manuals/)
- Yamaha-Produktseite QL1 mit Produktfotos (Draufsicht): https://yamaha.co.za/product/ql1/
- Technische Daten (16 + 2 Fader, 100-mm-Motorfader, +10 dB bis −138 dB, −∞): https://www.thomannmusic.com/yamaha_ql1.htm, https://www.canford.co.uk/Products/95-8951_YAMAHA-QL1-MIXER-Digital-Dante-16-mono-8stereo-inputs-8-outputs-16+2-faders

- Rückseite: Yamaha QL5/QL1 Owner's Manual, „Rear panel“ (S. 16–17, Nummerierung und Funktionen). Das Handbuch-Diagramm zeigt das QL5, die Anordnung folgt deshalb dem QL1-Rückseitenfoto: https://yamaha.co.za/wp-content/uploads/2023/10/pa6_003.jpg (Produktseite https://yamaha.co.za/product/ql1/)
- Yamaha Manual Library (Pro Audio): https://usa.yamaha.com/products/contents/proaudio/downloads/manuals/index.html
- QL StageMix User Guide (V6), Kap. 4 „Mixer window“ / Meter Bridge / Master-Bank: https://www.mjhsound.co.uk/content/files/yamaha-ql-series-stagemix-ver6-user-guide.pdf
- Yamaha QL StageMix Produktseite: https://usa.yamaha.com/business/audio/products/software-apps/ql-stagemix/

Die Referenzbilder selbst sind nicht im Repository enthalten (Urheberrecht). Alle Darstellungen sind eigene Nachzeichnungen; Markenlogos werden nicht reproduziert.

## Öffentliche URL

GitHub Pages: https://raphaelzuzak.github.io/ql1-tutorials/
