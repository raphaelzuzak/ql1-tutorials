/**
 * davinci-resolve/app.js – Aufbau und Bedienung der DaVinci-Resolve-Oberfläche.
 *
 * Menüleiste und Seitenumschalter werden einmal gebaut; der Arbeitsbereich
 * der aktiven Seite (Edit, Color, Deliver, Info-Seiten) wird neu gezeichnet,
 * wenn sich sein Inhalt ändert. Laufende Dinge (Playhead, Timecode,
 * Render-Fortschritt) werden nur aktualisiert. Klicks laufen über data-action,
 * Ziehen (Farbräder, Regler, Playhead) über data-drag.
 */
import {
  CSS_VARS, PAGES, PAGE_INFO, MENUS, TIMELINE, TRACKS, BINS, MEDIA_CLIPS, TOOLS, TIMELINE_ACTIONS,
  INSPECTOR_TABS, WHEELS, WHEEL_VALUES, NODES, COLOR_PALETTE, SCOPES, RENDER_PRESETS, FORMATS, CODECS,
  RESOLUTIONS, RENDER
} from './config.js';
import { timecode } from './state.js';
import { applyCssVars, escapeHtml } from '../shared/components.js';

function h(tag, className = '', attrs = {}, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([key, value]) => { if (value !== undefined && value !== null) node.setAttribute(key, value); });
  if (text !== undefined) node.textContent = text;
  return node;
}
const attr = (value) => escapeHtml(String(value));
const pageLabel = (key) => PAGES.find((p) => p.key === key)?.label ?? key;
const presetLabel = (key) => RENDER_PRESETS.find((p) => p.key === key)?.label ?? key;
const fmt = (v) => v.toFixed(WHEEL_VALUES.decimals);

/** Bild unter dem Playhead (oberste Videospur zuerst). */
function clipAtPlayhead(state) {
  const order = ['v2', 'v1'];
  for (const track of order) {
    const hit = state.clips.find((c) => c.track === track && state.playhead >= c.start && state.playhead < c.start + c.length);
    if (hit) return hit;
  }
  return null;
}

/** Stilisierter Viewer-Inhalt (Farbstimmung aus der Color-Seite). */
function pictureFilter(wheels) {
  const w = wheels ?? { lift: 0, gamma: 0, gain: 0, offset: 0 };
  const brightness = 1 + w.offset * 0.6 + w.gamma * 0.35 + w.gain * 0.25 + w.lift * 0.1;
  const contrast = 1 + w.gain * 0.3 - w.lift * 0.3;
  return `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)})`;
}

function sceneSvg(scene, clip) {
  if (scene === 'title') {
    const label = attr((clip?.name ?? 'Imagefilm').replace(/^Titel\s*/, '').replace(/[„“"]/g, ''));
    return `<svg class="dr-picture__svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><radialGradient id="dr-tg" cx="50%" cy="45%" r="65%"><stop offset="0%" stop-color="#2c241c"/><stop offset="100%" stop-color="#0d0d0f"/></radialGradient></defs>
      <rect width="320" height="180" fill="url(#dr-tg)"/>
      <line x1="96" y1="106" x2="224" y2="106" stroke="#e8543f" stroke-width="2" opacity="0.9"/>
      <text x="160" y="92" text-anchor="middle" fill="#f3f3f3" font-size="24" font-weight="600" letter-spacing="4" font-family="system-ui,sans-serif">${label}</text>
      <text x="160" y="124" text-anchor="middle" fill="#a8a8a8" font-size="9" letter-spacing="3" font-family="system-ui,sans-serif">UNTERNEHMENSFILM · 2026</text>
    </svg>`;
  }
  if (scene === 'stadt') {
    return `<svg class="dr-picture__svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="dr-sky-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e3554"/><stop offset="58%" stop-color="#4d7396"/><stop offset="100%" stop-color="#d89b6a"/></linearGradient></defs>
      <rect width="320" height="122" fill="url(#dr-sky-s)"/>
      <circle cx="248" cy="76" r="18" fill="#ffd9a0" opacity="0.35"/>
      <path d="M0 122V86h26v-18h22v24h14V52h30v42h16V68h26v28h18V40h34v58h20V74h28v26h18V60h32v38h36v24z" fill="#1b2430"/>
      <g fill="#f5cf86" opacity="0.72">
        <rect x="68" y="60" width="4" height="5"/><rect x="76" y="60" width="4" height="5"/><rect x="68" y="70" width="4" height="5"/><rect x="82" y="70" width="4" height="5"/>
        <rect x="158" y="48" width="5" height="6"/><rect x="168" y="48" width="5" height="6"/><rect x="158" y="60" width="5" height="6"/><rect x="174" y="60" width="5" height="6"/>
        <rect x="260" y="68" width="4" height="5"/><rect x="268" y="68" width="4" height="5"/><rect x="260" y="78" width="4" height="5"/>
      </g>
      <rect y="122" width="320" height="58" fill="#121a24"/>
      <rect y="122" width="320" height="4" fill="#d89b6a" opacity="0.35"/>
      <g opacity="0.22" fill="#f5cf86"><rect x="68" y="130" width="18" height="2"/><rect x="158" y="134" width="24" height="2"/><rect x="242" y="132" width="28" height="2"/><rect x="120" y="146" width="40" height="2"/></g>
    </svg>`;
  }
  if (scene === 'detail') {
    return `<svg class="dr-picture__svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="dr-bg-d" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2a221d"/><stop offset="50%" stop-color="#584333"/><stop offset="100%" stop-color="#1b1715"/></linearGradient></defs>
      <rect width="320" height="180" fill="url(#dr-bg-d)"/>
      <circle cx="64" cy="48" r="24" fill="#f2c47d" opacity="0.16"/>
      <circle cx="256" cy="54" r="32" fill="#e6a55c" opacity="0.14"/>
      <circle cx="218" cy="130" r="18" fill="#ffdfa6" opacity="0.12"/>
      <circle cx="160" cy="92" r="46" fill="#1c1e24" stroke="#6f7582" stroke-width="4"/>
      <circle cx="160" cy="92" r="34" fill="#101318" stroke="#3c4454" stroke-width="2"/>
      <circle cx="160" cy="92" r="22" fill="#1c2a3a"/>
      <circle cx="151" cy="83" r="7" fill="#9bc9ff" opacity="0.45"/>
      <circle cx="171" cy="102" r="3.5" fill="#ffd294" opacity="0.5"/>
    </svg>`;
  }
  // Default / Interview: warm studio interview framing with key light & bokeh
  return `<svg class="dr-picture__svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="dr-bg-i" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#263445"/><stop offset="55%" stop-color="#3c4b59"/><stop offset="100%" stop-color="#1f252b"/></linearGradient>
      <radialGradient id="dr-key" cx="28%" cy="28%" r="55%"><stop offset="0%" stop-color="#ffdcb3" stop-opacity="0.28"/><stop offset="100%" stop-color="#ffdcb3" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="320" height="180" fill="url(#dr-bg-i)"/>
    <rect x="20" y="18" width="76" height="108" rx="3" fill="#6f8ca8" opacity="0.22"/>
    <line x1="58" y1="18" x2="58" y2="126" stroke="#1e2936" stroke-width="3" opacity="0.45"/>
    <line x1="20" y1="72" x2="96" y2="72" stroke="#1e2936" stroke-width="3" opacity="0.45"/>
    <circle cx="256" cy="44" r="14" fill="#ffd294" opacity="0.22"/>
    <circle cx="282" cy="70" r="9" fill="#9ec5eb" opacity="0.18"/>
    <rect y="128" width="320" height="52" fill="#23201e"/>
    <rect width="320" height="180" fill="url(#dr-key)"/>
    <path d="M98 180c4-34 22-50 62-50s58 16 62 50z" fill="#2c3b52"/>
    <path d="M144 130l16 20 16-20z" fill="#d9e0e8" opacity="0.85"/>
    <rect x="149" y="108" width="22" height="24" rx="8" fill="#cfa07c"/>
    <ellipse cx="160" cy="84" rx="22" ry="28" fill="#d9ae8b"/>
    <path d="M138 78c1-22 13-30 24-30 14 0 21 9 20 28-5-9-11-12-21-12-10 0-17 4-23 14z" fill="#2b231e"/>
    <g stroke="#ffffff" stroke-opacity="0.18" stroke-width="1" fill="none">
      <path d="M16 26V16h10M304 26V16h-10M16 154v10h10M304 154v10h-10"/>
    </g>
  </svg>`;
}

function waveformHtml(clip) {
  const bars = Math.max(24, Math.min(90, Math.round(clip.length * 3.5)));
  const isMusic = clip.id.startsWith('musik');
  const step = 120 / bars;
  let rects = '';
  for (let i = 0; i < bars; i++) {
    const t = i / bars;
    let amp;
    if (isMusic) {
      amp = 0.35 + 0.45 * Math.abs(Math.sin(i * 0.65)) * (0.65 + 0.35 * Math.sin(t * 14));
    } else {
      const phrase = Math.sin(t * 19) > -0.35 ? 1 : 0.14;
      amp = phrase * (0.18 + 0.78 * Math.abs(Math.sin(i * 1.37 + 0.5) * Math.cos(i * 0.43)));
    }
    const h = Math.max(2, Math.round(amp * 18));
    const y = Math.round((20 - h) / 2);
    rects += `<rect x="${(i * step).toFixed(2)}" y="${y}" width="${Math.max(0.8, step * 0.62).toFixed(2)}" height="${h}" rx="0.4"/>`;
  }
  return `<svg class="dr-wave" viewBox="0 0 120 20" preserveAspectRatio="none" aria-hidden="true">${rects}</svg>`;
}

function pictureHtml(clip, wheels, control) {
  const style = `filter:${pictureFilter(wheels)}`;
  const scene = clip?.kind === 'title' ? 'title' : (clip?.id ?? 'none').split('-')[0];
  return `<div class="dr-picture dr-picture--${attr(scene)}" data-control="${attr(control)}" style="${style}">
    ${sceneSvg(scene, clip)}
    <div class="dr-picture__name">${clip ? attr(clip.name) : 'Kein Clip'}</div>
  </div>`;
}

function transportHtml(state, prefix) {
  return `<div class="dr-transport" data-control="${prefix}-transport">
    <button type="button" class="sw-btn dr-tbtn" data-control="${prefix}-to-start" data-action="to-start" aria-label="Zum Anfang">|◀</button>
    <button type="button" class="sw-btn dr-tbtn" data-control="${prefix}-stop" data-action="stop" aria-label="Stopp">■</button>
    <button type="button" class="sw-btn dr-tbtn ${state.playing ? 'is-on' : ''}" data-control="${prefix}-play" data-action="play" aria-label="Wiedergabe/Pause">${state.playing ? '❚❚' : '▶'}</button>
    <button type="button" class="sw-btn dr-tbtn" data-control="${prefix}-to-end" data-action="to-end" aria-label="Zum Ende">▶|</button>
  </div>`;
}

export function buildResolveApp(content, store) {
  content.innerHTML = '';
  const root = h('div', 'sw-app dr-app');
  applyCssVars(root, CSS_VARS);

  // --- Menüleiste -------------------------------------------------------------
  const menu = h('div', 'dr-menubar', { 'data-control': 'dr-menubar' });
  MENUS.forEach((label, i) => menu.append(h('button', `sw-btn dr-menu ${i === 0 ? 'dr-menu--app' : ''}`, { type: 'button', 'data-control': i === 0 ? 'dr-menu-app' : `dr-menu-${label.toLowerCase()}` }, label)));
  menu.append(h('span', 'dr-menubar__project', { 'data-control': 'dr-project-name' }, 'Imagefilm – Timeline 1'));
  root.append(menu);

  const workspace = h('div', 'dr-workspace', { 'data-control': 'dr-workspace' });
  root.append(workspace);

  // --- Seitenumschalter ---------------------------------------------------------
  const pagebar = h('nav', 'dr-pagebar', { 'data-control': 'dr-pagebar', 'aria-label': 'Seite wählen' });
  PAGES.forEach((p) => {
    const b = h('button', 'sw-btn dr-page', { type: 'button', 'data-control': `dr-page-${p.key}`, 'data-action': 'page', 'data-page': p.key });
    b.append(h('span', 'dr-page__icon', { 'aria-hidden': 'true' }, p.icon), h('span', 'dr-page__label', {}, p.label));
    pagebar.append(b);
  });
  root.append(pagebar);

  const layer = h('div', 'dr-layer');
  layer.hidden = true;
  root.append(layer);
  content.append(root);

  // --- Klicks, Ziehen -----------------------------------------------------------
  let actionHandler = () => {};
  root.addEventListener('click', (event) => {
    const node = event.target.closest('[data-action]');
    if (!node || !root.contains(node)) {
      if (!event.target.closest('.dr-select-menu')) store.actions.closeMenu();
      return;
    }
    if (node.dataset.action === 'clip') {
      const lane = node.closest('.dr-lane');
      const rect = lane.getBoundingClientRect();
      const seconds = ((event.clientX - rect.left) / rect.width) * TIMELINE.seconds;
      store.actions.clipClicked(node.dataset.clip, seconds);
      return;
    }
    if (node.dataset.action === 'ruler') {
      const rect = node.getBoundingClientRect();
      store.actions.setPlayhead(((event.clientX - rect.left) / rect.width) * TIMELINE.seconds);
      return;
    }
    actionHandler(node.dataset.action, node, event);
  });

  let drag = null;
  const designX = (event, node) => {
    const rect = node.getBoundingClientRect();
    return ((event.clientX - rect.left) / rect.width);
  };
  root.addEventListener('pointerdown', (event) => {
    const node = event.target.closest('[data-drag]');
    if (!node) return;
    const kind = node.dataset.drag;
    if (kind === 'playhead') {
      const lanes = root.querySelector('.dr-lanes');
      if (lanes) { store.actions.setPlayhead(designX(event, lanes) * TIMELINE.seconds); drag = { kind, lanes, id: event.pointerId }; }
      return;
    }
    const key = node.dataset.wheel;
    drag = { kind, key, startY: event.clientY, start: store.get().color.wheels[key], scale: content.getBoundingClientRect().height / content.offsetHeight || 1, id: event.pointerId };
  });
  window.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (drag.kind === 'playhead') { store.actions.setPlayhead(designX(event, drag.lanes) * TIMELINE.seconds); return; }
    const dy = (drag.startY - event.clientY) / drag.scale;
    store.actions.setWheel(drag.key, drag.start + dy * WHEEL_VALUES.perPixel);
  }, { passive: true });
  const endDrag = () => { drag = null; };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // --- Edit-Seite -------------------------------------------------------------------
  function editHtml(state) {
    const selected = store.clip(state.selectedClip);
    const shown = clipAtPlayhead(state);
    const bins = BINS.map((b) => `<button type="button" class="sw-btn dr-bin ${state.bin === b.key ? 'is-active' : ''}" data-control="dr-bin-${b.key}" data-action="bin" data-bin="${b.key}">▸ ${attr(b.label)}</button>`).join('');
    const media = MEDIA_CLIPS.filter((m) => state.bin === 'master' || m.bin === state.bin).map((m) => `<button type="button" class="sw-btn dr-media" data-control="dr-media-${m.id}" data-action="none" title="${attr(m.name)}">
        <span class="dr-media__thumb" style="--clip:${attr(m.color)}"></span><span class="dr-media__name">${attr(m.shortName ?? m.name)}</span><small>${attr(m.duration)}</small></button>`).join('');
    const toolbar = `<div class="dr-toolbar" data-control="dr-edit-toolbar">
      <button type="button" class="sw-btn dr-tool-toggle ${state.mediaPool ? 'is-on' : ''}" data-control="dr-btn-mediapool" data-action="toggle-pool">Media Pool</button>
      <button type="button" class="sw-btn dr-tool-toggle" data-control="dr-btn-effects" data-action="none">Effects</button>
      <button type="button" class="sw-btn dr-tool-toggle" data-control="dr-btn-index" data-action="none">Index</button>
      <span class="dr-toolbar__spacer"></span>
      <button type="button" class="sw-btn dr-tool-toggle" data-control="dr-btn-mixer" data-action="none">Mixer</button>
      <button type="button" class="sw-btn dr-tool-toggle" data-control="dr-btn-metadata" data-action="none">Metadata</button>
      <button type="button" class="sw-btn dr-tool-toggle ${state.inspector ? 'is-on' : ''}" data-control="dr-btn-inspector" data-action="toggle-inspector">Inspector</button>
    </div>`;
    const pool = state.mediaPool ? `<aside class="dr-pool" data-control="dr-media-pool">
      <div class="dr-panel-title">Media Pool</div>
      <div class="dr-pool__body"><div class="dr-bins" data-control="dr-bin-list">${bins}</div><div class="dr-media-grid">${media}</div></div>
    </aside>` : '';
    const viewers = `<section class="dr-viewers" data-control="dr-viewers">
      <div class="dr-viewer" data-control="dr-source-viewer">
        <div class="dr-viewer__title"><span>Source</span><span class="dr-viewer__tc">${attr(MEDIA_CLIPS[0].duration)}</span></div>
        ${pictureHtml(MEDIA_CLIPS[0] && { id: 'interview', name: 'Interview_A.mov', kind: 'video' }, null, 'dr-source-picture')}
        <div class="dr-viewer__bar"><span class="dr-scrub"></span></div>
      </div>
      <div class="dr-viewer" data-control="dr-timeline-viewer">
        <div class="dr-viewer__title"><span>${attr(TIMELINE.name)}</span><span class="dr-viewer__tc dr-tc" data-control="dr-viewer-timecode">${timecode(state.playhead)}</span></div>
        ${pictureHtml(shown, state.color.wheels, 'dr-timeline-picture')}
        <div class="dr-viewer__bar"><span class="dr-scrub"><i style="left:calc(${state.playhead} / ${TIMELINE.seconds} * 100%)"></i></span>${transportHtml(state, 'dr-viewer')}</div>
      </div>
    </section>`;
    const inspector = state.inspector ? `<aside class="dr-inspector" data-control="dr-inspector">
      <div class="dr-panel-title">Inspector</div>
      <div class="dr-insp-tabs">${INSPECTOR_TABS.map((t, i) => `<span class="dr-insp-tab ${i === (selected?.kind === 'audio' ? 1 : 0) ? 'is-active' : ''}" data-control="dr-inspector-tab-${t.toLowerCase()}">${t}</span>`).join('')}</div>
      <div class="dr-insp-clip" data-control="dr-inspector-clip">${selected ? attr(selected.name) : 'Keine Auswahl'}</div>
      ${selected ? `<div class="dr-insp-group" data-control="dr-inspector-transform"><div class="dr-insp-group__title">Transform</div>
          ${[['Zoom', '1.000'], ['Position', '0.000 / 0.000'], ['Rotation Angle', '0.000'], ['Anchor Point', '0.000 / 0.000'], ['Pitch / Yaw', '0.000']].map(([k, v]) => `<div class="dr-insp-row"><span>${k}</span><b>${v}</b><i class="dr-slider"></i></div>`).join('')}</div>
        <div class="dr-insp-group" data-control="dr-inspector-cropping"><div class="dr-insp-group__title">Cropping</div>
          ${[['Crop Left', '0.000'], ['Crop Right', '0.000'], ['Crop Top', '0.000']].map(([k, v]) => `<div class="dr-insp-row"><span>${k}</span><b>${v}</b><i class="dr-slider"></i></div>`).join('')}</div>
        <div class="dr-insp-group" data-control="dr-inspector-composite"><div class="dr-insp-group__title">Composite</div>
          <div class="dr-insp-row"><span>Composite Mode</span><b>Normal</b></div><div class="dr-insp-row"><span>Opacity</span><b>100.00</b><i class="dr-slider"></i></div></div>
        <div class="dr-insp-meta" data-control="dr-inspector-duration">Start ${timecode(selected.start)} · Dauer ${timecode(selected.length).slice(3)}</div>` : ''}
    </aside>` : '';

    const tools = TOOLS.map((t) => `<button type="button" class="sw-btn dr-tltool ${state.tool === t.key ? 'is-on' : ''}" data-control="dr-tool-${t.key}" data-action="tool" data-tool="${t.key}" title="${attr(t.label)} (${t.shortcut})"><span aria-hidden="true">${t.icon}</span><small>${t.shortcut}</small></button>`).join('');
    const tlActions = TIMELINE_ACTIONS.map((a) => `<button type="button" class="sw-btn dr-tltool ${a.key === 'snap' ? 'is-on' : ''}" data-control="dr-tl-${a.key}" data-action="none" title="${attr(a.label)}" aria-label="${attr(a.label)}">${a.icon}</button>`).join('');
    const heads = TRACKS.map((t) => `<div class="dr-thead dr-thead--${t.kind}" data-control="dr-track-header-${t.id}"><b>${t.label}</b><span>${t.kind === 'video' ? 'Video ' + t.label.slice(1) : 'Audio ' + t.label.slice(1)}</span>
        <span class="dr-thead__btns">${t.kind === 'video' ? '<i data-control="dr-track-' + t.id + '-lock">🔒</i><i>◉</i>' : '<i>M</i><i>S</i>'}</span></div>`).join('');
    const lanes = TRACKS.map((t) => `<div class="dr-lane dr-lane--${t.kind}" data-control="dr-track-${t.id}">${state.clips.filter((c) => c.track === t.id).sort((a, b) => a.start - b.start).map((c) => `<button type="button" class="sw-btn dr-clip dr-clip--${c.kind} ${c.id === state.selectedClip ? 'is-selected' : ''}" data-control="dr-clip-${c.id}" data-action="clip" data-clip="${c.id}" style="left:calc(${c.start} * var(--dr-sec-w));width:calc(${c.length} * var(--dr-sec-w));--clip:${attr(c.color)}"><span>${attr(c.name)}</span>${c.kind === 'audio' ? waveformHtml(c) : ''}</button>`).join('')}</div>`).join('');
    const ticks = Array.from({ length: TIMELINE.seconds / 5 + 1 }, (_, i) => `<span class="dr-tick" style="left:calc(${i * 5} * var(--dr-sec-w))">${timecode(i * 5)}</span>`).join('');
    const timeline = `<section class="dr-timeline ${state.tool === 'blade' ? 'is-blade' : ''}" data-control="dr-timeline">
      <div class="dr-tl-toolbar" data-control="dr-timeline-toolbar"><div class="dr-tl-group">${tools}</div><div class="dr-tl-group">${tlActions}</div>
        <span class="dr-tl-name" data-control="dr-timeline-name">${attr(TIMELINE.name)}</span><span class="dr-tl-tc dr-tc" data-control="dr-timeline-timecode">${timecode(state.playhead)}</span></div>
      <div class="dr-tl-body">
        <div class="dr-tl-heads"><div class="dr-ruler-corner" data-control="dr-timeline-corner"></div>${heads}</div>
        <div class="dr-tl-scroll"><div class="dr-lanes-wrap">
          <div class="dr-ruler" data-control="dr-timeline-ruler" data-action="ruler">${ticks}</div>
          <div class="dr-lanes">${lanes}<div class="dr-playhead" data-control="dr-playhead" data-drag="playhead" style="left:calc(${state.playhead} * var(--dr-sec-w))"><i></i></div></div>
        </div></div>
      </div>
    </section>`;
    return `${toolbar}<div class="dr-edit-top">${pool}${viewers}${inspector}</div>${timeline}`;
  }

  // --- Color-Seite ------------------------------------------------------------------
  function scopesHtml(state) {
    const w = state.color.wheels;
    const lift = 8 + w.lift * 30 + w.offset * 20;
    const gain = 88 + w.gain * 25 + w.offset * 20;
    const gamma = (lift + gain) / 2 + w.gamma * 25;
    const scope = state.color.scope;
    const cols = 48;
    let body = '';
    if (scope === 'vectorscope') {
      const spread = 18 + (w.gain - w.lift) * 10;
      body = `<div class="dr-vector" data-control="dr-scope-display"><i class="dr-vector__trace" style="width:calc(var(--dr-vector) * ${(spread / 40).toFixed(2)});height:calc(var(--dr-vector) * ${((spread + w.gamma * 8) / 40).toFixed(2)})"></i><span class="dr-vector__skin"></span></div>`;
    } else if (scope === 'histogram') {
      body = `<div class="dr-histo" data-control="dr-scope-display">${Array.from({ length: cols }, (_, i) => {
        const x = (i / cols) * 100;
        const peak = Math.exp(-((x - gamma) ** 2) / 300) + 0.5 * Math.exp(-((x - lift) ** 2) / 60) + 0.4 * Math.exp(-((x - gain) ** 2) / 80);
        return `<i style="height:${Math.min(100, peak * 70).toFixed(1)}%"></i>`;
      }).join('')}</div>`;
    } else {
      const channels = scope === 'parade' ? ['r', 'g', 'b'] : ['y'];
      body = `<div class="dr-parade" data-control="dr-scope-display">${channels.map((ch, ci) => `<div class="dr-parade__ch dr-parade__ch--${ch}">${Array.from({ length: cols / channels.length }, (_, i) => {
        const t = i / (cols / channels.length);
        const base = lift + (gain - lift) * (0.35 + 0.5 * Math.abs(Math.sin(t * 7 + ci)));
        const mid = (base + gamma) / 2;
        const top = clampPct(Math.max(base, mid) + 6);
        const bottom = clampPct(Math.min(base, mid) - 10 - ci * 2);
        return `<i style="bottom:${bottom}%;height:${Math.max(2, top - bottom).toFixed(1)}%"></i>`;
      }).join('')}</div>`).join('')}<div class="dr-scope-lines"><span>1023</span><span>768</span><span>512</span><span>256</span><span>0</span></div></div>`;
    }
    return `<div class="dr-scopes" data-control="dr-scopes">
      <div class="dr-scopes__tabs">${SCOPES.map((s) => `<button type="button" class="sw-btn dr-scope-tab ${scope === s.key ? 'is-active' : ''}" data-control="dr-scope-${s.key}" data-action="scope" data-scope="${s.key}">${s.label}</button>`).join('')}</div>
      ${body}</div>`;
  }
  const clampPct = (v) => Math.min(98, Math.max(1, v)).toFixed(1);

  function colorHtml(state) {
    const selected = store.clip(state.selectedClip) ?? store.clip('interview');
    const shown = clipAtPlayhead(state) ?? selected;
    const gallery = `<aside class="dr-gallery" data-control="dr-gallery"><div class="dr-panel-title">Gallery</div>
      ${['Still 1.1.1', 'Still 1.1.2'].map((s, i) => `<div class="dr-still" data-control="dr-still-${i + 1}"><span class="dr-picture dr-picture--interview dr-picture--mini"><span class="dr-picture__sky"></span><span class="dr-picture__ground"></span></span><small>${s}</small></div>`).join('')}
      <div class="dr-panel-title dr-panel-title--sub">LUTs</div><div class="dr-lut" data-control="dr-luts">▸ Blackmagic Design<br>▸ Film Looks</div></aside>`;
    const viewer = `<section class="dr-color-viewer" data-control="dr-color-viewer">
      <div class="dr-viewer__title"><span>${attr(selected.name)}</span><span class="dr-viewer__tc dr-tc">${timecode(state.playhead)}</span></div>
      ${pictureHtml(shown, state.color.wheels, 'dr-color-picture')}
      <div class="dr-viewer__bar"><span class="dr-scrub"></span>${transportHtml(state, 'dr-color')}</div>
    </section>`;
    const nodes = state.color.node;
    const nodeGraph = `<aside class="dr-nodes" data-control="dr-node-graph"><div class="dr-panel-title">Nodes</div>
      <div class="dr-node-canvas">
        <span class="dr-node-io" data-control="dr-node-input">RGB</span><i class="dr-node-link"></i>
        ${NODES.map((n, i) => `${i ? '<i class="dr-node-link"></i>' : ''}<button type="button" class="sw-btn dr-node ${nodes === n.id ? 'is-selected' : ''}" data-control="dr-node-${n.id}" data-action="node" data-node="${n.id}"><span class="dr-node__thumb dr-picture--${attr((shown?.id ?? 'interview').split('-')[0])}"></span><small>${n.label} ${attr(n.name)}</small></button>`).join('')}
        <i class="dr-node-link"></i><span class="dr-node-io" data-control="dr-node-output">RGB</span>
      </div></aside>`;
    const strip = `<div class="dr-clipstrip" data-control="dr-color-clipstrip">${state.clips.filter((c) => c.kind !== 'audio').sort((a, b) => a.track.localeCompare(b.track) || a.start - b.start).map((c, i) => `<button type="button" class="sw-btn dr-stripclip ${c.id === state.selectedClip ? 'is-selected' : ''}" data-control="dr-color-clip-${c.id}" data-action="color-clip" data-clip="${c.id}" style="--clip:${attr(c.color)}"><span class="dr-stripclip__thumb"></span><small>${String(i + 1).padStart(2, '0')} ${attr(c.name)}</small></button>`).join('')}</div>`;
    const w = state.color.wheels;
    const wheels = `<div class="dr-wheels" data-control="dr-color-wheels">
      <div class="dr-palette-tabs">${COLOR_PALETTE.map((p) => `<span class="dr-palette-tab ${p.key === 'wheels' ? 'is-active' : ''}" data-control="dr-palette-${p.key}">${p.label}</span>`).join('')}<button type="button" class="sw-btn dr-reset" data-control="dr-wheels-reset" data-action="wheels-reset">Reset All</button></div>
      <div class="dr-wheel-row">${WHEELS.map((wh) => {
        const v = w[wh.key];
        const pos = (v - WHEEL_VALUES.min) / (WHEEL_VALUES.max - WHEEL_VALUES.min);
        return `<div class="dr-wheelbox" data-control="dr-wheel-${wh.key}">
          <div class="dr-wheelbox__head"><b>${wh.label}</b><small>${wh.hint}</small></div>
          <div class="dr-wheel" data-control="dr-wheel-${wh.key}-dial" data-drag="wheel" data-wheel="${wh.key}"><i class="dr-wheel__puck" style="transform:translateY(${(-v * 18).toFixed(1)}px)"></i></div>
          <div class="dr-wheel__ctl">
            <button type="button" class="sw-btn dr-wheel__btn" data-control="dr-wheel-${wh.key}-minus" data-action="wheel-minus" data-wheel="${wh.key}" aria-label="${wh.label} verringern">−</button>
            <span class="dr-wheel__val" data-control="dr-wheel-${wh.key}-value">${fmt(v)}</span>
            <button type="button" class="sw-btn dr-wheel__btn" data-control="dr-wheel-${wh.key}-plus" data-action="wheel-plus" data-wheel="${wh.key}" aria-label="${wh.label} erhöhen">+</button>
          </div>
          <div class="dr-wheel__master" data-control="dr-wheel-${wh.key}-master" data-drag="wheel" data-wheel="${wh.key}"><i style="left:calc(${(pos * 100).toFixed(1)}% )"></i></div>
        </div>`;
      }).join('')}</div></div>`;
    return `<div class="dr-color-top">${gallery}${viewer}${nodeGraph}</div>${strip}<div class="dr-color-bottom">${wheels}${scopesHtml(state)}</div>`;
  }

  // --- Deliver-Seite ----------------------------------------------------------------
  function selectHtml(menu, label, value, options, control) {
    const open = store.get().deliver.formatMenu === menu;
    return `<div class="dr-field"><label>${label}</label><div class="dr-select-wrap">
      <button type="button" class="sw-btn dr-select ${open ? 'is-open' : ''}" data-control="${control}" data-action="menu" data-menu="${menu}">${attr(value)} <span aria-hidden="true">▾</span></button>
      ${open ? `<div class="dr-select-menu" data-control="${control}-menu">${options.map((o) => `<button type="button" class="sw-btn dr-select-item ${o === value ? 'is-active' : ''}" data-control="${control}-${o.toLowerCase().replace(/[^a-z0-9]+/g, '-')}" data-action="${menu}" data-value="${attr(o)}">${attr(o)}</button>`).join('')}</div>` : ''}
    </div></div>`;
  }
  function deliverHtml(state) {
    const d = state.deliver;
    const settings = `<aside class="dr-render-settings" data-control="dr-render-settings">
      <div class="dr-panel-title">Render Settings</div>
      <div class="dr-presets" data-control="dr-render-presets">${RENDER_PRESETS.map((p) => `<button type="button" class="sw-btn dr-preset ${d.preset === p.key ? 'is-active' : ''}" data-control="dr-preset-${p.key}" data-action="preset" data-preset="${p.key}"><i aria-hidden="true">▣</i><small>${attr(p.label)}</small></button>`).join('')}</div>
      <div class="dr-render-tabs"><span class="is-active" data-control="dr-render-tab-video">Video</span><span data-control="dr-render-tab-audio">Audio</span><span data-control="dr-render-tab-file">File</span></div>
      <div class="dr-field"><label>File Name</label><span class="dr-input" data-control="dr-file-name">${attr(d.fileName)}</span></div>
      <div class="dr-field"><label>Location</label><span class="dr-input" data-control="dr-location">${attr(d.location)}</span><button type="button" class="sw-btn dr-browse" data-control="dr-browse" data-action="none">Browse</button></div>
      <div class="dr-field"><label>Render</label><span class="dr-radio" data-control="dr-render-single">◉ Single clip</span><span class="dr-radio">◯ Individual clips</span></div>
      ${selectHtml('format', 'Format', d.format, FORMATS, 'dr-format')}
      ${selectHtml('codec', 'Codec', d.codec, CODECS[d.format], 'dr-codec')}
      <div class="dr-field"><label>Resolution</label><span class="dr-input" data-control="dr-resolution">${attr(d.resolution)}</span></div>
      <div class="dr-field"><label>Frame rate</label><span class="dr-input" data-control="dr-frame-rate">${attr(d.frameRate)}</span></div>
      <button type="button" class="sw-btn dr-add-queue" data-control="dr-add-to-queue" data-action="add-queue">Add to Render Queue</button>
    </aside>`;
    const shown = clipAtPlayhead(state);
    const viewer = `<section class="dr-deliver-viewer" data-control="dr-deliver-viewer">
      <div class="dr-viewer__title"><span>${attr(TIMELINE.name)}</span><span class="dr-viewer__tc dr-tc">${timecode(state.playhead)}</span></div>
      <div class="dr-deliver-stage">${pictureHtml(shown, state.color.wheels, 'dr-deliver-picture')}</div>
      <div class="dr-deliver-mini" data-control="dr-deliver-timeline">${state.clips.filter((c) => c.track === 'v1').map((c) => `<span class="dr-deliver-mini__clip" style="flex:${c.length};--clip:${c.color}">${attr(c.name)}</span>`).join('')}</div>
      <div class="dr-deliver-range" data-control="dr-deliver-range"><span>In ${timecode(0)}</span><span class="dr-scrub"><i style="left:${(state.playhead / TIMELINE.seconds * 100).toFixed(1)}%"></i></span><span>Out ${timecode(30)}</span></div>
    </section>`;
    const jobs = d.queue.map((j) => `<div class="dr-job ${j.status === 'Fertig' ? 'is-done' : ''}" data-control="dr-job-${j.id}">
        <div class="dr-job__title"><b>Job ${j.id}</b><span>${attr(j.name)}</span></div>
        <small>${attr(presetLabel(j.preset))} · ${attr(j.format)} · ${attr(j.codec)} · ${attr(j.resolution)}</small>
        <div class="dr-job__progress"><i style="width:${j.progress.toFixed(1)}%"></i></div>
        <small class="dr-job__status" data-control="dr-job-${j.id}-status">${attr(j.status)}${j.status === 'Rendert' ? ' ' + Math.round(j.progress) + ' %' : ''}</small>
      </div>`).join('');
    const queue = `<aside class="dr-queue" data-control="dr-render-queue">
      <div class="dr-panel-title">Render Queue</div>
      <div class="dr-queue__list">${jobs || '<p class="dr-queue__empty">Noch keine Jobs. „Add to Render Queue“ fügt die aktuellen Einstellungen hinzu.</p>'}</div>
      <div class="dr-queue__actions">
        <button type="button" class="sw-btn dr-queue__clear" data-control="dr-queue-clear" data-action="clear-queue">Clear</button>
        <button type="button" class="sw-btn dr-render-all ${d.rendering ? 'is-on' : ''}" data-control="dr-render-all" data-action="render-all">${d.rendering ? 'Rendering …' : 'Render All'}</button>
      </div>
    </aside>`;
    return `<div class="dr-deliver">${settings}${viewer}${queue}</div>`;
  }

  function infoHtml(state) {
    const info = PAGE_INFO[state.page];
    return `<div class="dr-info" data-control="dr-info-${state.page}"><div class="dr-info__card">
      <h2>${attr(info.title)}</h2><p>${attr(info.text)}</p>
      <p class="dr-info__note">Diese Seite ist hier nur dargestellt. Die Tutorials nutzen Edit, Color und Deliver.</p>
      <div class="dr-info__links">${['edit', 'color', 'deliver'].map((k) => `<button type="button" class="sw-btn dr-info__link" data-control="dr-info-goto-${k}" data-action="page" data-page="${k}">Zur ${pageLabel(k)}-Seite</button>`).join('')}</div>
    </div></div>`;
  }

  // --- Zeichnen ---------------------------------------------------------------------
  let lastKey = '';
  let lastPage = null;
  function render() {
    const state = store.get();
    pagebar.querySelectorAll('.dr-page').forEach((b) => {
      const on = b.dataset.page === state.page;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    root.dataset.page = state.page;
    const deliverStruct = {
      preset: state.deliver.preset, format: state.deliver.format, codec: state.deliver.codec,
      resolution: state.deliver.resolution, frameRate: state.deliver.frameRate,
      fileName: state.deliver.fileName, location: state.deliver.location,
      singleClip: state.deliver.singleClip, formatMenu: state.deliver.formatMenu,
      queueIds: state.deliver.queue.map((j) => j.id)
    };
    const key = JSON.stringify([
      state.page, state.tool, state.bin, state.inspector, state.mediaPool,
      state.selectedClip, state.clips,
      state.color.node, state.color.scope, state.color.palette,
      deliverStruct
    ]);
    if (key !== lastKey) {
      lastKey = key;
      const builders = { edit: editHtml, color: colorHtml, deliver: deliverHtml };
      workspace.innerHTML = (builders[state.page] ?? infoHtml)(state);
      workspace.className = `dr-workspace dr-workspace--${state.page}`;
      lastPage = state.page;
    }
    // Laufende Werte (ohne innerHTML-Neuaufbau, damit Ziehen und Tutorial-Ziele stabil bleiben)
    root.querySelectorAll('.dr-tc').forEach((n) => { n.textContent = timecode(state.playhead); });
    const ph = root.querySelector('.dr-playhead');
    if (ph) ph.style.left = `calc(${state.playhead} * var(--dr-sec-w))`;
    root.querySelectorAll('[data-action="play"]').forEach((b) => {
      b.classList.toggle('is-on', state.playing);
      b.textContent = state.playing ? '❚❚' : '▶';
    });
    if (state.page === 'color') {
      const pic = root.querySelector('[data-control="dr-color-picture"]');
      if (pic) pic.style.filter = pictureFilter(state.color.wheels);
      WHEELS.forEach((wh) => {
        const v = state.color.wheels[wh.key];
        const valEl = root.querySelector(`[data-control="dr-wheel-${wh.key}-value"]`);
        if (valEl) valEl.textContent = fmt(v);
        const pct = ((v - WHEEL_VALUES.min) / (WHEEL_VALUES.max - WHEEL_VALUES.min)) * 100;
        const thumb = root.querySelector(`[data-control="dr-wheel-${wh.key}-master"] i`);
        if (thumb) thumb.style.left = `${pct.toFixed(1)}%`;
        const puck = root.querySelector(`[data-control="dr-wheel-${wh.key}-dial"] .dr-wheel__puck`);
        if (puck) puck.style.transform = `translateY(${(-v * 22).toFixed(1)}px)`;
      });
      const scopesEl = root.querySelector('[data-control="dr-scopes"]');
      if (scopesEl) {
        const tmp = document.createElement('div');
        tmp.innerHTML = scopesHtml(state);
        const nextDisplay = tmp.querySelector('[data-control="dr-scope-display"]');
        const curDisplay = scopesEl.querySelector('[data-control="dr-scope-display"]');
        if (nextDisplay && curDisplay) curDisplay.replaceWith(nextDisplay);
      }
    }
    if (state.page === 'deliver') {
      const renderBtn = root.querySelector('[data-control="dr-render-all"]');
      if (renderBtn) {
        renderBtn.classList.toggle('is-on', state.deliver.rendering);
        renderBtn.textContent = state.deliver.rendering ? 'Rendering …' : 'Render All';
      }
      state.deliver.queue.forEach((j) => {
        const jobEl = root.querySelector(`[data-control="dr-job-${j.id}"]`);
        if (!jobEl) return;
        jobEl.classList.toggle('is-done', j.status === 'Fertig');
        const bar = jobEl.querySelector('.dr-job__progress i');
        if (bar) bar.style.width = `${j.progress.toFixed(1)}%`;
        const stEl = jobEl.querySelector(`[data-control="dr-job-${j.id}-status"]`);
        if (stEl) stEl.textContent = `${j.status}${j.status === 'Rendert' ? ' ' + Math.round(j.progress) + ' %' : ''}`;
      });
    }
  }

  return { root, layer, render, onAction(fn) { actionHandler = fn; } };
}
