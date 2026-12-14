/**
 * roland/common/multiview.js – Multiview-Bildschirm der Roland-Mischer
 * (eingebauter Monitor des V-8HD/VR-120HD bzw. externer Monitor am V-1HD).
 *
 * Oben PVW (grün) und PGM (rot), darunter die Eingänge mit Tally. PGM zeigt
 * Übergang, PinP-Fenster, DSK-Titel, Standbild (FREEZE) und OUTPUT FADE.
 * layout: 'full' (PVW, PGM, Eingänge), 'quad' (nur Eingänge, z. B. V-1HD
 * PREVIEW-Ausgang) oder 'pgm' (nur Programmbild). frameControl ersetzt die
 * ID des Rahmens (Standard <p>-multiview).
 * Kacheln werden einmal gebaut (stabile data-control-Ziele):
 *   <p>-multiview, <p>-mv-pvw, <p>-mv-pgm, <p>-mv-in-<n>
 * Darüber liegt die Fensterebene für Menüs (Tutorials, screens.js).
 * Maße aus der config.js des Geräts (MONITOR).
 */
import { el, place } from '../../../dom.js';
import { createPanel } from '../../av/components.js';

/**
 * @param {HTMLElement} parent
 * @param {{ prefix: string, monitor: Object, sources: { names: string[], colors: string[] }, label?: string }} options
 * monitor = { x, y, w, h, bezel, r, cols, topFraction, labelFs, nameFs, badgeFs, pinpFraction }
 */
export function createMultiview(parent, { prefix, monitor, sources, label = 'Multiview', layout = 'full', frameControl }) {
  const { x, y, w, h, bezel, r = 6, cols, topFraction, labelFs, nameFs, badgeFs, pinpFraction } = monitor;
  const frame = createPanel({ x, y, width: w, height: h, radius: r, className: 'rl-monitor', control: frameControl ?? `${prefix}-multiview`, ariaLabel: label });
  parent.append(frame);
  const sw = w - 2 * bezel;
  const sh = h - 2 * bezel;
  const screen = el('div', 'rl-screen');
  place(screen, bezel, bezel, sw, sh);
  frame.append(screen);

  const inputs = sources.names.length;
  const rows = Math.ceil(inputs / cols);
  const topH = layout === 'full' ? sh * topFraction : (layout === 'pgm' ? sh : 0);
  const cellW = sw / cols;
  const cellH = layout === 'pgm' ? 0 : (sh - topH) / rows;

  function tile(left, top, tw, th, text, control) {
    const node = el('div', 'rl-tile');
    place(node, left, top, tw, th);
    node.dataset.control = control;
    const content = el('div', 'rl-tile__content');
    const caption = el('span', 'rl-tile__label', text);
    caption.style.fontSize = `${labelFs}px`;
    node.append(content, caption);
    screen.append(node);
    return { node, content };
  }

  function picture(input, size = nameFs) {
    const node = el('div', 'rl-pic');
    node.style.setProperty('--rl-src', sources.colors[input - 1] ?? '#444');
    const name = el('span', 'rl-pic__name', `${input} · ${sources.names[input - 1] ?? ''}`);
    name.style.fontSize = `${size}px`;
    node.append(name);
    return node;
  }

  const pvw = layout === 'full' ? tile(0, 0, sw / 2, topH, 'PVW', `${prefix}-mv-pvw`) : null;
  const pgm = layout === 'quad' ? null : tile(layout === 'full' ? sw / 2 : 0, 0, layout === 'full' ? sw / 2 : sw, topH, 'PGM', `${prefix}-mv-pgm`);
  pvw?.node.classList.add('is-preview');
  pgm?.node.classList.add('is-program');
  const cells = (layout === 'pgm' ? [] : sources.names).map((name, index) => {
    const cell = tile((index % cols) * cellW, topH + Math.floor(index / cols) * cellH, cellW, cellH, `${index + 1} ${name}`, `${prefix}-mv-in-${index + 1}`);
    cell.content.append(picture(index + 1, labelFs));
    return cell;
  });

  const badges = el('div', 'rl-badges');
  badges.style.fontSize = `${badgeFs}px`;
  screen.append(badges);

  const windowLayer = el('div', 'av-window-layer rl-window-layer');
  place(windowLayer, 0, 0, sw, sh);
  windowLayer.hidden = true;
  screen.append(windowLayer);

  /** Zusätze auf einem Ausgangsbild (PinP, DSK). */
  function decorate(target, state, bus) {
    Object.entries(state.pinp ?? {}).forEach(([number, pinp]) => {
      const visible = bus === 'pgm' ? pinp.on : (pinp.pvw && !pinp.on);
      if (!visible) return;
      const inset = picture(pinp.source ?? 1, labelFs);
      inset.classList.add('rl-pic--inset');
      const size = pinpFraction * 100;
      inset.style.width = `${size}%`;
      inset.style.height = `${size}%`;
      inset.style.left = `${(pinp.h ?? 0.8) * (100 - size)}%`;
      inset.style.top = `${(pinp.v ?? 0.2) * (100 - size)}%`;
      inset.dataset.pinp = number;
      target.append(inset);
    });
    Object.values(state.dsk ?? {}).forEach((dsk) => {
      const visible = bus === 'pgm' ? dsk?.on : (dsk?.pvw && !dsk?.on);
      if (!visible) return;
      const banner = el('div', 'rl-dsk', dsk.text ?? 'TITEL');
      banner.style.fontSize = `${nameFs}px`;
      target.append(banner);
    });
  }

  function update(state) {
    const progress = state.transition?.progress ?? 0;
    if (pgm) updateProgram(state, progress);
    if (pvw) {
      pvw.content.replaceChildren(picture(state.preview));
      decorate(pvw.content, state, 'pvw');
    }
    updateCells(state);
    badges.replaceChildren();
    if (state.streaming) badges.append(el('span', 'rl-badge is-red', '● STREAM'));
    if (state.recording) badges.append(el('span', 'rl-badge is-red', '● REC'));
  }

  function updateProgram(state, progress) {
    pgm.content.replaceChildren(picture(state.program));
    pgm.content.style.filter = state.pgmFilter ?? '';
    if (state.transition) {
      const incoming = picture(state.preview);
      incoming.classList.add('rl-pic--incoming');
      if (state.effect === 'wipe') incoming.style.clipPath = `inset(0 ${(1 - progress) * 100}% 0 0)`;
      else incoming.style.opacity = String(progress);
      pgm.content.append(incoming);
    }
    decorate(pgm.content, state, 'pgm');
    const fade = state.fade ?? 0.5;
    if (fade !== 0.5) {
      const veil = el('div', `rl-veil ${fade < 0.5 ? 'is-black' : 'is-white'}`);
      veil.style.opacity = String(Math.min(1, Math.abs(fade - 0.5) * 2));
      pgm.content.append(veil);
    }
    if (state.freeze) pgm.content.append(el('div', 'rl-freeze', 'FREEZE'));
  }

  function updateCells(state) {
    cells.forEach((cell, index) => {
      const input = index + 1;
      cell.node.classList.toggle('is-program', input === state.program || (state.transition && input === state.preview));
      cell.node.classList.toggle('is-preview', input === state.preview && !state.transition && input !== state.program);
    });
  }

  return { update, windowLayer, frame, screen };
}
