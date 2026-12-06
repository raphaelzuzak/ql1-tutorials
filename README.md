# QL1 Tutorials

Interaktive Web-App für Yamaha-QL1-Tutorials. Die Oberfläche bildet das echte QL1 möglichst originalgetreu nach und führt Schritt für Schritt durch Tutorials. Die App läuft im Browser auf allen Geräten (iPhone, iPad, Android, Mac, Windows), ist modular aufgebaut und vermeidet Magic Numbers zugunsten benannter Konstanten.

## Aktueller Stand

- Ladeanzeige mit Fortschritt in Prozent
- **Drei umschaltbare Ansichten** (Segment-Schalter im Header, Adresse mit `#front`, `#rear`, `#stagemix`):
  - **Vorderseite**: QL1-Draufsicht nach Foto und Handbuch: SENDS ON FADER, Touchscreen (schematische SELECTED CHANNEL VIEW), Selected Channel (GAIN, PAN, DYNAMICS 1/2, HPF, EQ, TOUCH AND TURN), USER DEFINED KEYS 1–12, FADER BANK, 16 Channel Strips + Master A/B
  - **Rückseite**: QL1-Rear-Panel (nicht QL5) mit LAMP, 8× OMNI OUT, 16× INPUT, MIDI IN/OUT, WORD CLOCK IN/OUT, GPI, DIGITAL OUT (AES/EBU), Erdungsschraube, Lüfter, Netzschalter, AC IN, SLOT 1–2, Dante PRIMARY/SECONDARY mit LINK/ACT- und 1G-LEDs, NETWORK. Antippen oder Überfahren zeigt Name und Kurzfunktion.
  - **StageMix**: Mixer-Fenster der QL-StageMix-App auf einem iPad: Meter Bridge mit Bankwahl, Navigationsspalte, 8 Kanalzüge mit EQ-Vorschau, CUE, ON, Fader (zeigt beim Ziehen den dB-Wert), Meter, Kanalname und -farbe. CH 1–16 und die Master-Kanäle ST/MONO sind mit der Vorderseite gekoppelt.
- Bedienbar mit Maus, Touch und Tastatur
- **Tutorial-System mit Chat und visueller Führung** (rechts angedockt, auf dem Telefon unten und einklappbar): Fragen wie „Wie aktiviere ich den Automixer?“ oder „Gitarre auf Kanal 2 ist zu höhenlastig, mach sie bassiger“ starten eine Schritt-für-Schritt-Anleitung. Das jeweilige Bedienelement pulsiert rot. „Weiter“ oder ein Tippen auf das markierte Element führt zum nächsten Schritt, und Touchscreen-Fenster (VIRTUAL RACK, RACK MOUNTER, CH SELECT …) gehen dabei auf. Antworten sind vorerst vordefiniert; eine echte KI lässt sich später anbinden.
  - Tutorials: Automixer einrichten (Handbuch S. 38), Gitarre wärmer per EQ, Gitarre: Octaver (HQ.PITCH als Insert)

## Architektur

### Ordner und Module

```
index.html                 Grundgerüst, Ladeanzeige, Ansichts-Schalter, drei Ansichts-Container
css/app.css                Seitenlayout (wide/stacked), Header, Ansichts-Schalter, Zoom-Leiste, Ladeanzeige
css/ql1.css                Optik der Konsole (Vorderseite)
css/rear.css               Optik der Rückseite, Hervorhebung, Info-Label
css/stagemix.css           Optik von Tablet und StageMix
css/tutorial.css           Highlight, Touchscreen-Fenster, Chat-Panel mit Schrittkarte
js/app.js                  Einstieg: lädt Module, baut alle Ansichten, startet den Router
js/config.js               Maße und Konstanten der Vorderseite, Ladefortschritt
js/state.js                Gemeinsamer Zustand (Kanäle 1–16, A, B: ON/CUE/Fader/Regler, Auswahl)
js/dom.js                  DOM-/SVG-Helfer (el, svg, place, onDrag …)
js/scaling.js              Gemeinsamer Skalierer aller Ansichten (Anpassung × Zoom, Seitenverhältnis bleibt)
js/zoom.js                 Gemeinsamer Zoom-Zustand (1 = Gesamtansicht)
js/layout.js               Breakpoints → body[data-layout]/[data-height], Zoom-Leiste, Zoom auf Ziele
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
js/tutorials/index.js      Verdrahtung: Chat → answerProvider → Engine → Highlight/Fenster
js/tutorials/config.js     Konstanten: Highlight-Farbe/Puls, Ablauf-Verzögerungen, Chat, Intent-Schwelle
js/tutorials/targets.js    Register aller Highlight-Ziele (Schlüssel → data-control, Ansicht, Label)
js/tutorials/screens.js    Touchscreen-Fenster (VIRTUAL RACK, RACK MOUNTER, CH SELECT, INSERT …)
js/tutorials/screenWindows.js  Zeigt ein Fenster in der Fensterebene des Touchscreens
js/tutorials/highlighter.js    Zeichnet/entfernt den Overlay-Rahmen am Ziel (offset/padding/size/rect aus targets.js)
js/tutorials/tutorialEngine.js Schrittablauf (Ansicht wechseln, Fenster, Highlight, Weiter/Zurück)
js/tutorials/chatPanel.js  Chat-UI: Verlauf, Vorschläge, Eingabe, Schrittkarte, Einklappen
js/tutorials/answerProvider.js Schnittstelle zur "KI": lokaler Provider + Vorlage für Remote-KI
js/tutorials/intents.js    Daten des lokalen Providers: Schlüsselwörter, Antworten, Vorschläge
js/tutorials/intentMatcher.js  Normalisierung, Punktevergabe, Kanalnummer-Erkennung
js/tutorials/data/         Ein Tutorial pro Datei + Register (index.js)
```

Kein Build-Schritt: reine ES-Module, läuft direkt auf GitHub Pages.

### Koordinaten und Skalierung

Jede Ansicht wird in einem festen Koordinatensystem gezeichnet: Vorderseite (siehe `js/config.js`), Rückseite 1200 × 720 (`REAR` in `js/rear/config.js`), StageMix 1024 × 768 plus Tablet-Rahmen (`SCREEN`/`DEVICE` in `js/stagemix/config.js`). Alle Positionen und Größen stehen kommentiert in der jeweiligen `config.js`; im Zeichencode gibt es keine unbenannten Maße. Eine CSS-Transformation skaliert das Ganze auf den verfügbaren Platz. `js/scaling.js` rechnet nur, wenn der Container sichtbar ist und eine Größe hat. Sonst würde eine versteckte Ansicht auf die Größe 0 skaliert.

### Layout, Skalierung und Zoom

Alle Zahlen stehen in `LAYOUT` (`js/config.js`):

| Konstante | Bedeutung |
|---|---|
| `breakpoints.stackedMaxWidthPx` | bis zu dieser Breite liegt der Chat **unten** (`body[data-layout="stacked"]`), darüber **rechts** (`wide`) |
| `breakpoints.shortMaxHeightPx` | bis zu dieser Höhe kompakter Kopf und schmaleres Panel (`body[data-height="short"]`, Handy quer) |
| `chat.widthPx`, `widthShortPx`, `collapsedWidthPx` | Chatbreite rechts, auf niedrigen Bildschirmen, eingeklappt |
| `chat.stackedMaxHeightFraction` | maximale Höhe des Chats unten (Anteil der Fensterhöhe) |
| `scale.fitMax`, `scale.totalMax`, `scale.min` | Obergrenze der Anpassung, Obergrenze Anpassung × Zoom, Untergrenze |
| `zoom.min/max/step` | Zoombereich (1 = Gesamtansicht) und Faktor pro Druck auf +/− |
| `zoom.targetMinPx.{stacked,wide}` | so groß (Bildschirmpixel) soll ein Tutorial-Ziel mindestens sein |
| `zoom.targetMaxViewportFraction` | …aber höchstens dieser Anteil der kleineren Bereichskante |

`js/layout.js` wertet die Breakpoints per `matchMedia` aus und setzt sie als Attribute am `<body>`. Das CSS fragt nur diese Attribute ab, deshalb gibt es keine zweite Zahl im Stylesheet.

- **Anpassung:** Jede Ansicht wird proportional (nie verzerrt) so groß gemacht, wie der Bereich links vom Chat erlaubt (`#stage`), höchstens `scale.fitMax`. Die Vorderseite nutzt dabei etwa 90 % der Fensterhöhe. Ein `ResizeObserver` skaliert bei jeder Größenänderung neu (Fenster drehen, Chat ein-/ausklappen).
- **Zoom:** `+`/`−`/`⤢` (Gesamtansicht) in der Zoom-Leiste unten rechts. Gezoomt scrollt bzw. wischt der Bereich. Der Faktor wirkt auf alle Ansichten, ein Wechsel der Ansicht setzt ihn zurück.
- **Auto-Zoom auf das Ziel** (Schalter `Auto`, standardmäßig an): Hebt ein Tutorial-Schritt ein Element hervor, vergrößert die App es auf mindestens `zoom.targetMinPx` und scrollt es in die Mitte. Der Zoom wächst nur, springt also nicht zwischen den Schritten hin und her. Am Ende oder beim Abbruch des Tutorials geht es zurück zur Gesamtansicht.
- **Chat:** rechts oder unten, jeweils einklappbar. Rechts eingeklappt bleibt nur ein schmaler Knopf; er klappt beim Start eines Tutorials von selbst auf. Unten (Handy hochkant) startet er eingeklappt als Titelleiste und klappt per Tippen auf die Leiste auf.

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

Neu für das Tutorial-System (Vorderseite, Touchscreen):

| Bereich | Schema | Beispiele |
|---|---|---|
| Touchscreen-Felder | `screen-<feld>` | `screen-gain`, `screen-hpf`, `screen-eq`, `screen-eq-graph`, `screen-insert`, `screen-fader`, `screen-dca` |
| Function Access Area | `screen-fa-<taste>` | `screen-fa-rack`, `screen-fa-ch-job`, `screen-fa-io-device`, `screen-fa-monitor`, `screen-fa-sends-on-fader` |
| Touchscreen-Fenster | `screen-<fenster>-<element>` | `screen-rack-tab-geq`, `screen-rack-mount-1`, `screen-mounter-automixer-8ch`, `screen-chselect-ch-3`, `screen-insert-automixer`, `screen-fx-type-hq-pitch` |

### Neue Ansicht hinzufügen

1. Ordner `js/<ansicht>/` mit `config.js` (alle Maße kommentiert) und einem Modul, das `create<Ansicht>View(container, state)` exportiert und `{ scale }` zurückgibt. Für die Skalierung `createScaler` aus `js/scaling.js` verwenden.
2. In `index.html` einen Container `<div id="<ansicht>-container" class="view-container" hidden>` und einen Schalter `<button data-view="<ansicht>" data-control="view-<ansicht>">` ergänzen. Optional `css/<ansicht>.css` einbinden.
3. In `js/app.js` das Modul importieren, die Ansicht bauen und in die Liste von `initViews` eintragen. Optional einen Fortschrittsschritt in `APP.progress` (`js/config.js`).

## Tutorial-System

### Ablauf

```
Eingabe im Chat ──► answerProvider.answer(frage, kontext)
                       │  { text, tutorial?, suggestions? }
                       ▼
                 chatPanel zeigt die Antwort (+ Vorschlags-Chips)
                       │  tutorial / Klick auf Chip
                       ▼
                 tutorialEngine.start(id, params)
                   pro Schritt: 1. Ansicht wechseln (#rear → #front), falls das Ziel woanders liegt
                                2. Touchscreen-Fenster zeigen (screens.js)
                                3. Ziel markieren (highlighter.js, Overlay-Rahmen) und hinzoomen (layout.js)
                   weiter: "Weiter" oder Klick auf das markierte Element (advance: 'click')
```

**Highlights:** Der Rahmen ist ein `<div class="tut-overlay">` im skalierten Bezugsrahmen der Ansicht (`[data-tut-root]`, z. B. `.ql1-console`). `highlighter.js` misst das Zielelement (`data-control`), rechnet es in Design-Pixel um und setzt das Overlay dorthin. Es liegt also im selben Koordinatensystem wie die Konsole und ist unabhängig von Skalierung, Zoom und Scrollen. Rahmenbreite und Glühen sind in **Bildschirmpixeln** angegeben (`HIGHLIGHT` in `js/tutorials/config.js`) und werden über `--ui-scale` umgerechnet, damit der Rahmen bei jeder Zoomstufe gleich dick und gut sichtbar bleibt.

**Position eines Highlights anpassen (zentral):** Alle Ziele stehen in `js/tutorials/targets.js`. Ein Eintrag kann ein optionales Feld `highlight` mit Design-Pixeln der jeweiligen Ansicht haben (Maße in `js/config.js`, `js/rear/config.js`, `js/stagemix/config.js`):

```js
'screen-rack': {
  control: 'screen-fa-rack', view: 'front', label: 'RACK-Taste im Touchscreen',
  highlight: {
    offset: { x: 0, y: -1 },                    // Rahmen verschieben
    padding: 3,                                 // rundum größer (negativ = kleiner); Standard HIGHLIGHT.paddingPx
    size: { width: 40, height: 20 },            // Rahmengröße setzen (um die Mitte des Elements)
    // rect: { x: 600, y: 140, width: 40, height: 20 }   // oder feste Fläche in Ansichtskoordinaten
  }
}
```

Ablauf: `rect` hat Vorrang (das Element wird dann nicht vermessen); sonst `size`, danach `padding`, danach `offset`. Ohne `highlight` gilt das gemessene Element plus `HIGHLIGHT.paddingPx`. Ändert sich die Lage eines Elements (neue Fotos), passt man die Position meist in der `config.js` der Ansicht an. Das Highlight folgt dann automatisch. `highlight` ist für Feinkorrekturen oder Ziele ohne eigenes Element gedacht.

**Ziele zentral:** Tutorials kennen keine Selektoren oder Koordinaten, sondern nur Schlüssel aus `js/tutorials/targets.js`. Ein Eintrag sieht so aus: `'strip-sel': { control: 'strip-{channel}-sel', view: 'front', label: '[SEL] Kanal {channel}' }`. Platzhalter wie `{channel}` füllt das System mit den Parametern des Tutorials, die aus der Frage kommen („Kanal 2“) oder als Standardwert hinterlegt sind.

**Touchscreen-Fenster:** `js/components/touchscreen.js` legt über dem Hauptbereich eine leere Fensterebene an (`.ql1-screen__window-layer`, ausgeblendet). Die Function Access Area rechts bleibt frei, damit RACK & Co. erreichbar bleiben. Ein Schritt nennt ein Fenster mit `screen: '<id>'` und öffnet es beim Betreten. `screen: null` schließt alle Fenster (SELECTED CHANNEL VIEW). Fehlt die Angabe, bleibt das Fenster des vorigen Schritts offen, und das funktioniert auch beim „Zurück“-Springen.

### Neues Tutorial hinzufügen

1. Eine Datei `js/tutorials/data/<name>.js` anlegen:
   ```js
   export default {
     id: 'gain-hpf',
     title: 'Gain & HPF einstellen',
     summary: 'Kurzbeschreibung für Chips und KI-Kontext',
     params: { channel: 1 },                    // Standardwerte für Platzhalter
     steps: [
       { text: 'Drücke [SEL] auf Kanal {channel}.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
       { text: 'Drehe GAIN, bis …, dann "Weiter".', target: 'sc-gain', advance: 'next' }
     ]
   };
   ```
   Schrittfelder: `text`, `target` (Schlüssel aus `targets.js`, optional), `advance` (`'click'` = Klick aufs Ziel oder Weiter; `'next'` = nur Weiter, z. B. bei Reglern), `screen` und `screenParams` (Fenster aus `screens.js`), `selectChannel` (selektiert Kanal `{channel}` beim Abschließen, auch über „Weiter“).
2. Das Tutorial in `js/tutorials/data/index.js` eintragen.
3. Fehlende Ziele in `targets.js` ergänzen. Fehlt einem Element noch die `data-control`-ID, diese beim Bau des Elements setzen. Neue Touchscreen-Fenster gehören in `SCREENS` (`screens.js`).

### Neuen Intent (Frage) hinzufügen

In `js/tutorials/intents.js` einen Eintrag ergänzen:

```js
{
  id: 'gain-hpf',
  requireAll: [['gain', 'vorverstaerkung', 'hpf', 'trittschall']],  // optional: aus jeder Gruppe muss ein Wort vorkommen
  keywords: [{ words: ['gain', 'hpf', 'rumpeln', 'trittschall'], weight: 2 }],
  reply: 'So stellst du Gain und HPF auf Kanal {channel} ein …',
  tutorial: 'gain-hpf'                    // sofort starten …
  // suggestions: [{ tutorial: 'gain-hpf', label: 'Zeigen' }]   … oder als Knopf anbieten
}
```

Wörter werden normalisiert (klein, ä→ae, ß→ss) und als Wortanfang gesucht, deshalb passt „bassig“ auch auf „bassiger“. Ab `INTENT.minScore` gilt ein Intent als erkannt, bei mehreren gewinnt die höchste Punktzahl. Die Kanalnummer („Kanal 2“, „CH 12“) wird automatisch als `{channel}` übernommen.

### Echte KI anbinden

Alle Antworten laufen über eine Schnittstelle (`js/tutorials/answerProvider.js`):

```
provider.answer(question, context) → Promise<{ text, tutorial?: { id, params }, suggestions?: [{ label, tutorial, params }] }>
context = { view, selectedChannel, tutorials: [{ id, title, summary, params }] }
```

1. Ein kleines Backend bauen (z. B. Cloudflare Worker, Vercel Function), das `{ question, context }` entgegennimmt und ein LLM aufruft. Das Modell bekommt die Tutorial-Liste aus `context` mit und antwortet im obigen JSON-Format. Ein freies `text` ist erlaubt, aber `tutorial.id` muss eine bekannte ID sein.
2. In `js/tutorials/index.js` den Provider tauschen:
   ```js
   import { createLocalAnswerProvider, createRemoteAnswerProvider } from './answerProvider.js';
   const answerProvider = createRemoteAnswerProvider({ endpoint: 'https://…/ask', fallback: createLocalAnswerProvider({ getTutorial }) });
   ```
   (oder `initTutorials({ …, answerProvider })` in `js/app.js` übergeben).
3. API-Schlüssel gehören **nie** in den Browser-Code, sondern nur ins Backend. Ist das Backend nicht erreichbar, antwortet der lokale Provider.

Später kann die KI auch eigene Schrittfolgen liefern. Solange sie nur Ziel-Schlüssel aus `targets.js` verwendet, funktionieren die Highlights ohne Änderung.

### Prüfen

`/workspace/ql1-tools/verify-tutorial.js` (Puppeteer, Headless Chrome) spielt alle drei Abläufe in sieben Fenstergrößen (390×844, 844×390, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080) über den Chat durch. `verify-views.js` prüft in denselben Größen alle Ansichten und gibt Skalierung sowie Anteil an der Fensterhöhe aus. Das Skript klickt jeweils das markierte Element bzw. „Weiter“ und prüft, dass das Ziel sichtbar, anklickbar und mindestens so groß wie `zoom.targetMinPx` ist, genau ein Overlay existiert, die Zoom-Leiste am Ende wieder auf 100 % steht und keine Konsolenfehler auftreten.

### Unsicherheiten

Geschätzte Werte sind im Code mit `// UNSICHER:` markiert, bewusste Entscheidungen ohne Beleg mit `// ANNAHME:`. Beispiele:

- Markenembleme und Logos (Yamaha, Dante) werden nicht nachgebildet, sondern nur als Schriftzug oder neutraler Platzhalter angedeutet.
- Der Sicherheitshinweis der Rückseite ist nur als Linien angedeutet. Die Dante-LEDs leuchten statisch als Demo-Zustand.
- Layout: Bei Zoom scrollt die Info-Karte der Rückseite mit dem Inhalt mit. Das Auto-Zoom-Verhalten (Mindestgröße, Wachstum nur nach oben) ist eine Designentscheidung und über `LAYOUT.zoom` einstellbar. Die Hervorhebungs-Positionen und das endgültige Aussehen werden mit präzisen Fotos nachjustiert.
- Tutorial-System: Die Touchscreen-Fenster (VIRTUAL RACK, RACK MOUNTER, CH SELECT, INSERT/DIRECT OUT, AUTOMIXER, EFFECT EDIT, HPF/EQ) sind schematisch und folgen dem Quick Guide des Handbuchs (S. 37–40), nicht Bildschirmfotos. Die Function-Access-Tasten sind beschriftet statt mit Symbolen dargestellt. Der OK-Schritt im RACK MOUNTER und CLOSE im CH SELECT sind angenommen. Die Feldbezeichnung „AUTOMIXER (POST FADER)“ ist eine Interpretation von „INSERT field farthest to the right“. Einen Effekttyp „Octaver“ gibt es nicht, deshalb wird HQ.PITCH −12 verwendet. Die EQ-Werte im Gitarren-Tutorial sind übliche Startwerte, keine Herstellerangabe.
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

- Tutorials: Yamaha QL5/QL1 Owner's Manual, „Function access area“ (S. 20) und Quick Guide (S. 36–40: „Using GEQ“, „Using Automixer“, „Applying effects“, „Setting up INSERT or DIRECT OUT“); Blockschaltbild (GEQ RACK 1–8, Automixer 8ch in RACK 1–4)
- Rückseite: Yamaha QL5/QL1 Owner's Manual, „Rear panel“ (S. 16–17, Nummerierung und Funktionen). Das Handbuch-Diagramm zeigt das QL5, die Anordnung folgt deshalb dem QL1-Rückseitenfoto: https://yamaha.co.za/wp-content/uploads/2023/10/pa6_003.jpg (Produktseite https://yamaha.co.za/product/ql1/)
- Yamaha Manual Library (Pro Audio): https://usa.yamaha.com/products/contents/proaudio/downloads/manuals/index.html
- QL StageMix User Guide (V6), Kap. 4 „Mixer window“ / Meter Bridge / Master-Bank: https://www.mjhsound.co.uk/content/files/yamaha-ql-series-stagemix-ver6-user-guide.pdf
- Yamaha QL StageMix Produktseite: https://usa.yamaha.com/business/audio/products/software-apps/ql-stagemix/

Die Referenzbilder selbst sind nicht im Repository enthalten (Urheberrecht). Alle Darstellungen sind eigene Nachzeichnungen; Markenlogos werden nicht reproduziert.

## Öffentliche URL

GitHub Pages: https://raphaelzuzak.github.io/ql1-tutorials/
