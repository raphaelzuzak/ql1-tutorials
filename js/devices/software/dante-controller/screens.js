/**
 * dante-controller/screens.js – Fenster-Ebene: Menü „File“, Dialog „Save
 * Preset“ und Dialog „Kanal umbenennen“. Jedes Fenster wird als HTML gezeichnet;
 * Klicks laufen über data-action (app.js → device.js). Positionen/Größen als
 * CSS-Variablen aus config.js (FILE_MENU, DIALOG).
 */
import { FILE_MENU, DIALOG } from './config.js';
import { pad } from './state.js';
import { escapeHtml } from '../shared/components.js';

/**
 * @param {ReturnType<import('./state.js').createDanteState>} store
 * @returns {Record<string, { title: string, render: (params: Object) => string }>}
 */
export function createDanteScreens(store) {
  return {
    'file-menu': {
      title: 'Menü File',
      render: () => `<div class="dc-popup-menu" role="menu" data-control="dc-file-menu">
        ${FILE_MENU.items.map((item) => `<button type="button" class="sw-btn dc-popup-menu__item" role="menuitem" data-control="dc-file-${item.key}" data-action="file-${item.key}">${escapeHtml(item.label)}</button>`).join('')}
      </div>`
    },
    'preset-dialog': {
      title: 'Save Preset',
      render: (params) => `<div class="dc-dialog dc-dialog--preset" role="dialog" aria-label="Save Preset" data-control="dc-preset-dialog">
        <div class="dc-dialog__title">Save Preset</div>
        <div class="dc-dialog__body">
          <label class="dc-dialog__label">Dateiname</label>
          <input class="dc-input dc-preset-input" type="text" value="${escapeHtml(params.file ?? DIALOG.preset.defaultFile)}" data-control="dc-preset-name" aria-label="Dateiname des Presets">
          <p class="dc-dialog__hint">Gespeichert werden Abos (Routing), Kanal- und Gerätenamen sowie Sample Rate und Latenz aller Geräte.</p>
        </div>
        <div class="dc-dialog__actions">
          <button type="button" class="sw-btn" data-control="dc-preset-cancel" data-action="preset-cancel">Cancel</button>
          <button type="button" class="sw-btn is-primary" data-control="dc-preset-save" data-action="preset-save" data-default>Save</button>
        </div>
      </div>`
    },
    'rename-dialog': {
      title: 'Kanal umbenennen',
      render: (params) => {
        const device = store.get().devices[params.device];
        const channel = Number(params.channel);
        const current = device?.txLabels[channel - 1] ?? '';
        return `<div class="dc-dialog dc-dialog--rename" role="dialog" aria-label="Kanal umbenennen" data-control="dc-rename-dialog">
          <div class="dc-dialog__title">${escapeHtml(device?.name ?? '')} · Transmit ${pad(channel)}</div>
          <div class="dc-dialog__body">
            <label class="dc-dialog__label">Neuer Channel Label</label>
            <input class="dc-input dc-rename-input" type="text" value="${escapeHtml(params.suggestion || current)}" data-control="dc-rename-input" data-device="${escapeHtml(params.device)}" data-channel="${channel}" aria-label="Neuer Kanalname">
          </div>
          <div class="dc-dialog__actions">
            <button type="button" class="sw-btn" data-control="dc-rename-cancel" data-action="rename-cancel">Cancel</button>
            <button type="button" class="sw-btn is-primary" data-control="dc-rename-ok" data-action="rename-ok" data-default>OK</button>
          </div>
        </div>`;
      }
    }
  };
}
