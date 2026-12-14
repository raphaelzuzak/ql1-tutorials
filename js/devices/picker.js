/**
 * devices/picker.js – Geräteauswahl mit Suche und Kategorien.
 *
 * Kompakter Knopf im Header öffnet ein Panel: Suchfeld, Bereichs-Tabs
 * (Audio / Licht / Video), Untergruppen, Geräteliste. Eine Auswahl setzt
 * denselben Hash wie der frühere Geräte-Schalter (device.linkHash).
 *
 * Tastatur: Esc schließt, Pfeiltasten blättern durch die Geräteliste,
 * Enter im Suchfeld öffnet den besten Treffer, Tab bewegt sich durch
 * Suchfeld, Tabs und Einträge. Geräte mit status 'soon' sind grau und
 * nicht wählbar. Die erneute Auswahl des aktuellen Geräts behält die Ansicht.
 */
import { DEVICES } from './config.js';
import { CATEGORIES, PICKER } from './categories.js';
import { countBySubcategory, deviceMetaLine, findCategory, groupDevices, hashForSelection, resolveDeviceMeta } from './catalog.js';
import { el } from '../dom.js';
import { renderSetupSection } from './setupPicker.js';
import { renderCustomSetupSection } from './setupCustom.js';

const HOST_ID = 'device-picker-host';
const ROOT_ID = 'device-switch';
const PANEL_ID = 'device-picker-panel';
const SEARCH_ID = 'device-picker-search';

/** Maße aus PICKER als CSS-Variablen; css/devices.css wertet sie aus. */
export function applyPickerVariables() {
  const root = document.documentElement.style;
  root.setProperty('--device-picker-min-width', `${PICKER.panelMinWidthPx}px`);
  root.setProperty('--device-picker-max-width', `${PICKER.panelMaxWidthPx}px`);
  root.setProperty('--device-picker-max-height', `${PICKER.panelMaxHeightVh}vh`);
  root.setProperty('--device-picker-offset', `${PICKER.panelOffsetPx}px`);
  root.setProperty('--device-picker-z', String(PICKER.zIndex));
  root.setProperty('--device-picker-chip-height', `${PICKER.chipMinHeightPx}px`);
  root.setProperty('--device-picker-item-height', `${PICKER.itemMinHeightPx}px`);
  root.setProperty('--device-picker-radius', `${PICKER.radiusPx}px`);
}

function findHost(header) {
  return document.getElementById(HOST_ID)
    ?? header.querySelector('#view-switch')
    ?? header;
}

/**
 * @param {HTMLElement} header
 * @returns {{ setActive: (id: string) => void, open: () => void, close: () => void, root: HTMLElement }}
 */
export function createDevicePicker(header) {
  applyPickerVariables();

  const root = el('div', 'device-picker');
  root.id = ROOT_ID;
  root.dataset.control = 'device-picker';

  const trigger = el('button', 'device-picker__trigger');
  trigger.type = 'button';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-controls', PANEL_ID);
  const kicker = el('span', 'device-picker__kicker', PICKER.triggerKicker);
  const triggerLabel = el('span', 'device-picker__current', '');
  const chevron = el('span', 'device-picker__chevron', '▾');
  chevron.setAttribute('aria-hidden', 'true');
  trigger.append(kicker, triggerLabel, chevron);

  const panel = el('div', 'device-picker__panel');
  panel.id = PANEL_ID;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', PICKER.panelTitle);
  panel.hidden = true;

  const toolbar = el('div', 'device-picker__toolbar');
  const title = el('h2', 'device-picker__title', PICKER.panelTitle);
  title.id = 'device-picker-title';
  panel.setAttribute('aria-labelledby', 'device-picker-title');
  const closeBtn = el('button', 'device-picker__close', '×');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', PICKER.closeLabel);
  toolbar.append(title, closeBtn);

  const searchWrap = el('div', 'device-picker__search');
  const searchLabel = el('label', 'device-picker__sr', PICKER.searchLabel);
  searchLabel.htmlFor = SEARCH_ID;
  const search = el('input', 'device-picker__input');
  search.id = SEARCH_ID;
  search.type = 'search';
  search.placeholder = PICKER.searchPlaceholder;
  search.autocomplete = 'off';
  search.spellcheck = false;
  search.setAttribute('enterkeyhint', 'search');
  searchWrap.append(searchLabel, search);

  const tabs = el('div', 'device-picker__tabs');
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', 'Bereiche');
  const tabButtons = new Map();
  const tabDefs = [{ id: PICKER.allId, label: PICKER.allLabel }, ...CATEGORIES];
  tabDefs.forEach((entry, index) => {
    const tab = el('button', 'device-picker__tab', entry.label);
    tab.type = 'button';
    tab.setAttribute('role', 'tab');
    tab.dataset.category = entry.id;
    tab.tabIndex = index === 0 ? 0 : -1;
    tabButtons.set(entry.id, tab);
    tabs.append(tab);
  });

  // Unterbereichs-Leiste: erscheint, sobald ein Bereich gewählt ist (Alle + Unterkategorien des Bereichs).
  const subtabs = el('div', 'device-picker__subtabs');
  subtabs.setAttribute('role', 'group');
  subtabs.setAttribute('aria-label', PICKER.subcategoriesLabel);
  subtabs.hidden = true;

  const results = el('div', 'device-picker__results');
  results.setAttribute('role', 'listbox');
  results.setAttribute('aria-label', 'Geräte');

  panel.append(toolbar, searchWrap, tabs, subtabs, results);
  root.append(trigger, panel);

  const host = findHost(header);
  if (host.id === HOST_ID) host.append(root);
  else if (host.id === 'view-switch') host.before(root);
  else header.append(root);

  let activeId = DEVICES[0]?.id ?? '';
  let categoryId = PICKER.allId;
  let subcategoryId = PICKER.allId;
  let query = '';
  let open = false;
  let itemNodes = [];
  /** Beschriftung, wenn kein einzelnes Gerät aktiv ist (Setup-Ansicht mit mehreren Geräten). */
  let activeLabel = null;

  function currentDevice() {
    return DEVICES.find((device) => device.id === activeId) ?? DEVICES[0];
  }

  function updateTrigger() {
    const device = currentDevice();
    const label = activeLabel ?? device?.label ?? PICKER.triggerKicker;
    triggerLabel.textContent = label;
    trigger.setAttribute('aria-label', `${PICKER.triggerKicker}: ${label}`);
  }

  /** Baut die Unterbereichs-Leiste des gewählten Bereichs neu (mit Zählern aus der aktuellen Suche). */
  function renderSubtabs() {
    const top = categoryId === PICKER.allId ? null : findCategory(categoryId);
    subtabs.hidden = !top;
    subtabs.replaceChildren();
    if (!top) return;
    const counts = countBySubcategory(DEVICES, top.id, query);
    const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
    [{ id: PICKER.allId, label: PICKER.allLabel, count: total }, ...top.subcategories.map((sub) => ({ ...sub, count: counts.get(sub.id) ?? 0 }))]
      .forEach((entry) => {
        const chip = el('button', 'device-picker__subtab');
        chip.type = 'button';
        chip.dataset.subcategory = entry.id;
        const selected = entry.id === subcategoryId;
        chip.classList.toggle('is-active', selected);
        chip.classList.toggle('is-empty', entry.count === 0);
        chip.setAttribute('aria-pressed', String(selected));
        chip.append(el('span', '', entry.label), el('span', 'device-picker__subtab-count', String(entry.count)));
        chip.addEventListener('click', () => {
          subcategoryId = entry.id;
          renderResults();
        });
        subtabs.append(chip);
      });
  }

  function setCategory(id) {
    categoryId = id;
    subcategoryId = PICKER.allId;
    tabButtons.forEach((tab, tabId) => {
      const selected = tabId === categoryId;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
  }

  function renderResults() {
    renderSubtabs();
    const groups = groupDevices(DEVICES, { categoryId, subcategoryId, query });
    results.replaceChildren();
    itemNodes = [];

    // Setups (mehrere Geräte, js/devices/setupPicker.js) über den Einzelgeräten.
    const setupSection = renderSetupSection({
      query, categoryId, allId: PICKER.allId, activeId,
      onOpen: (hash) => { close(); if (location.hash !== hash) location.hash = hash; }
    });
    if (setupSection) results.append(setupSection);
    const customSection = renderCustomSetupSection({ query, activeId, onOpen: (hash) => { close(); if (location.hash !== hash) location.hash = hash; } });
    if (customSection) results.append(customSection);

    const hasItems = groups.some((group) => group.items.length);
    const hasQuery = Boolean(String(query ?? '').trim());
    // "Keine Geräte gefunden" nur, wenn eine Suche nichts ergibt
    // (leere Bereiche zeigen weiterhin ihre Unterkategorien mit emptyText).
    if (!hasItems && !setupSection && (hasQuery || groups.length === 0)) {
      const empty = el('div', 'device-picker__empty device-picker__empty--none', PICKER.noResultsText);
      results.append(empty);
      return;
    }

    const showTopHeading = categoryId === PICKER.allId || groups.some((group) => group.top.id !== categoryId);
    groups.forEach((group) => {
      const section = el('section', 'device-picker__group');
      const heading = el('h3', 'device-picker__group-title');
      heading.textContent = showTopHeading && group.top.label
        ? `${group.top.label} · ${group.sub.label}`
        : group.sub.label;
      section.append(heading);

      if (group.items.length === 0) {
        section.append(el('div', 'device-picker__empty', PICKER.emptyText));
      } else {
        const list = el('div', 'device-picker__list');
        group.items.forEach(({ device, meta, placement, score }) => {
          const button = el('button', 'device-picker__device');
          button.type = 'button';
          button.setAttribute('role', 'option');
          button.dataset.device = device.id;
          button.dataset.control = `device-${device.id}`;
          if (placement?.linkHash) button.dataset.linkHash = placement.linkHash;
          if (score) button.dataset.score = String(score);
          const selected = device.id === activeId && !placement?.linkHash;
          const soon = Boolean(meta.soon);
          button.classList.toggle('is-active', selected);
          button.classList.toggle('is-soon', soon);
          button.setAttribute('aria-selected', String(selected));
          if (soon) {
            button.setAttribute('aria-disabled', 'true');
            button.disabled = true;
          }
          const name = el('span', 'device-picker__device-label', device.label);
          if (placement?.note) name.append(el('span', 'device-picker__device-note', placement.note));
          if (soon) name.append(el('span', 'device-picker__badge', PICKER.soonText));
          else if (selected) name.append(el('span', 'device-picker__badge is-current', PICKER.currentText));
          const line = deviceMetaLine({
            ...meta,
            categoryLabel: placement?.categoryLabel ?? meta.categoryLabel,
            subcategoryLabel: placement?.subcategoryLabel ?? meta.subcategoryLabel
          });
          button.append(name);
          if (line) button.append(el('span', 'device-picker__device-meta', line));
          if (!soon) button.addEventListener('click', () => selectDevice(device, placement));
          list.append(button);
          if (!soon) itemNodes.push(button);
        });
        section.append(list);
      }
      results.append(section);
    });
    // Bei Suchtext ist der beste Treffer vorgewählt (Enter öffnet ihn),
    // unabhängig von der Reihenfolge der Gruppen in der Liste.
    if (hasQuery && itemNodes.length) {
      itemNodes.sort((a, b) => Number(b.dataset.score || 0) - Number(a.dataset.score || 0));
      itemNodes[0].classList.add('is-best');
    }
  }

  function focusItem(index) {
    if (!itemNodes.length) return;
    const next = (index + itemNodes.length) % itemNodes.length;
    itemNodes[next].focus();
  }

  function selectDevice(device, placement) {
    const meta = resolveDeviceMeta(device);
    if (meta.soon) return;
    close();
    const target = hashForSelection(device, placement);
    const hash = location.hash.replace('#', '');
    // Schon auf diesem Gerät und kein eigenes Ziel der Einordnung: Ansicht behalten
    // (QL1 bleibt auf Rückseite/StageMix, statt auf #front zu springen).
    if (device.id === activeId && placement?.linkHash === undefined) return;
    if (hash !== target) location.hash = target;
  }

  function onDocumentPointer(event) {
    if (!open) return;
    if (root.contains(event.target)) return;
    close();
  }

  function onDocumentKey(event) {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      trigger.focus();
      return;
    }
    if (event.key === 'Enter' && event.target === search) {
      event.preventDefault();
      itemNodes[0]?.click();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (!panel.contains(target) && target !== trigger) return;
    if (target === search && event.key !== 'ArrowDown') return;

    event.preventDefault();
    if (!itemNodes.length) return;
    const current = itemNodes.indexOf(document.activeElement);
    if (event.key === 'Home') focusItem(0);
    else if (event.key === 'End') focusItem(itemNodes.length - 1);
    else if (event.key === 'ArrowDown') focusItem(current < 0 ? 0 : current + 1);
    else if (event.key === 'ArrowUp') focusItem(current < 0 ? itemNodes.length - 1 : current - 1);
  }

  function onTabsKey(event) {
    const keys = { ArrowLeft: -1, ArrowRight: 1, Home: 'start', End: 'end' };
    const move = keys[event.key];
    if (move == null) return;
    event.preventDefault();
    const ids = [...tabButtons.keys()];
    const current = ids.indexOf(categoryId);
    let next = 0;
    if (move === 'start') next = 0;
    else if (move === 'end') next = ids.length - 1;
    else next = (current + move + ids.length) % ids.length;
    const id = ids[next];
    setCategory(id);
    renderResults();
    tabButtons.get(id)?.focus();
  }

  function openPanel() {
    if (open) return;
    open = true;
    panel.hidden = false;
    root.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    renderResults();
    search.focus();
    search.select();
    document.addEventListener('pointerdown', onDocumentPointer);
    document.addEventListener('keydown', onDocumentKey);
  }

  function close() {
    if (!open) return;
    open = false;
    panel.hidden = true;
    root.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', onDocumentPointer);
    document.removeEventListener('keydown', onDocumentKey);
  }

  trigger.addEventListener('click', () => (open ? close() : openPanel()));
  closeBtn.addEventListener('click', () => {
    close();
    trigger.focus();
  });
  search.addEventListener('input', () => {
    query = search.value;
    renderResults();
  });
  tabs.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-category]');
    if (!tab) return;
    setCategory(tab.dataset.category);
    renderResults();
  });
  tabs.addEventListener('keydown', onTabsKey);

  setCategory(PICKER.allId);
  updateTrigger();
  renderResults();

  return {
    root,
    open: openPanel,
    close,
    setActive(id, label = null) {
      activeId = id;
      activeLabel = label;
      updateTrigger();
      if (open) renderResults();
    }
  };
}
