/**
 * devices/setupPicker.js – Abschnitt „Setups (mehrere Geräte)“ in der Geräteauswahl.
 *
 * Ohne Suche: Setups mit dem aktuellen Gerät („Passt zu …“), sonst alle
 * verfügbaren. Mit Suche: alle passenden Setups (Name, Geräte, Stichwörter),
 * auch „bald verfügbare“ (grau). Ein Klick öffnet #setup=<id>.
 */
import { CONNECTIONS, connectionStatus, endpointLabel, linkType, requirementsFor, setupHash } from './connections.js';
import { DEVICES } from './config.js';
import { SETUP_TEXT } from './setupConfig.js';
import { textMatchesQuery } from './catalog.js';
import { el } from '../dom.js';

/** Höchstens so viele Setups ohne Suchtext. */
const MAX_WITHOUT_QUERY = 4;

const categoriesOf = (conn) => conn.devices.map((id) => DEVICES.find((device) => device.id === id)?.category).filter(Boolean);

/**
 * @param {{ query: string, categoryId: string, allId: string, activeId: string, onOpen: (hash: string) => void }} options
 * @returns {HTMLElement|null}
 */
export function renderSetupSection({ query, categoryId, allId, activeId, onOpen }) {
  const hasQuery = Boolean(String(query ?? '').trim());
  let setups = CONNECTIONS.filter((conn) => categoryId === allId || categoriesOf(conn).includes(categoryId));
  let title = SETUP_TEXT.pickerSetupsTitle;
  if (hasQuery) {
    setups = setups.filter((conn) => textMatchesQuery([conn.label, conn.description, ...conn.devices.map(endpointLabel), ...(conn.keywords ?? [])], query));
  } else {
    const withActive = setups.filter((conn) => conn.devices.includes(activeId));
    if (withActive.length) {
      setups = withActive;
      title = SETUP_TEXT.pickerFitsLabel + ' ' + endpointLabel(activeId);
    } else {
      setups = setups.filter((conn) => connectionStatus(conn) === 'live');
    }
    setups = setups.slice(0, MAX_WITHOUT_QUERY);
  }
  if (!setups.length) return null;
  // Verfügbare zuerst.
  setups.sort((a, b) => Number(connectionStatus(b) === 'live') - Number(connectionStatus(a) === 'live'));

  const section = el('section', 'device-picker__group device-picker__group--setups');
  section.append(el('h3', 'device-picker__group-title', title));
  const list = el('div', 'device-picker__list');
  setups.forEach((conn) => {
    const live = connectionStatus(conn) === 'live';
    const button = el('button', 'device-picker__device device-picker__setup');
    button.type = 'button';
    button.dataset.setup = conn.id;
    button.dataset.control = 'setup-' + conn.id;
    button.classList.toggle('is-soon', !live);
    const name = el('span', 'device-picker__device-label', conn.label);
    if (!live) name.append(el('span', 'device-picker__badge', SETUP_TEXT.pickerSoonText));
    const types = [...new Set((conn.links ?? []).map((link) => linkType(link.type).short))].join(' · ');
    const reqs = requirementsFor(conn).map((req) => req.short).join(', ');
    const meta = [types, reqs ? SETUP_TEXT.requiresLabel + ': ' + reqs : ''].filter(Boolean).join(' · ');
    button.append(name);
    if (meta) button.append(el('span', 'device-picker__device-meta', meta));
    if (live) button.addEventListener('click', () => onOpen('#' + setupHash(conn.id)));
    else {
      button.disabled = true;
      button.setAttribute('aria-disabled', 'true');
      button.title = conn.waitingFor ? 'Wartet auf: ' + conn.waitingFor : SETUP_TEXT.unavailableTitle;
    }
    list.append(button);
  });
  section.append(list);
  return section;
}
