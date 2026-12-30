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
`;

export function ensureLogicStyles() {
  if (document.getElementById('lp-module-style')) return;
  const style = document.createElement('style');
  style.id = 'lp-module-style';
  style.textContent = CSS;
  document.head.append(style);
}
