/**
 * midas/m32/screens.js – Display-Overlays (7"-TFT) für die M32-Tutorials.
 */

export const SCREENS = {
  preamp: {
    title: 'CONFIG / PREAMP',
    render: (p) => `
      <div class="m32-tft-bar">
        <span>CONFIG / PREAMP · CH ${String(p.channel ?? 1).padStart(2, '0')}</span>
        <span class="m32-tft-bar__tag">GAIN &amp; LOW CUT</span>
      </div>
      <div class="m32-tft-cards">
        <div class="m32-tft-card" data-control="m32-screen-gain">
          <span class="m32-tft-card__k">Analog Gain</span>
          <span class="m32-tft-card__v">+24.0 dB · Ziel -18 dBFS</span>
        </div>
        <div class="m32-tft-card" data-control="m32-screen-48v">
          <span class="m32-tft-card__k">Phantomspeisung</span>
          <span class="m32-tft-card__v">+48V (Kondensator / DI)</span>
        </div>
        <div class="m32-tft-card" data-control="m32-screen-hpf">
          <span class="m32-tft-card__k">Low Cut (HPF)</span>
          <span class="m32-tft-card__v">80 Hz · 12 dB/Okt</span>
        </div>
      </div>
      <div class="m32-screen-list">
        <div class="m32-screen-row is-selected">
          <span>Eingangsquelle: Local In ${String(p.channel ?? 1).padStart(2, '0')}</span>
          <span>PEAK: OK</span>
        </div>
        <div class="m32-screen-row">
          <span>Tipp: Stimme 80–100 Hz · Kick/Bass aus oder 30–40 Hz</span>
          <span>Ø Normal</span>
        </div>
      </div>
    `
  },

  eq: {
    title: 'EQUALIZER',
    render: (p) => `
      <div class="m32-tft-bar">
        <span>4-BAND EQUALIZER · CH ${String(p.channel ?? 1).padStart(2, '0')}</span>
        <span class="m32-tft-bar__tag">PEQ / SHELF</span>
      </div>
      <svg class="m32-eq-svg" viewBox="0 0 340 90" data-control="m32-screen-eq-curve" aria-label="4-Band EQ-Kurve">
        <line x1="0" y1="45" x2="340" y2="45" stroke="#2c415e" stroke-width="1" />
        <line x1="85" y1="0" x2="85" y2="90" stroke="#1b293d" stroke-width="1" />
        <line x1="170" y1="0" x2="170" y2="90" stroke="#1b293d" stroke-width="1" />
        <line x1="255" y1="0" x2="255" y2="90" stroke="#1b293d" stroke-width="1" />
        <path d="M 0 84 Q 26 48 54 45" fill="none" stroke="#f0c368" stroke-width="2" />
        <path d="M 24 45 C 82 45, 108 68, 146 68 C 184 68, 210 28, 248 28 C 284 28, 306 34, 336 34"
              fill="none" stroke="#58b4ff" stroke-width="2.4" />
        <circle cx="146" cy="68" r="4.5" fill="#f0c368" />
        <circle cx="248" cy="28" r="3.5" fill="#58b4ff" />
      </svg>
      <div class="m32-tft-cards">
        <div class="m32-tft-card"><span class="m32-tft-card__k">LO MID</span><span class="m32-tft-card__v">320 Hz · -3.0 dB</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">HI MID</span><span class="m32-tft-card__v">2.8 kHz · +2.0 dB</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Modus</span><span class="m32-tft-card__v">PEQ · Q 2.2</span></div>
      </div>
    `
  },

  scenes: {
    title: 'SCENES',
    render: () => `
      <div class="m32-tft-bar">
        <span>SCENES · SPEICHERPLÄTZE</span>
        <span class="m32-tft-bar__tag">SHOW: LIVE 2026</span>
      </div>
      <div class="m32-screen-list">
        <button type="button" class="m32-screen-row"><span>01 · Soundcheck</span><span>Aktiv</span></button>
        <button type="button" class="m32-screen-row"><span>02 · Band Live</span><span>Gespeichert</span></button>
        <button type="button" class="m32-screen-row"><span>03 · Moderation</span><span>Gespeichert</span></button>
        <button type="button" class="m32-screen-row is-selected" data-control="m32-screen-scene-slot">
          <span>04 · --- frei ---</span><span>Auswählen</span>
        </button>
      </div>
      <div class="m32-btn-row">
        <button type="button" class="m32-btn">LOAD</button>
        <button type="button" class="m32-btn m32-btn--amber" data-control="m32-screen-scene-save">SAVE</button>
        <button type="button" class="m32-btn">SAFES</button>
      </div>
    `
  },

  'scenes-save': {
    title: 'SCENE SPEICHERN',
    render: () => `
      <div class="m32-tft-bar">
        <span>SCENE SPEICHERN · SLOT 04</span>
        <span class="m32-tft-bar__tag">NAME &amp; SAFES</span>
      </div>
      <div class="m32-screen-list">
        <div class="m32-screen-row is-selected" data-control="m32-screen-scene-name">
          <span>Name: „Band Soundcheck“</span>
          <span>Edit</span>
        </div>
        <div class="m32-screen-row">
          <span>Recall Safes: Main LR, Talkback geschützt</span>
          <span>OK</span>
        </div>
      </div>
      <div class="m32-btn-row">
        <button type="button" class="m32-btn">ABBRECHEN</button>
        <button type="button" class="m32-btn m32-btn--green" data-control="m32-screen-scene-confirm">SAVE BESTÄTIGEN</button>
      </div>
    `
  },

  'scenes-saved': {
    title: 'SCENE GESPEICHERT',
    render: () => `
      <div class="m32-tft-bar">
        <span>SCENES · GESPEICHERT</span>
        <span class="m32-tft-bar__tag">SLOT 04 OK</span>
      </div>
      <div class="m32-screen-list">
        <div class="m32-screen-row is-selected">
          <span>✓ 04 · Band Soundcheck</span>
          <span>Gespeichert</span>
        </div>
        <div class="m32-screen-row">
          <span>Abruf jederzeit über PREV / NEXT + GO im SCENES-Feld.</span>
          <span>Bereit</span>
        </div>
      </div>
    `
  },

  'routing-home': {
    title: 'ROUTING · INPUT',
    render: () => `
      <div class="m32-tft-bar">
        <span>ROUTING · INPUT (8er-BLÖCKE)</span>
        <span class="m32-tft-bar__tag">48 kHz</span>
      </div>
      <div class="m32-screen-tabs">
        <button type="button" class="m32-screen-tab is-active">INPUT</button>
        <button type="button" class="m32-screen-tab" data-control="m32-screen-routing-tab-out">OUT 1–16</button>
        <button type="button" class="m32-screen-tab" data-control="m32-screen-routing-tab-aes50">AES50-A</button>
      </div>
      <div class="m32-screen-list">
        <button type="button" class="m32-screen-row is-selected" data-control="m32-screen-routing-in1">
          <span>Inputs 1–8</span><span>Local 1–8 (→ AES50 A1–8)</span>
        </button>
        <div class="m32-screen-row"><span>Inputs 9–16</span><span>Local 9–16</span></div>
        <div class="m32-screen-row"><span>Inputs 17–24</span><span>AES50 A1–8</span></div>
      </div>
    `
  },

  'routing-aes50': {
    title: 'ROUTING · INPUT STAGEBOX',
    render: () => `
      <div class="m32-tft-bar">
        <span>ROUTING · INPUT (STAGEBOX AKTIV)</span>
        <span class="m32-tft-bar__tag">AES50-A</span>
      </div>
      <div class="m32-screen-tabs">
        <button type="button" class="m32-screen-tab is-active">INPUT</button>
        <button type="button" class="m32-screen-tab" data-control="m32-screen-routing-tab-out">OUT 1–16</button>
        <button type="button" class="m32-screen-tab" data-control="m32-screen-routing-tab-aes50">AES50-A</button>
      </div>
      <div class="m32-screen-list">
        <div class="m32-screen-row is-selected"><span>Inputs 1–8</span><span>AES50 A1–8 (DL32)</span></div>
        <div class="m32-screen-row"><span>Inputs 9–16</span><span>AES50 A9–16 (DL32)</span></div>
      </div>
    `
  },

  'routing-out': {
    title: 'ROUTING · OUT 1–16',
    render: () => `
      <div class="m32-tft-bar">
        <span>ROUTING · OUT 1–16</span>
        <span class="m32-tft-bar__tag">XLR AUSGÄNGE</span>
      </div>
      <div class="m32-screen-tabs">
        <button type="button" class="m32-screen-tab">INPUT</button>
        <button type="button" class="m32-screen-tab is-active">OUT 1–16</button>
        <button type="button" class="m32-screen-tab" data-control="m32-screen-routing-tab-aes50">AES50-A</button>
      </div>
      <div class="m32-screen-list">
        <div class="m32-screen-row"><span>Out 01–04</span><span>MixBus 1–4 (Post Fader)</span></div>
        <div class="m32-screen-row is-selected" data-control="m32-screen-routing-out15">
          <span>Out 15 / 16</span><span>Main L / R (Post Fader)</span>
        </div>
      </div>
    `
  },

  'routing-aes50-out': {
    title: 'ROUTING · AES50-A',
    render: () => `
      <div class="m32-tft-bar">
        <span>ROUTING · AES50-A AUSGÄNGE</span>
        <span class="m32-tft-bar__tag">STAGEBOX XLR</span>
      </div>
      <div class="m32-screen-tabs">
        <button type="button" class="m32-screen-tab">INPUT</button>
        <button type="button" class="m32-screen-tab">OUT 1–16</button>
        <button type="button" class="m32-screen-tab is-active">AES50-A</button>
      </div>
      <div class="m32-screen-list">
        <div class="m32-screen-row is-selected" data-control="m32-screen-routing-aes50-ok"><span>Outputs 1–8</span><span>Out 1–8 (Monitore auf Bühne)</span></div>
        <div class="m32-screen-row"><span>Outputs 9–16</span><span>Out 9–16 (inkl. Main L/R 15/16)</span></div>
      </div>
    `
  },

  'sends-on-fader': {
    title: 'SENDS ON FADER · MON 1',
    render: (p) => `
      <div class="m32-tft-bar">
        <span>SENDS ON FADER · BUS 01 „Mon 1“</span>
        <span class="m32-tft-bar__tag">PRE FADER</span>
      </div>
      <div class="m32-tft-cards">
        <div class="m32-tft-card"><span class="m32-tft-card__k">Aktiver Bus</span><span class="m32-tft-card__v">Bus 01 · Mon 1</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Kanal ${String(p.channel ?? 11).padStart(2, '0')}</span><span class="m32-tft-card__v">Fader = Send</span></div>
        <div class="m32-tft-card"><span class="m32-tft-card__k">Hinweis</span><span class="m32-tft-card__v">Danach SOF aus!</span></div>
      </div>
      <div class="m32-screen-list">
        <div class="m32-screen-row is-selected">
          <span>Alle 16 Input-Fader regeln jetzt den Send auf Monitor 1</span>
          <span>SOF AKTIV</span>
        </div>
      </div>
    `
  },

  'muteg-assign': {
    title: 'MUTE GROUPS · ZUWEISUNG',
    render: (p) => `
      <div class="m32-tft-bar">
        <span>MUTE GROUPS · KANÄLE ZUWEISEN</span>
        <span class="m32-tft-bar__tag">SETUP</span>
      </div>
      <div class="m32-screen-list">
        <button type="button" class="m32-screen-row is-selected" data-control="m32-screen-muteg-1">
          <span>MG 1 · Gesang / Moderation</span><span>CH 11–14</span>
        </button>
        <div class="m32-screen-row"><span>MG 2 · Drums</span><span>CH 01–05</span></div>
        <div class="m32-screen-row"><span>MG 3 · Effekte (FX Returns)</span><span>FX 1–4</span></div>
      </div>
    `
  },

  'muteg-ready': {
    title: 'MUTE GROUP 1 BEREIT',
    render: (p) => `
      <div class="m32-tft-bar">
        <span>MUTE GROUP 1 · ZUGEWIESEN</span>
        <span class="m32-tft-bar__tag">CH ${String(p.channel ?? 11).padStart(2, '0')} AKTIV</span>
      </div>
      <div class="m32-screen-list">
        <div class="m32-screen-row is-selected">
          <span>✓ Kanal ${String(p.channel ?? 11).padStart(2, '0')} liegt jetzt auf Mute Group 1</span>
          <span>OK</span>
        </div>
        <div class="m32-screen-row">
          <span>Taste MG 1 rechts im Hauptfeld schaltet die ganze Gruppe stumm.</span>
          <span>Bereit</span>
        </div>
      </div>
    `
  }
};
