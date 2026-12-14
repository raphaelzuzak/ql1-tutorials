/**
 * fixtures/info.js – DMX-Kasten: aktueller Modus mit belegten Kanälen und
 * Tabelle der DMX-Modi (model.dmxModes).
 */
import { el, place } from '../../dom.js';
import { FIXTURE_LAYOUT, INFO_BOX, INFO_CAPTION, DMX } from './config.js';

const pad = (value) => String(value).padStart(DMX.addressDigits, '0');

export function buildInfo(parent, model) {
  const L = FIXTURE_LAYOUT.info;
  const box = el('section', 'fx-info');
  place(box, L.x, L.y, L.width, L.height);
  box.style.borderRadius = `${L.radius}px`;
  box.dataset.control = `${model.prefix}-info`;
  box.style.fontSize = `${INFO_BOX.fontSize}px`;

  const title = el('h3', 'fx-caption', INFO_CAPTION);
  title.style.cssText = `left:${INFO_BOX.inset}px;top:${INFO_BOX.inset / 2}px;height:${INFO_BOX.titleHeight}px;line-height:${INFO_BOX.titleHeight}px;font-size:${FIXTURE_LAYOUT.caption.fontSize}px`;
  const summary = el('div', 'fx-info__summary');
  summary.dataset.control = `${model.prefix}-info-current`;
  place(summary, INFO_BOX.inset, INFO_BOX.titleHeight, L.width - INFO_BOX.inset * 2, INFO_BOX.summaryHeight);
  summary.style.lineHeight = `${INFO_BOX.summaryHeight}px`;

  const table = el('div', 'fx-info__table');
  place(table, INFO_BOX.inset, INFO_BOX.titleHeight + INFO_BOX.summaryHeight, L.width - INFO_BOX.inset * 2);
  const header = el('div', 'fx-info__row fx-info__row--head');
  INFO_BOX.columns.forEach((col) => { const cell = el('span', `fx-info__cell fx-info__cell--${col.key}`, col.title); cell.style.width = `${col.width * 100}%`; header.append(cell); });
  table.append(header);
  const rows = model.dmxModes.slice(0, INFO_BOX.maxRows).map((mode) => {
    const row = el('div', 'fx-info__row');
    row.dataset.mode = mode.id;
    row.dataset.control = `${model.prefix}-info-mode-${mode.id}`;
    INFO_BOX.columns.forEach((col) => {
      const cell = el('span', `fx-info__cell fx-info__cell--${col.key}`, String(mode[col.key] ?? ''));
      cell.style.width = `${col.width * 100}%`;
      row.append(cell);
    });
    table.append(row);
    return row;
  });
  box.append(title, summary, table);
  parent.append(box);

  /** @param {Object} values  Menüwerte (address, …) */
  function update(values) {
    const active = model.activeMode(values);
    rows.forEach((row) => row.classList.toggle('is-active', Boolean(active) && row.dataset.mode === active.id));
    if (!active) {
      summary.textContent = model.info?.noDmx ?? 'Kein DMX-Modus aktiv (Standalone).';
      return;
    }
    const channels = model.channelCount(values);
    const first = Number(values.address);
    summary.textContent = `Aktuell: ${active.label} · ${channels} Kanäle · Adresse ${pad(first)} belegt ${pad(first)}–${pad(Math.min(first + channels - 1, DMX.maxAddress))}`;
  }
  return { box, update };
}
