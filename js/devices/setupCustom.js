/**
 * devices/setupCustom.js – „Eigenes Setup“ in der Geräteauswahl: 2–3 Geräte von Hand
 * wählen und nebeneinander öffnen (#setup=a+b+c). Passende Setups aus connections.js
 * werden dabei automatisch erkannt (parseSetupHash). Nur Geräte, die als Fläche
 * funktionieren (isPaneDevice), stehen zur Wahl; „bald verfügbare“ Setups zeigt die Suche.
 */
import { SETUP_LIMITS, endpointLabel, isPaneDevice, setupHash } from './connections.js';
import { DEVICES } from './config.js';
import { SETUP_TEXT } from './setupConfig.js';
import { el } from '../dom.js';

/**
 * @param {{ query: string, activeId: string, onOpen: (hash: string) => void }} options
 * @returns {HTMLElement|null}
 */
export function renderCustomSetupSection({ query, activeId, onOpen }) {
  if (String(query ?? '').trim()) return null;
  const candidates = DEVICES.filter((device) => isPaneDevice(device.id));
  if (candidates.length < SETUP_LIMITS.minPanes) return null;

  const section = el('details', 'device-picker__group device-picker__group--custom');
  section.dataset.control = 'setup-custom';
  section.append(el('summary', 'device-picker__group-title', SETUP_TEXT.customTitle));
  const hint = el('p', 'device-picker__custom-hint', SETUP_TEXT.customHint);
  const chips = el('div', 'device-picker__custom-chips');
  const open = el('button', 'device-picker__custom-open', SETUP_TEXT.customOpen);
  open.type = 'button';
  open.disabled = true;
  const picked = new Set(candidates.some((device) => device.id === activeId) ? [activeId] : []);

  const refresh = () => {
    const full = picked.size >= SETUP_LIMITS.maxPanes;
    chips.querySelectorAll('button').forEach((button) => {
      const on = picked.has(button.dataset.device);
      button.classList.toggle('is-picked', on);
      button.setAttribute('aria-pressed', String(on));
      button.disabled = full && !on;
    });
    open.disabled = picked.size < SETUP_LIMITS.minPanes;
  };
  candidates.forEach((device) => {
    const chip = el('button', 'device-picker__custom-chip', endpointLabel(device.id));
    chip.type = 'button';
    chip.dataset.device = device.id;
    chip.addEventListener('click', () => {
      if (picked.has(device.id)) picked.delete(device.id); else picked.add(device.id);
      refresh();
    });
    chips.append(chip);
  });
  open.addEventListener('click', () => onOpen('#' + setupHash([...picked])));
  section.append(hint, chips, open);
  refresh();
  return section;
}
