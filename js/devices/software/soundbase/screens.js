/**
 * soundbase/screens.js – Fenster-Ebene: Dialog „Add device“.
 */
import { MODELS, SPECTRUM } from './config.js';
import { escapeHtml } from '../shared/components.js';

export function createSoundbaseScreens(dialog) {
  return {
    'add-dialog': {
      title: 'Add device',
      render: (params) => {
        const chosen = params.model ?? dialog.model;
        return `<div class="sb-dialog" role="dialog" aria-label="Add device" data-control="sb-add-dialog">
          <div class="sb-dialog__title">Gerät hinzufügen</div>
          <div class="sb-dialog__body">${MODELS.map((m) => `<button type="button" class="sw-btn sb-model ${m.key === chosen ? 'is-active' : ''}" data-control="sb-add-model-${m.key}" data-action="add-model" data-model="${m.key}"><strong>${escapeHtml(m.label)}</strong><small>${m.channels} Kanäle · Band ${escapeHtml(SPECTRUM.bands[m.band])}</small></button>`).join('')}</div>
          <div class="sb-dialog__actions"><button type="button" class="sw-btn" data-control="sb-add-cancel" data-action="layer-close">Abbrechen</button>
          <button type="button" class="sw-btn is-primary" data-control="sb-add-confirm" data-action="add-confirm" data-model="${chosen ?? ''}" ${chosen ? '' : 'disabled'}>Hinzufügen</button></div>
        </div>`;
      }
    }
  };
}
