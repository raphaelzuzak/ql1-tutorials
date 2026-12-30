/**
 * logic-pro/screens.js – Fenster-Ebene: Dialog „Neue Spur“, Plugin-Menü,
 * Plugin-Fenster und Send-Menü. Klicks über data-action (device.js).
 * Positionen als CSS-Variablen aus config.js.
 */
import { TRACK_TYPES, INPUTS, INPUT_MENU, AUTOMATION, PLUGIN_MENU, PLUGIN_WINDOW, SEND_MENU } from './config.js';
import { pluginLabel } from './state.js';
import { escapeHtml } from '../shared/components.js';

/**
 * @param {ReturnType<import('./state.js').createLogicState>} store
 * @param {{ type: string, input: number }} dialog  Zustand des Dialogs „Neue Spur“ (eigene Bedienung)
 */
export function createLogicScreens(store, dialog) {
  return {
    'new-track': {
      title: 'Neue Spur',
      render: (params) => {
        const type = params.type ?? dialog.type;
        const input = INPUTS[Number(params.inputIndex ?? dialog.input)] ?? INPUTS[0];
        return `<div class="lp-dialog lp-dialog--newtrack" role="dialog" aria-label="Neue Spur" data-control="lp-newtrack">
          <div class="lp-dialog__title">Spurtyp auswählen</div>
          <div class="lp-types">${TRACK_TYPES.map((t) => `<button type="button" class="sw-btn lp-type ${t.key === type ? 'is-active' : ''}" data-control="lp-newtrack-type-${t.key}" data-action="nt-type" data-type="${t.key}"><strong>${escapeHtml(t.label)}</strong><small>${escapeHtml(t.hint)}</small></button>`).join('')}</div>
          <div class="lp-nt-details">
            ${type === 'audio' ? `<label>Eingang</label><button type="button" class="sw-btn lp-select" data-control="lp-newtrack-input" data-action="nt-input">${escapeHtml(input)} ▾</button>` : '<label>Instrument</label><span class="lp-select is-static">Standard-Patch</span>'}
            <label>Ausgang</label><span class="lp-select is-static" data-control="lp-newtrack-output">Stereo Out</span>
            <label>Anzahl</label><span class="lp-select is-static">1</span>
          </div>
          <div class="lp-dialog__actions">
            <button type="button" class="sw-btn" data-control="lp-newtrack-cancel" data-action="nt-cancel">Abbrechen</button>
            <button type="button" class="sw-btn is-primary" data-control="lp-newtrack-create" data-action="nt-create" data-type="${type}" data-input="${escapeHtml(input)}">Erstellen</button>
          </div>
        </div>`;
      }
    },
    'plugin-menu': {
      title: 'Plugin-Menü',
      render: (params) => {
        const open = PLUGIN_MENU.categories.find((c) => c.key === params.open);
        const data = `data-strip="${escapeHtml(params.strip ?? 'track')}" data-slot="${escapeHtml(params.slot ?? 1)}"`;
        return `<div class="lp-menu lp-menu--plugins" role="menu" data-control="lp-plugin-menu">
          <button type="button" class="sw-btn lp-menu__item is-muted" data-control="lp-plugin-none" data-action="layer-close">Kein Plugin</button>
          ${PLUGIN_MENU.categories.map((c) => `<button type="button" class="sw-btn lp-menu__item ${c === open ? 'is-active' : ''}" role="menuitem" data-control="lp-plugin-cat-${c.key}" data-action="plugin-cat" data-cat="${c.key}" ${data}>${escapeHtml(c.label)} ▸</button>`).join('')}
        </div>
        ${open ? `<div class="lp-menu lp-menu--sub" role="menu" data-control="lp-plugin-submenu">${open.plugins.map((p) => `<button type="button" class="sw-btn lp-menu__item" role="menuitem" data-control="lp-plugin-${p.key}" data-action="plugin-pick" data-plugin="${p.key}" ${data}>${escapeHtml(p.label)}</button>`).join('')}</div>` : ''}`;
      }
    },
    'plugin-window': {
      title: 'Plugin-Fenster',
      render: (params) => {
        const controls = PLUGIN_WINDOW.controls[params.plugin] ?? PLUGIN_WINDOW.controls.default;
        const strip = store.strip(params.strip ?? 'track');
        return `<div class="lp-pwin" role="dialog" aria-label="${escapeHtml(pluginLabel(params.plugin))}" data-control="lp-plugin-window">
          <div class="lp-pwin__title"><span>${escapeHtml(strip?.name ?? '')} · ${escapeHtml(pluginLabel(params.plugin))}</span><button type="button" class="sw-btn lp-pwin__close" data-control="lp-plugin-close" data-action="layer-close" aria-label="Plugin-Fenster schließen">×</button></div>
          <div class="lp-pwin__body">${controls.map((name, i) => { const v = store.actions.pluginKnob(params.strip ?? 'track', params.plugin, i); return `<div class="lp-pwin__ctl"><span class="lp-knob lp-knob--big" data-control="lp-plugin-knob-${i + 1}" data-drag="plugin" data-strip="${escapeHtml(params.strip ?? 'track')}" data-plugin="${escapeHtml(params.plugin)}" data-index="${i}" data-value="${v}" role="slider" aria-label="${escapeHtml(name)}" aria-valuenow="${v}" style="--angle:${(v / 100 - 0.5) * 270}deg"></span><small>${escapeHtml(name)}</small><output class="lp-pwin__val">${v} %</output></div>`; }).join('')}</div>
          <p class="lp-pwin__note">Schematische Darstellung – Regler nach oben/unten ziehen.</p>
        </div>`;
      }
    },
    'input-menu': {
      title: 'Eingangs-Menü',
      render: (params) => {
        const t = store.track(params.track ?? store.get().selected);
        const item = (label, index) => `<button type="button" class="sw-btn lp-menu__item ${t?.input === label ? 'is-active' : ''}" role="menuitem" data-control="lp-input-${index}" data-action="input-pick" data-track="${t?.id ?? ''}" data-input="${escapeHtml(label)}">${escapeHtml(label)}</button>`;
        return `<div class="lp-menu lp-menu--inputs" role="menu" data-control="lp-input-menu">
          ${item(INPUT_MENU.none, 'none')}
          ${INPUTS.map((name, i) => item(name, i + 1)).join('')}
        </div>`;
      }
    },
    'auto-menu': {
      title: 'Automationsparameter',
      render: (params) => {
        const t = store.track(params.track ?? store.get().selected);
        return `<div class="lp-menu lp-menu--auto" role="menu" data-control="lp-auto-menu" style="top:calc(var(--lp-menu-h) + var(--lp-title-h) + var(--lp-cbar-h) + var(--lp-ttool-h) + var(--lp-ruler-h) + ${Math.max(0, store.get().tracks.findIndex((x) => x.id === t?.id))} * var(--lp-track-h))">
          ${AUTOMATION.parameters.map((p) => `<button type="button" class="sw-btn lp-menu__item ${t?.automation.parameter === p.key ? 'is-active' : ''}" role="menuitem" data-control="lp-auto-param-${p.key}" data-action="auto-param-pick" data-track="${t?.id ?? ''}" data-param="${p.key}">${escapeHtml(p.label)}</button>`).join('')}
        </div>`;
      }
    },
    'send-menu': {
      title: 'Send-Menü',
      render: (params) => `<div class="lp-menu lp-menu--sends" role="menu" data-control="lp-send-menu">
        <button type="button" class="sw-btn lp-menu__item is-muted" data-control="lp-send-none" data-action="layer-close">Kein Send</button>
        ${Array.from({ length: SEND_MENU.buses }, (_, i) => `<button type="button" class="sw-btn lp-menu__item" role="menuitem" data-control="lp-send-bus-${i + 1}" data-action="send-pick" data-bus="${i + 1}" data-strip="${escapeHtml(params.strip ?? 'track')}" data-slot="${escapeHtml(params.slot ?? 1)}">Bus › Bus ${i + 1}</button>`).join('')}
      </div>`
    }
  };
}
