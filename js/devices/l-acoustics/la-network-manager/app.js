/**
 * l-acoustics/la-network-manager/app.js – schematische Oberfläche von LA Network Manager.
 * Eigene Nachbildung ohne kopierte Logos/Icons. Masse aus config.js (CSS-Variablen).
 */
import { el, escapeHtml } from '../../software/shared/components.js';
import { LAYOUT, PRESETS, cssVariables } from './config.js';

const STYLESHEET = 'css/l-acoustics-lnm.css';
function ensureStylesheet() {
  if (document.querySelector(`link[href="${STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = STYLESHEET;
  document.head.append(link);
}

const fmt = (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)} dB`;

export function buildLnmApp(content, store) {
  ensureStylesheet();
  content.classList.add('lnm-root');
  Object.entries(cssVariables()).forEach(([k, v]) => content.style.setProperty(`--${k}`, `${v}px`));
  content.innerHTML = `
    <div class="lnm-title" data-control="lnm-title">LA Network Manager <span class="lnm-title__sub">schematisch</span></div>
    <div class="lnm-toolbar">
      <button type="button" class="lnm-btn lnm-online" data-control="lnm-go-online" data-action="online">Go Online</button>
      <span class="lnm-mode" data-control="lnm-mode">Offline</span>
      <span class="lnm-toolbar__hint">L-NET</span>
    </div>
    <div class="lnm-body">
      <aside class="lnm-units" data-control="lnm-unit-list">
        <div class="lnm-units__header">Units</div>
        <div class="lnm-units__rows"></div>
      </aside>
      <section class="lnm-workspace" data-control="lnm-workspace">
        <div class="lnm-cards"></div>
        <div class="lnm-groups" data-control="lnm-groups"></div>
      </section>
      <aside class="lnm-inspector" data-control="lnm-inspector"></aside>
    </div>
    <div class="lnm-status" data-control="lnm-status"></div>`;

  const rows = content.querySelector('.lnm-units__rows');
  const cards = content.querySelector('.lnm-cards');
  const groupsEl = content.querySelector('.lnm-groups');
  const inspector = content.querySelector('.lnm-inspector');
  const onlineBtn = content.querySelector('.lnm-online');
  const modeEl = content.querySelector('.lnm-mode');
  const status = content.querySelector('.lnm-status');
  LAYOUT.workspace.columns; // Spaltenzahl per CSS-Variable
  content.style.setProperty('--lnm-card-cols', String(LAYOUT.workspace.columns));

  content.addEventListener('click', (event) => {
    const node = event.target.closest('[data-action]');
    if (!node || !content.contains(node)) return;
    const a = store.actions;
    const d = node.dataset;
    switch (d.action) {
      case 'online': a.goOnline(); break;
      case 'select': a.select(d.unit); break;
      case 'select-group': a.selectGroup(d.group); break;
      case 'preset-menu': a.togglePresetMenu(); break;
      case 'preset-pick': a.loadPreset(d.preset); break;
      case 'unit-mute': a.toggleUnitMute(d.unit, Number(d.ch)); break;
      case 'unit-gain': a.changeUnitGain(d.unit, Number(d.dir)); break;
      case 'group-mute': a.toggleGroupMute(d.group); break;
      case 'group-gain': a.changeGroupGain(d.group, Number(d.dir)); break;
      default: break;
    }
  });

  function render() {
    const s = store.get();
    content.dataset.mode = s.mode;
    onlineBtn.textContent = s.mode === 'offline' ? 'Go Online' : 'Go Offline';
    onlineBtn.classList.toggle('is-online', s.mode === 'online');
    modeEl.textContent = s.mode === 'online' ? 'Online' : s.mode === 'scanning' ? 'Suche …' : 'Offline';
    status.textContent = s.message;

    rows.innerHTML = s.units.map((u) => `<button type="button" class="lnm-unit-row${s.selected === u.id ? ' is-selected' : ''}" data-control="lnm-unit-${u.id}" data-action="select" data-unit="${u.id}">
        <span class="lnm-dot ${u.found ? 'is-found' : ''}"></span>
        <span class="lnm-unit-row__name">${escapeHtml(u.name)}</span>
        <span class="lnm-unit-row__meta">${escapeHtml(u.type)} · ${escapeHtml(u.ip)}</span>
        <span class="lnm-unit-row__state">${u.found ? 'online' : 'nicht verbunden'}</span>
      </button>`).join('');

    cards.innerHTML = s.units.map((u) => `<button type="button" class="lnm-card${s.selected === u.id ? ' is-selected' : ''}${u.found ? ' is-online' : ''}" data-control="lnm-card-${u.id}" data-action="select" data-unit="${u.id}">
        <span class="lnm-card__name">${escapeHtml(u.name)}</span>
        <span class="lnm-card__type">${escapeHtml(u.type)} · ${escapeHtml(u.ip)}</span>
        <span class="lnm-card__preset">${escapeHtml(u.preset)}</span>
        <span class="lnm-card__outs">${u.muted.map((m, i) => `<span class="lnm-out${m ? ' is-muted' : ''}">${i + 1}</span>`).join('')}</span>
        <span class="lnm-card__gain">Gain ${fmt(u.gain)}</span>
      </button>`).join('');

    groupsEl.innerHTML = s.groups.map((g) => `<div class="lnm-group${s.selectedGroup === g.id ? ' is-selected' : ''}" data-control="lnm-group-${g.id}">
        <button type="button" class="lnm-group__name" data-action="select-group" data-group="${g.id}">${escapeHtml(g.name)}</button>
        <button type="button" class="lnm-btn lnm-group__mute${g.muted ? ' is-muted' : ''}" data-control="lnm-group-${g.id}-mute" data-action="group-mute" data-group="${g.id}">${g.muted ? 'MUTED' : 'MUTE'}</button>
        <span class="lnm-gain">
          <button type="button" class="lnm-btn" data-control="lnm-group-${g.id}-gain-down" data-action="group-gain" data-group="${g.id}" data-dir="-1">−</button>
          <span class="lnm-gain__value" data-control="lnm-group-${g.id}-gain">${fmt(g.gain)}</span>
          <button type="button" class="lnm-btn" data-control="lnm-group-${g.id}-gain-up" data-action="group-gain" data-group="${g.id}" data-dir="1">+</button>
        </span>
      </div>`).join('');

    const unit = s.units.find((u) => u.id === s.selected);
    if (!unit) {
      inspector.innerHTML = `<div class="lnm-inspector__empty">Kein Gerät gewählt.<br>Wähle ein Gerät in der Liste oder im Workspace.</div>`;
    } else {
      inspector.innerHTML = `<div class="lnm-inspector__title">${escapeHtml(unit.name)}</div>
        <div class="lnm-inspector__meta">${escapeHtml(unit.type)} · ${escapeHtml(unit.ip)} · ${unit.found ? 'online' : 'offline (virtuell)'}</div>
        <div class="lnm-field">
          <span class="lnm-field__label">Preset</span>
          <button type="button" class="lnm-btn lnm-preset" data-control="lnm-preset-select" data-action="preset-menu">${escapeHtml(unit.preset)} ▾</button>
          ${s.presetMenu ? `<div class="lnm-preset-menu" data-control="lnm-preset-menu">${PRESETS.map((p) => `<button type="button" class="lnm-btn lnm-preset-menu__item" data-control="lnm-preset-${p.slice(0, 3)}" data-action="preset-pick" data-preset="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('')}</div>` : ''}
        </div>
        <div class="lnm-field lnm-field--col">
          <span class="lnm-field__label">Mute Outputs</span>
          <span class="lnm-mutes">${unit.muted.map((m, i) => `<button type="button" class="lnm-btn lnm-mute${m ? ' is-muted' : ''}" data-control="lnm-mute-${unit.id}-${i + 1}" data-action="unit-mute" data-unit="${unit.id}" data-ch="${i}">${i + 1}</button>`).join('')}</span>
        </div>
        <div class="lnm-field">
          <span class="lnm-field__label">Gain</span>
          <span class="lnm-gain">
            <button type="button" class="lnm-btn" data-control="lnm-gain-down" data-action="unit-gain" data-unit="${unit.id}" data-dir="-1">−</button>
            <span class="lnm-gain__value" data-control="lnm-gain-value">${fmt(unit.gain)}</span>
            <button type="button" class="lnm-btn" data-control="lnm-gain-up" data-action="unit-gain" data-unit="${unit.id}" data-dir="1">+</button>
          </span>
        </div>`;
    }
  }
  return { render };
}
