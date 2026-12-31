/**
 * logic-pro/style.js – Zusätzliche Logic-Pro-Stile, nur Klassen mit Präfix "lp-".
 * Liegt im Modul, damit css/software-devices.css (auch Dante Controller,
 * SoundBase) unverändert bleibt. Maße kommen über CSS-Variablen aus config.js.
 */
const CSS = `
.lp-menubar__item.is-menu { cursor: pointer; border-radius: 4px; padding: 0 4px; }
.lp-menubar__item.is-menu:hover, .lp-menubar__item.is-menu.is-open { background: #3d3f45; color: #fff; }
.lp-dropdown { position: absolute; top: var(--lp-dd-y); width: var(--lp-dd-w); z-index: 9; background: #2f3035; border: 1px solid #55585f; border-radius: 6px; padding: 4px; box-shadow: 0 12px 30px rgba(0, 0, 0, .6); box-sizing: border-box; }
.lp-dropdown__item { display: flex; justify-content: space-between; align-items: center; width: 100%; height: var(--lp-dd-item-h); text-align: left; border-radius: 4px; padding: 0 8px; }
.lp-dropdown__item:hover { background: #2f6fd6; color: #fff; }
.lp-dropdown__key { color: #9aa0aa; font-size: var(--lp-font-small); margin-left: 12px; }
.lp-dropdown__item:hover .lp-dropdown__key { color: #e3e5ea; }
.lp-autobtn { height: 24px; margin-left: 10px; background: #3d3f45; border-color: #4a4d54; font-size: var(--lp-font-small); }
.lp-autobtn.is-on { background: #2f6fd6; color: #fff; border-color: #7aa7ea; }
.lp-auto-param { flex: none; height: 22px; padding: 0 6px; background: #3a4a63; border-color: #5b77a3; font-size: var(--lp-font-small); }
.lp-auto { position: absolute; inset: 0; cursor: crosshair; z-index: 2; }
.lp-auto svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.lp-auto polyline { fill: none; stroke: #ffd34d; stroke-width: 2; vector-effect: non-scaling-stroke; }
.lp-auto__point { position: absolute; width: var(--lp-auto-point); height: var(--lp-auto-point); margin-left: calc(var(--lp-auto-point) / -2); border-radius: 50%; background: #ffd34d; border: 2px solid #3a2f00; box-sizing: border-box; pointer-events: none; }
.lp-auto__label { position: absolute; right: 6px; top: 3px; font-size: var(--lp-font-small); color: #ffd34d; pointer-events: none; }
.lp-lane:has(.lp-auto) .lp-region { opacity: .35; }
.lp-menu--inputs { left: var(--lp-imenu-x); top: var(--lp-imenu-y); width: var(--lp-imenu-w); }
.lp-menu--inputs .lp-menu__item, .lp-menu--auto .lp-menu__item { height: var(--lp-imenu-item-h); }
.lp-menu--auto { left: calc(var(--lp-insp-w) + var(--lp-head-w) - var(--lp-imenu-w)); width: var(--lp-imenu-w); }
.lp-auto__spot { position: absolute; width: calc(var(--lp-auto-point) * 2); height: calc(var(--lp-auto-point) * 2); margin-left: calc(var(--lp-auto-point) * -1); margin-bottom: calc(var(--lp-auto-point) / -2); border-radius: 50%; }

/* ===== Realistischer Look (Farben aus config.js, THEME) ===== */
.lp-app { background: var(--lp-c-window); color: var(--lp-c-text); border-color: #0d0d0e; border-radius: 8px; }
.lp-menubar { background: #232325; color: #c7c7ca; border-bottom-color: #0d0d0e; border-radius: 8px 8px 0 0; }
.lp-titlebar { background: var(--lp-c-cbar); color: #b8b8bc; border-bottom-color: #0d0d0e; height: 20px; line-height: 20px; }
.lp-cbar { background: linear-gradient(var(--lp-c-cbar-top), var(--lp-c-cbar)); border-bottom: 1px solid #0d0d0e; gap: 14px; }
.lp-cbar__group { gap: 2px; padding: 3px; background: rgba(255,255,255,.05); border-radius: 8px; }
.lp-cbtn { height: 32px; background: transparent; border-color: transparent; color: #d0d0d3; border-radius: 6px; }
.lp-cbtn.is-on { background: rgba(255,255,255,.16); color: #fff; border-color: transparent; }
.lp-transport { padding: 3px; background: rgba(0,0,0,.22); border: 0; border-radius: 8px; gap: 1px; margin-left: auto; }
.lp-transport .lp-tbtn { background: transparent; border-color: transparent; border-radius: 6px; color: #e4e4e6; }
.lp-transport .lp-tbtn.is-on { background: rgba(255,255,255,.14); color: #fff; }
.lp-transport .lp-transport-play.is-on { color: #3ddc62; }
.lp-tbtn--rec { color: #ff453a; }
.lp-tbtn--rec.is-on { background: #ff453a; color: #fff; }
.lp-cycle.is-on { color: #ffd60a; background: rgba(255,214,10,.18); }
.lp-lcd { background: var(--lp-c-lcd); border: 1px solid #0a0a0b; border-radius: 6px; color: var(--lp-c-lcd-text); box-shadow: inset 0 1px 3px rgba(0,0,0,.6); font-family: -apple-system, system-ui, sans-serif; }
.lp-lcd__pos { color: var(--lp-c-lcd-text); font-weight: 300; font-size: 24px; letter-spacing: .04em; }
.lp-lcd__label { color: var(--lp-c-lcd-dim); }
.lp-lcd__item > span { color: var(--lp-c-lcd-text); }
.lp-main { background: var(--lp-c-window); }
.lp-inspector, .lp-library, .lp-browser { background: var(--lp-c-panel); }
.lp-insp__head { color: var(--lp-c-dim); background: #2a2a2c; }
.lp-strip { background: linear-gradient(#303032, #28282a); border-color: #1a1a1c; border-radius: 5px; }
.lp-strip--aux { background: linear-gradient(#2f3336, #272b2d); }
.lp-strip--out { background: linear-gradient(#33312e, #2a2826); }
.lp-slot { background: #1b1b1d; border-color: #3a3a3d; }
.lp-slot.is-filled { background: #2d5f8f; border-color: #3f78ad; }
.lp-slot--send.is-filled { background: #3d6f8f; border-color: #5289aa; }
.lp-eq-thumb { background: #141416; }
.lp-eq-thumb span { border-top-color: #d8d8da; }
.lp-strip__name { background: #1f1f21; }
.lp-strip__lower { flex-direction: row; flex-wrap: wrap; justify-content: center; align-items: flex-end; }
.lp-strip__lower .lp-knob--pan { order: -2; }
.lp-strip__lower .lp-db { order: 3; flex-basis: 100%; text-align: center; background: transparent; }
.lp-meter { order: 2; width: 7px; align-self: stretch; margin: 0 2px; background: #0e0e10; border-radius: 2px; position: relative; overflow: hidden; min-height: 60px; }
.lp-meter i { position: absolute; left: 0; right: 0; bottom: 0; height: 62%; background: linear-gradient(to top, var(--lp-c-meter-g) 0 70%, var(--lp-c-meter-y) 70% 90%, var(--lp-c-meter-r) 90% 100%); }
.lp-faderbox { order: 1; }
.lp-strip__lower .lp-ms { order: 4; }
.lp-fader { background: linear-gradient(90deg, transparent 12px, #0c0c0d 12px, #0c0c0d 14px, transparent 14px); }
.lp-fader__cap { background: linear-gradient(#f0f0f2, #b8b8bc 45%, #8e8e93); border-radius: 2px; border: 1px solid #555; }
.lp-fader__cap::after { content: ""; position: absolute; left: 2px; right: 2px; top: 7px; border-top: 1px solid #333; }
.lp-ttool { background: #2a2a2c; }
.lp-heads { background: var(--lp-c-header); }
.lp-head { background: var(--lp-c-header); color: #e0e0e2; gap: 5px; }
.lp-head.is-selected { background: var(--lp-c-header-sel); }
.lp-head__color { width: 5px; }
.lp-head__icon { background: transparent; border: 0; color: var(--track); width: 28px; height: 28px; position: relative; }
.lp-head__icon i { display: block; width: 22px; height: 16px; border-radius: 2px; background: var(--track); opacity: .9; }
.lp-head__icon--audio i { background: repeating-linear-gradient(90deg, var(--track) 0 2px, transparent 2px 4px); }
.lp-head__icon--instrument i { background: repeating-linear-gradient(0deg, var(--track) 0 2px, transparent 2px 5px); }
.lp-head__name small { display: none; }
.lp-head__mix { display: flex; flex-direction: column; align-items: center; gap: 4px; flex: none; width: 54px; }
.lp-head__vol { display: block; width: 50px; height: 6px; border-radius: 3px; background: #151516; position: relative; }
.lp-head__vol i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 3px; background: #5fbf6a; }
.lp-head__vol::after { content: ""; position: absolute; left: 72%; top: -3px; width: 7px; height: 12px; margin-left: -3px; border-radius: 3px; background: #c8c8cc; }
.lp-head__pan { display: block; width: 14px; height: 14px; border-radius: 50%; background: radial-gradient(circle at 50% 35%, #6a6a6e, #3a3a3d); position: relative; }
.lp-head__pan::after { content: ""; position: absolute; left: 50%; top: 1px; width: 2px; height: 6px; background: #eee; transform-origin: 50% 6px; transform: translateX(-50%) rotate(var(--angle, 0deg)); }
.lp-m, .lp-s, .lp-r, .lp-i { background: #3a3a3d; border-color: #2a2a2c; border-radius: 4px; color: #cfcfd2; width: 22px; height: 20px; }
.lp-r-gap { width: 22px; }
.lp-ruler { background: var(--lp-c-ruler); }
.lp-ruler__bar { color: #d0d0d3; border-left-color: #5a5a5e; background: repeating-linear-gradient(90deg, transparent 0, transparent calc(var(--lp-bar-w) / 4 - 1px), #4c4c50 calc(var(--lp-bar-w) / 4 - 1px), #4c4c50 calc(var(--lp-bar-w) / 4)) bottom / 100% 6px no-repeat; }
.lp-lane { background: repeating-linear-gradient(90deg, var(--lp-c-lane) 0, var(--lp-c-lane) calc(var(--lp-bar-w) - 1px), var(--lp-c-grid) calc(var(--lp-bar-w) - 1px), var(--lp-c-grid) var(--lp-bar-w)); border-bottom-color: #141416; }
.lp-lane.is-selected { background-color: #262628; }
.lp-region { top: 3px; bottom: 3px; border-radius: 3px; background: var(--region); border-color: color-mix(in srgb, var(--region) 70%, #000); box-shadow: inset 0 1px 0 rgba(255,255,255,.18); }
.lp-region span { background: rgba(0,0,0,.18); color: #0d1a0d; padding: 1px 5px; }
.lp-region--audio span { color: #06121c; }
.lp-region__wave { top: 15px; bottom: 3px; opacity: 1; background: none; -webkit-mask-image: none; mask-image: none; }
.lp-wave { display: flex; align-items: center; gap: 1px; }
.lp-wave b { flex: 1; background: rgba(255,255,255,.75); border-radius: 1px; }
.lp-midi { display: block; }
.lp-midi b { position: absolute; height: 3px; background: rgba(10,40,10,.7); border-radius: 1px; }
.lp-playhead { border-left: 1px solid var(--lp-c-playhead); }
.lp-playhead::before { content: ""; position: absolute; top: 0; left: -6px; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 9px solid var(--lp-c-playhead); }
.lp-mixer { background: #202022; }
.lp-mstrip { background: linear-gradient(#303032, #28282a); }
.lp-editor { flex: none; height: var(--lp-editor-h); border-top: 2px solid #0d0d0e; background: #202022; display: flex; flex-direction: column; overflow: hidden; }
.lp-editor[hidden] { display: none; }
.lp-editor__bar { flex: none; height: 26px; display: flex; align-items: center; gap: 12px; padding: 0 10px; background: #2c2c2e; color: #d0d0d3; font-size: var(--lp-font-small); border-bottom: 1px solid #0d0d0e; }
.lp-editor__track { color: var(--lp-c-dim); }
.lp-editor__audio { flex: 1; display: flex; gap: 2px; padding: 8px; background: var(--lp-c-editor); }
.lp-editor__clip { position: relative; flex: 1; background: var(--region); border-radius: 3px; overflow: hidden; }
.lp-editor__clip span { position: absolute; left: 4px; top: 2px; font-size: 10px; color: #06121c; }
.lp-editor__clip .lp-region__wave { top: 16px; }
.lp-editor__empty { color: var(--lp-c-dim); padding: 10px; }
.lp-editor__piano { flex: 1; display: flex; background: #1d1f22; }
.lp-editor__keys { flex: none; width: 48px; display: flex; flex-direction: column; }
.lp-editor__keys i { flex: 1; background: #e6e6e8; border-bottom: 1px solid #999; }
.lp-editor__keys i.is-black { background: linear-gradient(90deg, #111 0 70%, #e6e6e8 70%); }
.lp-editor__grid { flex: 1; position: relative; background: repeating-linear-gradient(90deg, #232529 0, #232529 calc(var(--lp-bar-w) / 2 - 1px), #303237 calc(var(--lp-bar-w) / 2 - 1px), #303237 calc(var(--lp-bar-w) / 2)); }
.lp-editor__grid b { position: absolute; height: calc(100% / 12 - 2px); background: #5cc23c; border-radius: 2px; }
/* Spurkopf zweizeilig wie in Logic: oben Nummer, Symbol, Name; unten M, S, Lautstärke, Pan, R, I */
.lp-head { display: grid; grid-template-columns: 5px 20px 30px 24px 24px minmax(30px, 1fr) 24px 24px; grid-template-rows: 1fr 1fr; align-items: center; column-gap: 4px; padding-right: 6px; }
.lp-head__color { grid-column: 1; grid-row: 1 / 3; }
.lp-head__num { grid-column: 2; grid-row: 1; }
.lp-head__icon { grid-column: 3; grid-row: 1 / 3; }
.lp-head__name { grid-column: 4 / 9; grid-row: 1; flex-direction: row; align-items: baseline; gap: 6px; white-space: nowrap; }
.lp-head__name small { display: inline; }
.lp-head > .lp-m { grid-column: 4; grid-row: 2; }
.lp-head > .lp-s { grid-column: 5; grid-row: 2; }
.lp-head__mix { grid-column: 6; grid-row: 2; width: auto; flex-direction: row; gap: 5px; justify-self: center; }
.lp-head > .lp-r, .lp-head > .lp-r-gap:nth-last-child(2) { grid-column: 7; grid-row: 2; }
.lp-head > .lp-i, .lp-head > .lp-r-gap:last-child { grid-column: 8; grid-row: 2; }
.lp-head > .lp-auto-param { grid-column: 4 / 6; grid-row: 2; justify-self: start; padding: 0 3px; }
.lp-head:has(> .lp-auto-param) > .lp-m { grid-column: 6; justify-self: end; }
.lp-head:has(> .lp-auto-param) > .lp-s { grid-column: 6; justify-self: end; margin-right: -28px; }
.lp-head:has(> .lp-auto-param) .lp-head__mix { display: none; }
/* Handy: Plugin-Fenster schmaler, an der rechten Kante ausgerichtet – linke Regler bleiben nach dem Zonen-Tipp sichtbar */
body[data-layout="stacked"] .lp-pwin { top: var(--lp-pwin-phone-y); width: calc(var(--lp-pwin-phone-w) * 1px); left: calc((var(--lp-pwin-x) + var(--lp-pwin-w) - var(--lp-pwin-phone-w)) * 1px); }
body[data-layout="stacked"] .lp-pwin__body { padding: 12px 6px; }
body[data-layout="stacked"] .lp-pwin .lp-knob--big { width: 56px; height: 56px; }
body[data-layout="stacked"] .lp-pwin .lp-knob--big::after { transform-origin: 50% 25px; }
/* ===== Library, Inspector- und Mixer-Kanalzüge im Logic-Look ===== */
.lp-zoom-anchor { display: block; position: absolute; left: var(--lp-anchor-inset); top: var(--lp-anchor-inset); width: var(--lp-anchor-w); height: var(--lp-anchor-h); pointer-events: none; z-index: 1; }
.lp-strip--aux, .lp-mstrip--aux { position: relative; }
.lp-library { display: flex; flex-direction: column; background: #1f1f21; }
.lp-lib__title { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: #2c2c2e; border-bottom: 1px solid #0d0d0e; font-weight: 600; }
.lp-lib__title small { color: #9a9a9e; font-weight: 400; }
.lp-lib__search { display: flex; align-items: center; gap: 6px; margin: 6px 8px; padding: 3px 8px; border-radius: 6px; background: #151516; color: #7c7c80; }
.lp-lib__search i { width: 9px; height: 9px; border: 1.5px solid #8e8e93; border-radius: 50%; position: relative; }
.lp-lib__search i::after { content: ""; position: absolute; right: -4px; bottom: -3px; width: 5px; height: 1.5px; background: #8e8e93; transform: rotate(45deg); }
.lp-lib__cols { flex: 1; min-height: 0; display: flex; }
.lp-lib__cats { flex: none; width: 42%; border-right: 1px solid #0d0d0e; padding: 4px 0; background: #232325; }
.lp-lib__cats .lp-lib__group { display: flex; align-items: center; gap: 6px; padding: 4px 8px; color: #d6d6d8; text-transform: none; letter-spacing: 0; }
.lp-lib__cats .lp-lib__group i { width: 10px; height: 8px; border-radius: 1px; background: #8e8e93; }
.lp-lib__cats .lp-lib__group.is-active { background: #3a3a3d; border-radius: 4px; margin: 0 4px; }
.lp-lib__patches { flex: 1; min-width: 0; padding: 4px; overflow: auto; }
.lp-lib__item { display: flex; align-items: center; gap: 6px; width: 100%; text-align: left; padding: 3px 6px; border-radius: 4px; background: transparent; border-color: transparent; color: #e0e0e2; }
.lp-lib__item.is-active { background: #1d4f91; box-shadow: inset 0 0 0 1px #2f8cff; color: #fff; }
.lp-lib__icon { flex: none; width: 14px; height: 10px; border-radius: 2px; background: #5cc23c; }
.lp-lib__icon--audio { background: repeating-linear-gradient(90deg, #3aa0e6 0 2px, transparent 2px 3px); }
.lp-gr { height: 6px; margin: 1px 2px; border-radius: 2px; background: #121214; position: relative; overflow: hidden; }
.lp-gr i { position: absolute; right: 0; top: 0; bottom: 0; width: 18%; background: linear-gradient(90deg, #7b4fd6, #b08cff); }
.lp-eq-thumb span { border-top-color: #4aa3ff; }
.lp-slot--midi { background: #2f8f3a; border-color: #46b052; color: #fff; }
.lp-slot--group { color: #6e6e73; background: #232325; border-color: #333336; }
.lp-slot--autom { color: #3ecf5a; background: #1b1b1d; border-color: #333336; font-weight: 600; }
.lp-strip__icon { display: block; width: 26px; height: 18px; margin: 3px auto 0; position: relative; }
.lp-strip__icon i { display: block; width: 100%; height: 100%; border-radius: 2px; background: repeating-linear-gradient(90deg, #3aa0e6 0 2px, transparent 2px 4px); }
.lp-strip__icon--instrument i { background: repeating-linear-gradient(0deg, #5cc23c 0 2px, transparent 2px 4px); }
.lp-strip__icon--aux i { background: #e0c23a; opacity: .85; }
.lp-strip__icon--out i { background: #d06ad0; opacity: .85; }
.lp-peak { order: 3; flex-basis: 100%; display: flex; justify-content: center; gap: 8px; font-size: 10px; font-variant-numeric: tabular-nums; color: #d0d0d3; }
.lp-peak__max { color: #3ecf5a; }
.lp-strip__lower .lp-db { display: none; }
.lp-strip__name, .lp-mstrip .lp-strip__name { color: #06121c; background: #3aa0e6; }
.lp-strip--aux .lp-strip__name, .lp-mstrip--aux .lp-strip__name { background: #e0c23a; color: #1c1800; }
.lp-strip--out .lp-strip__name, .lp-mstrip--out .lp-strip__name { background: #d06ad0; color: #1c061c; }
.lp-strip:has(.lp-strip__icon--instrument) .lp-strip__name, .lp-mstrip:has(.lp-strip__icon--instrument) .lp-strip__name { background: #5cc23c; color: #061a06; }
.lp-mixer { display: flex; flex-direction: column; background: #1c1c1e; }
.lp-mixer__bar { flex: none; height: 28px; display: flex; align-items: center; gap: 14px; padding: 0 10px; background: linear-gradient(#333335, #2a2a2c); border-bottom: 1px solid #0d0d0e; font-size: 11px; color: #d0d0d3; }
.lp-mixer__seg { display: flex; padding: 2px; border-radius: 6px; background: rgba(0,0,0,.28); }
.lp-mixer__seg b { font-weight: 500; padding: 2px 8px; border-radius: 4px; }
.lp-mixer__seg b.is-on { background: #2f6fd6; color: #fff; }
.lp-mixer__types { margin-left: auto; }
.lp-mixer__body { flex: 1; min-height: 0; display: flex; }
.lp-mixer__legend { flex: none; width: 92px; display: flex; flex-direction: column; padding: 6px 6px 6px 8px; box-sizing: border-box; color: #8e8e93; font-size: 10px; }
.lp-mixer__legend span { height: 22px; line-height: 22px; white-space: nowrap; }
.lp-mixer__legend span:nth-child(2) { height: 8px; line-height: 8px; }
.lp-mixer__legend span:nth-child(3) { height: 36px; line-height: 36px; }
.lp-mixer__strips { flex: 1; min-width: 0; }
.lp-mstrip .lp-slot, .lp-mstrip .lp-gr { flex: none; }
.lp-mstrip .lp-slot { height: 18px; line-height: 18px; }
.lp-mstrip .lp-eq-thumb { flex: none; height: 26px; }
.lp-mstrip .lp-sec-label { display: none; }
/* Handy: Beschriftungen im schmalen Plugin-Fenster nicht abschneiden */
body[data-layout="stacked"] .lp-pwin__ctl { max-width: 100%; min-width: 0; }
body[data-layout="stacked"] .lp-pwin__ctl small { max-width: 100%; white-space: normal; overflow: visible; text-overflow: clip; text-align: center; font-size: 11px; line-height: 1.15; overflow-wrap: anywhere; }
.lp-mstrip .lp-strip__lower { flex: 1 1 auto; min-height: 64px; margin-top: 2px; align-content: flex-start; }
.lp-mstrip .lp-faderbox { height: 64px; }
.lp-mstrip .lp-fader { height: 64px; }
.lp-mstrip .lp-meter { min-height: 0; }
.lp-mstrip .lp-knob--pan { width: 22px; height: 22px; }
.lp-mstrip .lp-knob--pan::after { transform-origin: 50% 8px; }
.lp-mstrip .lp-peak { flex-basis: auto; order: 5; gap: 4px; }
.lp-mstrip .lp-ms { order: 6; }
.lp-mstrip .lp-strip__icon { margin-top: 1px; height: 14px; }
.lp-mstrip .lp-strip__name { flex: none; }
/* Kanalzug unten: Pan über dem Fader, Pegel darunter, M/S darunter – wie im Original */
.lp-strip .lp-strip__lower, .lp-mstrip .lp-strip__lower { display: grid; grid-template-columns: auto auto auto; grid-template-rows: auto minmax(0, 1fr) auto auto; justify-content: center; align-items: center; column-gap: 3px; row-gap: 3px; }
.lp-strip .lp-strip__lower .lp-knob--pan, .lp-mstrip .lp-strip__lower .lp-knob--pan { grid-column: 1 / -1; grid-row: 1; order: 0; justify-self: center; }
.lp-strip .lp-strip__lower .lp-faderbox, .lp-mstrip .lp-strip__lower .lp-faderbox { grid-column: 2; grid-row: 2; order: 0; align-self: stretch; }
.lp-strip .lp-strip__lower .lp-meter, .lp-mstrip .lp-strip__lower .lp-meter { grid-column: 3; grid-row: 2; order: 0; align-self: stretch; }
.lp-strip .lp-strip__lower .lp-peak, .lp-mstrip .lp-strip__lower .lp-peak { grid-column: 1 / -1; grid-row: 3; order: 0; flex-basis: auto; }
.lp-strip .lp-strip__lower .lp-ms, .lp-mstrip .lp-strip__lower .lp-ms { grid-column: 1 / -1; grid-row: 4; order: 0; justify-self: center; }
.lp-strip .lp-strip__lower .lp-fader, .lp-mstrip .lp-strip__lower .lp-fader { height: 100%; }
.lp-mstrip .lp-strip__lower { min-height: 0; }
.lp-mstrip .lp-faderbox, .lp-mstrip .lp-fader { height: 100%; }

/* ===== Mixer: gemeinsames Zeilenraster für Legende und alle Kanalzüge ===== */
.lp-mixer__legend, .lp-mstrip {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows:
    var(--lp-mrow-setting)
    var(--lp-mrow-gr)
    var(--lp-mrow-eq)
    var(--lp-mrow-midi)
    var(--lp-mrow-input)
    var(--lp-mrow-fx)
    var(--lp-mrow-sends)
    var(--lp-mrow-output)
    var(--lp-mrow-group)
    var(--lp-mrow-autom)
    var(--lp-mrow-icon)
    var(--lp-mrow-pan)
    minmax(0, 1fr)
    var(--lp-mrow-peak)
    var(--lp-mrow-ms)
    var(--lp-mrow-name);
  row-gap: var(--lp-mrow-gap);
  align-content: stretch;
}
/* Oben/unten wie die Kanalzüge: Innenabstand der Mixer-Fläche (6) + Rahmen (1) + Innenabstand des Kanalzugs. */
.lp-mixer__legend { padding: calc(6px + 1px + var(--lp-mrow-padTop)) 6px calc(6px + 1px + var(--lp-mrow-padTop)) 8px; }
.lp-mixer__legend span, .lp-mixer__legend span:nth-child(2), .lp-mixer__legend span:nth-child(3) { height: auto; line-height: normal; display: flex; align-items: center; }
.lp-mixer__legend span:nth-child(1) { grid-row: 1; }
.lp-mixer__legend span:nth-child(2) { grid-row: 2; }
.lp-mixer__legend span:nth-child(3) { grid-row: 3; }
.lp-mixer__legend span:nth-child(4) { grid-row: 4; }
.lp-mixer__legend span:nth-child(5) { grid-row: 5; }
.lp-mixer__legend span:nth-child(6) { grid-row: 6; }
.lp-mixer__legend span:nth-child(7) { grid-row: 7; }
.lp-mixer__legend span:nth-child(8) { grid-row: 8; }
.lp-mixer__legend span:nth-child(9) { grid-row: 9; }
.lp-mixer__legend span:nth-child(10) { grid-row: 10; }
.lp-mixer__legend span:nth-child(11) { grid-row: 12; }
.lp-mixer__legend span:nth-child(12) { grid-row: 14; }
.lp-mixer__legend span:nth-child(13) { grid-row: 15; }
.lp-mixer__legend span:nth-child(14) { grid-row: 16; }
.lp-mstrip { gap: var(--lp-mrow-gap); }
.lp-mstrip > .lp-slot--setting { grid-row: 1; }
.lp-mstrip > .lp-gr { grid-row: 2; height: 100%; margin: 0 2px; }
.lp-mstrip > .lp-eq-thumb { grid-row: 3; height: 100%; }
.lp-mstrip > .lp-slot--midi, .lp-mstrip > .lp-slot--midi-ph { grid-row: 4; }
.lp-mstrip > .lp-slot--io:not([data-control$="-output"]), .lp-mstrip > .lp-slot--empty:not(.lp-slot--midi-ph):not(.lp-slot--out-ph) { grid-row: 5; }
.lp-mstrip > .lp-fx-stack { grid-row: 6; }
.lp-mstrip > .lp-sends-stack { grid-row: 7; }
.lp-mstrip > [data-control$="-output"], .lp-mstrip > .lp-slot--out-ph { grid-row: 8; }
.lp-mstrip > .lp-slot--group { grid-row: 9; }
.lp-mstrip > .lp-slot--autom { grid-row: 10; }
.lp-mstrip > .lp-strip__icon { grid-row: 11; margin: 0 auto; height: 100%; }
.lp-mstrip > .lp-strip__name { grid-row: 16; }
.lp-mstrip > .lp-slot, .lp-mstrip .lp-fx-stack .lp-slot, .lp-mstrip .lp-sends-stack .lp-slot { height: 100%; line-height: normal; display: flex; align-items: center; justify-content: center; min-height: 0; }
.lp-mstrip .lp-fx-stack, .lp-mstrip .lp-sends-stack { display: flex; flex-direction: column; gap: 1px; min-height: 0; overflow: hidden; }
.lp-mstrip .lp-fx-stack > .lp-slot, .lp-mstrip .lp-sends-stack > .lp-send { flex: 1 1 0; min-height: 0; }
.lp-mstrip .lp-sends-stack .lp-send { min-height: 0; }
.lp-mstrip .lp-sends-stack .lp-knob--send { width: 14px; height: 14px; }
.lp-mstrip .lp-slot--midi-ph, .lp-mstrip .lp-slot--out-ph { border-color: transparent; background: transparent; }
.lp-mstrip > .lp-strip__lower { display: contents; }
.lp-mstrip .lp-strip__lower .lp-knob--pan { grid-row: 12; grid-column: 1; align-self: center; }
.lp-mstrip .lp-strip__lower .lp-faderbox { grid-row: 13; grid-column: 1; justify-self: center; }
.lp-mstrip .lp-strip__lower .lp-meter { grid-row: 13; grid-column: 1; justify-self: center; margin-left: 44px; }
.lp-mstrip .lp-strip__lower .lp-peak { grid-row: 14; grid-column: 1; }
.lp-mstrip .lp-strip__lower .lp-ms { grid-row: 15; grid-column: 1; }
.lp-mstrip .lp-strip__lower .lp-db { display: none; }

`;

export function ensureLogicStyles() {
  if (document.getElementById('lp-module-style')) return;
  const style = document.createElement('style');
  style.id = 'lp-module-style';
  style.textContent = CSS;
  document.head.append(style);
}
