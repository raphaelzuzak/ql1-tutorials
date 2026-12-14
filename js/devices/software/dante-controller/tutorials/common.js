/**
 * dante-controller/tutorials/common.js – Wiederkehrende Schrittfolgen.
 * Schritt-Felder (screenParams) siehe ../scenarios.js.
 */
import { step } from '../../shared/components.js';

export { step };

/**
 * Device View öffnen und ein Gerät wählen (3 Schritte). Danach ist der Device
 * View für `device` offen; `base` = Zustand, der in allen Schritten gilt.
 */
export function openDeviceViewFor(device, deviceName, base = {}) {
  return [
    step('Öffne den Device View über die Werkzeugleiste (im Original auch per Doppelklick auf den Gerätenamen).', 'dc-tool-device-view', null, { ...base }),
    step('Oben im Device View wählst du das Gerät. Öffne die Geräteauswahl.', 'dc-dv-device', null, { ...base, deviceView: 'ql1', dvTab: 'receive' }),
    step(`Tippe auf ${deviceName}.`, `dc-dv-device-opt-${device}`, null, { ...base, deviceView: 'ql1', dvTab: 'receive', dropdown: 'device' })
  ];
}
