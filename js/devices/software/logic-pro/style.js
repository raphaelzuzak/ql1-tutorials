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
`;

export function ensureLogicStyles() {
  if (document.getElementById('lp-module-style')) return;
  const style = document.createElement('style');
  style.id = 'lp-module-style';
  style.textContent = CSS;
  document.head.append(style);
}
