/**
 * capture/viewport.js – Bühnen-Visualisierung als SVG (Live 3D, Plan, Split).
 * Reine Funktion: renderViewport(state) → SVG-Markup. Alle Maße aus config.js (VIEW, STAGE).
 */
import { PROP_SHAPES, VIEW, STAGE, COLORS, TEXT } from './config.js';
import { itemById, colorById } from './state.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rgb = (id) => 'rgb(' + colorById(id).rgb.join(',') + ')';
const lerp = (a, b, t) => a + (b - a) * t;

/** Weltpunkt (m) → Bildpunkt; box = Teilbereich der Zeichenfläche. */
function projector(cameraId, box) {
  const cam = VIEW.cameras[cameraId] ?? VIEW.cameras.foh;
  const k = Math.min(box.w / VIEW.width, box.h / VIEW.height);
  const offX = box.x + (box.w - VIEW.width * k) / 2;
  const offY = box.y + (box.h - VIEW.height * k) / 2;
  const fn = (x, y, z) => {
    const px = cam.cx + (x - STAGE.widthM / 2) * cam.scaleX + (y - STAGE.depthM / 2) * cam.skew;
    const py = cameraId === 'top' ? cam.horizon + y * cam.depthK : cam.floorY - y * cam.depthK * DEPTH_PX - z * cam.heightK;
    return { x: offX + px * k, y: offY + py * k, k };
  };
  fn.cameraId = cameraId;
  fn.k = k;
  fn.offX = offX;
  return fn;
}
const DEPTH_PX = 60;

function poly(points, attrs) {
  return '<polygon points="' + points.map((p) => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ') + '" ' + attrs + '/>';
}

function grid(P, wire) {
  // Rasterlinien lassen Klicks durch (Platzieren auf dem Bühnenboden).
  let out = '<g pointer-events="none">';
  const stroke = wire ? COLORS.truss : '#ffffff';
  for (let x = 0; x <= STAGE.widthM; x += VIEW.grid.stepM) {
    const a = P(x, 0, 0); const b = P(x, STAGE.depthM, 0);
    out += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + stroke + '" stroke-opacity="' + VIEW.grid.opacity + '"/>';
  }
  for (let y = 0; y <= STAGE.depthM; y += VIEW.grid.stepM) {
    const a = P(0, y, 0); const b = P(STAGE.widthM, y, 0);
    out += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + stroke + '" stroke-opacity="' + VIEW.grid.opacity + '"/>';
  }
  return out + '</g>';
}

function stageAndTruss(P, s, cameraId) {
  let out = '';
  const wire = s.wireframe || s.viewMode === 'plan';
  if (s.layersVisible.stage) {
    const a = P(0, 0, 0); const b = P(STAGE.widthM, 0, 0); const c = P(STAGE.widthM, STAGE.depthM, 0); const d = P(0, STAGE.depthM, 0);
    out += '<g data-control="cap-stage-floor">' + poly([a, b, c, d], 'fill="' + (wire ? 'none' : COLORS.stageTop) + '" stroke="' + (wire ? COLORS.truss : '#4a403b') + '" stroke-width="1.5"') + '</g>';
    if (cameraId !== 'top') {
      const fa = P(0, 0, -STAGE.heightM); const fb = P(STAGE.widthM, 0, -STAGE.heightM);
      out += '<g data-control="cap-stage-floor">' + poly([a, b, fb, fa], 'fill="' + (wire ? 'none' : COLORS.stageFloor) + '" stroke="' + (wire ? COLORS.truss : '#4a403b') + '"') + '</g>';
    }
    out += grid(P, wire);
    s.props.forEach((prop) => {
      const sh = PROP_SHAPES[prop.type] ?? PROP_SHAPES.riser;
      if (sh.truss) {
        // Traversenstück: waagrechter Holm auf zwei Stützen, Eckstück zusätzlich mit Schenkel nach hinten.
        const z = sh.h; const t = STAGE.trussThicknessM;
        const a = P(prop.x - sh.w, prop.y, z); const b = P(prop.x + sh.w, prop.y, z);
        const c = P(prop.x + sh.w, prop.y, z - t); const d = P(prop.x - sh.w, prop.y, z - t);
        let g = poly([a, b, c, d], 'fill="' + (wire ? 'none' : '#5d666f') + '" stroke="' + COLORS.truss + '" stroke-width="1.5"');
        if (cameraId !== 'top') {
          [prop.x - sh.w + t, prop.x + sh.w - t].forEach((lx) => {
            const top = P(lx, prop.y, z - t); const bottom = P(lx, prop.y, 0);
            g += '<line x1="' + top.x + '" y1="' + top.y + '" x2="' + bottom.x + '" y2="' + bottom.y + '" stroke="#5d666f" stroke-width="4"/>';
          });
        }
        if (sh.corner) {
          const e1 = P(prop.x - sh.w, prop.y, z); const e2 = P(prop.x - sh.w, prop.y + sh.w, z);
          const e3 = P(prop.x - sh.w + t, prop.y + sh.w, z); const e4 = P(prop.x - sh.w + t, prop.y, z);
          g += poly([e1, e2, e3, e4], 'fill="' + (wire ? 'none' : '#5d666f') + '" stroke="' + COLORS.truss + '" stroke-width="1.5"');
        }
        out += '<g data-control="cap-prop" data-prop-type="' + prop.type + '">' + g + '</g>';
        return;
      }
      const w = sh.w; const dpt = sh.d;
      const p1 = P(prop.x - w, prop.y - dpt, sh.h); const p2 = P(prop.x + w, prop.y - dpt, sh.h);
      const p3 = P(prop.x + w, prop.y + dpt, sh.h); const p4 = P(prop.x - w, prop.y + dpt, sh.h);
      let g = poly([p1, p2, p3, p4], 'fill="' + (wire ? 'none' : '#4a4440') + '" stroke="#7a716b"');
      if (cameraId !== 'top') {
        g += poly([p1, p2, P(prop.x + w, prop.y - dpt, 0), P(prop.x - w, prop.y - dpt, 0)], 'fill="' + (wire ? 'none' : '#3a3532') + '" stroke="#7a716b"');
      }
      out += '<g data-control="cap-prop" data-prop-type="' + prop.type + '">' + g + '</g>';
    });

  }
  if (s.layersVisible.truss) {
    [STAGE.trussY, STAGE.backTrussY].forEach((ty, index) => {
      const h = STAGE.trussHeightM; const t = STAGE.trussThicknessM;
      const a = P(STAGE.trussFromX, ty, h); const b = P(STAGE.trussToX, ty, h);
      const c = P(STAGE.trussToX, ty, h - t); const d = P(STAGE.trussFromX, ty, h - t);
      const ctrl = index === 0 ? 'cap-truss' : 'cap-truss-back';
      out += '<g data-control="' + ctrl + '" class="cap-truss' + (s.armedType && index === 0 ? ' is-drop' : '') + '">';
      out += poly([a, b, c, d], 'fill="' + (wire ? 'none' : '#5d666f') + '" stroke="' + COLORS.truss + '" stroke-width="1.5"');
      // Diagonalen der Traverse
      const steps = 20;
      for (let i = 0; i < steps; i++) {
        const x1 = lerp(STAGE.trussFromX, STAGE.trussToX, i / steps);
        const x2 = lerp(STAGE.trussFromX, STAGE.trussToX, (i + 1) / steps);
        const p1 = i % 2 ? P(x1, ty, h) : P(x1, ty, h - t);
        const p2 = i % 2 ? P(x2, ty, h - t) : P(x2, ty, h);
        out += '<line x1="' + p1.x + '" y1="' + p1.y + '" x2="' + p2.x + '" y2="' + p2.y + '" stroke="' + COLORS.truss + '" stroke-width="1"/>';
      }
      if (cameraId !== 'top') {
        [STAGE.trussFromX, STAGE.trussToX].forEach((lx) => {
          const top = P(lx, ty, h - t); const bottom = P(lx, ty, 0);
          out += '<line x1="' + top.x + '" y1="' + top.y + '" x2="' + bottom.x + '" y2="' + bottom.y + '" stroke="#5d666f" stroke-width="4"/>';
        });
      }
      // Unsichtbare, große Trefferfläche zum Platzieren
      if (index === 0) {
        out += poly([P(STAGE.trussFromX - 0.5, ty, h + 0.6), P(STAGE.trussToX + 0.5, ty, h + 0.6), P(STAGE.trussToX + 0.5, ty, h - t - 0.6), P(STAGE.trussFromX - 0.5, ty, h - t - 0.6)], 'fill="transparent" class="cap-drop-hit"');
      }
      out += '</g>';
    });
  }
  return out;
}

function aimPoint(f) {
  const a = VIEW.aim;
  const panOff = ((f.pan - a.center) / a.center) * a.panReachM;
  const tiltOff = ((f.tilt - a.center) / a.center) * a.tiltReachM;
  return { x: f.x + panOff, y: Math.max(0.2, Math.min(STAGE.depthM, f.y - tiltOff * 0.6)), z: 0 };
}

function beams(P, s, cameraId, uid) {
  if (!s.layersVisible.fixtures) return '';
  const wire = s.wireframe || s.viewMode === 'plan';
  const haze = s.haze / 100;
  const exposure = lerp(VIEW.exposure.min, VIEW.exposure.max, s.exposure / 100);
  let out = '';
  s.fixtures.forEach((f) => {
    const item = itemById(f.type);
    const top = P(f.x, f.y, f.z);
    const aim = aimPoint(f);
    const width = (f.beam / 100) * VIEW.beam.spread * 6 + VIEW.beam.minWidth;
    const color = rgb(f.color);
    const level = (f.intensity / 100) * exposure;
    if (cameraId === 'top') {
      const c = P(aim.x, aim.y, 0);
      const r = width * 62 * c.k * 0.6;
      out += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="' + r + '" ry="' + r * 0.8 + '" fill="' + (wire ? 'none' : color) + '" fill-opacity="' + (wire ? 0 : 0.35 * level) + '" stroke="' + color + '" stroke-opacity="0.8" stroke-dasharray="' + (wire ? '4 3' : 'none') + '"/>';
      out += '<line x1="' + top.x + '" y1="' + top.y + '" x2="' + c.x + '" y2="' + c.y + '" stroke="' + color + '" stroke-opacity="0.7" stroke-dasharray="3 3"/>';
      return;
    }
    const l = P(aim.x - width, aim.y, 0); const r = P(aim.x + width, aim.y, 0);
    const c = P(aim.x, aim.y, 0);
    if (wire) {
      out += '<line x1="' + top.x + '" y1="' + top.y + '" x2="' + l.x + '" y2="' + l.y + '" stroke="' + color + '" stroke-opacity="0.6" stroke-dasharray="4 3"/>';
      out += '<line x1="' + top.x + '" y1="' + top.y + '" x2="' + r.x + '" y2="' + r.y + '" stroke="' + color + '" stroke-opacity="0.6" stroke-dasharray="4 3"/>';
      return;
    }
    const cone = lerp(VIEW.haze.coneOpacityMin, VIEW.haze.coneOpacityMax, haze) * level;
    out += poly([top, l, r], 'fill="url(#' + uid + '-g-' + f.id + ')" fill-opacity="' + Math.min(1, cone).toFixed(3) + '" filter="url(#' + uid + '-blur)"');
    const rx = Math.abs(r.x - l.x) / 2;
    out += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="' + rx + '" ry="' + rx * 0.32 + '" fill="' + color + '" fill-opacity="' + Math.min(1, VIEW.beam.floorOpacity * level).toFixed(3) + '" filter="url(#' + uid + '-blur)"/>';
    void item;
  });
  return out;
}

function fixtureShapes(P, s) {
  if (!s.layersVisible.fixtures) return '';
  const wire = s.wireframe || s.viewMode === 'plan';
  let out = '';
  s.fixtures.forEach((f, index) => {
    const item = itemById(f.type) ?? {};
    const p = P(f.x, f.y, f.z);
    const size = (VIEW.fixtureSize[item.shape] ?? 14) * p.k;
    const isSel = f.id === s.selectedId;
    const color = rgb(f.color);
    const lit = wire ? 'none' : (f.intensity > 0 ? color : '#222');
    out += '<g class="cap-fixture' + (isSel ? ' is-selected' : '') + '" data-control="cap-fixture" data-fixture="' + f.id + '" tabindex="0" role="button" aria-label="' + esc(item.label ?? f.type) + ' ' + (index + 1) + '">';
    out += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + size * 1.6 + '" fill="transparent"/>';
    if (item.shape === 'head') {
      out += '<rect x="' + (p.x - size * 0.8) + '" y="' + (p.y - size * 1.1) + '" width="' + size * 1.6 + '" height="' + size * 0.5 + '" rx="2" fill="' + (wire ? 'none' : '#1a1c20') + '" stroke="#8b939c"/>';
      out += '<rect x="' + (p.x - size * 0.55) + '" y="' + (p.y - size * 0.6) + '" width="' + size * 1.1 + '" height="' + size * 1.4 + '" rx="' + size * 0.3 + '" fill="' + (wire ? 'none' : '#2b2f35') + '" stroke="#8b939c"/>';
      out += '<circle cx="' + p.x + '" cy="' + (p.y + size * 0.75) + '" r="' + size * 0.38 + '" fill="' + lit + '" stroke="#aab2bb"/>';
    } else if (item.shape === 'blinder') {
      out += '<rect x="' + (p.x - size) + '" y="' + (p.y - size * 0.45) + '" width="' + size * 2 + '" height="' + size * 0.9 + '" rx="2" fill="' + (wire ? 'none' : '#2b2f35') + '" stroke="#8b939c"/>';
      [-0.5, 0.5].forEach((o) => { out += '<circle cx="' + (p.x + o * size) + '" cy="' + p.y + '" r="' + size * 0.32 + '" fill="' + lit + '"/>'; });
    } else {
      out += '<rect x="' + (p.x - size * 0.6) + '" y="' + (p.y - size * 0.8) + '" width="' + size * 1.2 + '" height="' + size * 1.3 + '" rx="3" fill="' + (wire ? 'none' : '#2b2f35') + '" stroke="#8b939c"/>';
      out += '<ellipse cx="' + p.x + '" cy="' + (p.y + size * 0.5) + '" rx="' + size * 0.55 + '" ry="' + size * 0.22 + '" fill="' + lit + '"/>';
    }
    if (isSel) out += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + size * 1.45 + '" fill="none" stroke="' + COLORS.select + '" stroke-width="2.5" class="cap-sel-ring"/>';
    const label = (index + 1) + ' · ' + STAGE.universe + '.' + String(f.address).padStart(3, '0');
    out += '<text x="' + p.x + '" y="' + (p.y - VIEW.labelOffset * p.k) + '" text-anchor="middle" class="cap-fix-label" fill="' + (isSel ? COLORS.select : '#d5dae0') + '">' + label + '</text>';
    out += '</g>';
  });
  return out;
}

function defs(s, uid) {
  const blur = VIEW.quality[s.quality]?.blur ?? 0;
  let out = '<defs><filter id="' + uid + '-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + blur + '"/></filter>';
  s.fixtures.forEach((f) => {
    const c = rgb(f.color);
    out += '<linearGradient id="' + uid + '-g-' + f.id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c + '" stop-opacity="0.95"/><stop offset="1" stop-color="' + c + '" stop-opacity="0.25"/></linearGradient>';
  });
  out += '<linearGradient id="' + uid + '-hall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + COLORS.backdrop + '"/><stop offset="1" stop-color="' + COLORS.hall + '"/></linearGradient>';
  return out + '</defs>';
}

function scene(s, cameraId, box, uid, mode) {
  const P = projector(cameraId, box);
  const ambient = lerp(VIEW.ambient.min, VIEW.ambient.max, s.ambient / 100);
  const exposure = lerp(VIEW.exposure.min, VIEW.exposure.max, s.exposure / 100);
  const plan = mode === 'plan';
  const floorHit = [P(0, 0, 0), P(STAGE.widthM, 0, 0), P(STAGE.widthM, STAGE.depthM, 0), P(0, STAGE.depthM, 0)];
  let out = '<g class="cap-scene" data-camera="' + cameraId + '">';
  out += '<rect x="' + box.x + '" y="' + box.y + '" width="' + box.w + '" height="' + box.h + '" fill="' + (plan ? '#1a222c' : 'url(#' + uid + '-hall)') + '" data-control="cap-viewport-bg"/>';
  // Platzierungsfläche auf dem Bühnenboden liegt hinter den Traversen, damit die Traverse anklickbar bleibt.
  out += '<g data-control="cap-stage-drop" class="cap-stage-drop' + (s.armedType ? ' is-drop' : '') + '">' + poly(floorHit, 'fill="transparent"') + '</g>';
  out += '<g opacity="' + Math.min(1.2, ambient * exposure).toFixed(2) + '">' + stageAndTruss(P, { ...s, viewMode: plan ? 'plan' : s.viewMode }, cameraId) + '</g>';
  // Lichtkegel lassen Klicks durch, damit der Bühnenboden zum Platzieren getroffen wird.
  if (!plan) out += '<g pointer-events="none">' + beams(P, s, cameraId, uid) + '</g>';
  else out += '<g pointer-events="none">' + beams(P, { ...s, viewMode: 'plan' }, 'top', uid) + '</g>';
  // Platzierungsfläche auf dem Bühnenboden
  out += fixtureShapes(P, plan ? { ...s, viewMode: 'plan' } : s);
  if (!plan && s.haze > 0 && !s.wireframe) {
    out += '<rect x="' + box.x + '" y="' + box.y + '" width="' + box.w + '" height="' + box.h + '" fill="#cfd8e3" fill-opacity="' + (VIEW.haze.maxOpacity * s.haze / 100 * 0.5).toFixed(3) + '" pointer-events="none"/>';
  }
  if (s.armedType) {
    const item = itemById(s.armedType);
    out += '<text x="' + (box.x + box.w / 2) + '" y="' + (box.y + 28) + '" text-anchor="middle" class="cap-armed-hint">' + esc(item?.label ?? '') + ': ' + TEXT.libraryArmed + '</text>';
  }
  out += '</g>';
  return out;
}

let uidCounter = 0;
export function renderViewport(s) {
  const uid = 'cap' + (++uidCounter % 2);
  const W = VIEW.width; const H = VIEW.height;
  let body = defs(s, uid);
  if (s.viewMode === 'split') {
    body += scene(s, 'top', { x: 0, y: 0, w: W / 2, h: H }, uid + 'a', 'plan');
    body += scene(s, s.camera === 'top' ? 'foh' : s.camera, { x: W / 2, y: 0, w: W / 2, h: H }, uid + 'b', 'live');
    body += '<line x1="' + W / 2 + '" y1="0" x2="' + W / 2 + '" y2="' + H + '" stroke="#3a3f47" stroke-width="2"/>';
  } else if (s.viewMode === 'plan') {
    body += scene(s, 'top', { x: 0, y: 0, w: W, h: H }, uid, 'plan');
  } else {
    body += scene(s, s.camera, { x: 0, y: 0, w: W, h: H }, uid, 'live');
  }
  // Grosser Hintergrund hinter der Szene: füllt die Fläche, wenn die viewBox über 1000 × 640 hinausgeht.
  body = '<rect x="-4000" y="-4000" width="9000" height="9000" fill="' + COLORS.surround + '" pointer-events="none"/>' + body;
  return '<svg class="cap-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" data-control="cap-viewport">' + body + '</svg>';
}

/**
 * Ansicht auf den Inhalt einpassen: Die viewBox bekommt das Seitenverhältnis der
 * tatsächlichen Fläche und umschliesst VIEW.content vollständig. So nutzt die
 * Bühne den Platz, ohne verzerrt zu werden, und es bleiben keine schwarzen Ränder.
 */
export function fitViewport(svg) {
  const rect = svg.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const c = VIEW.content;
  const aspect = rect.width / rect.height;
  let w = c.width; let h = w / aspect;
  if (h < c.height) { h = c.height; w = h * aspect; }
  const x = c.x + c.width / 2 - w / 2;
  const y = c.y + c.height / 2 - h / 2;
  const vb = [x, y, w, h].map((v) => v.toFixed(2)).join(' ');
  if (svg.getAttribute('viewBox') !== vb) svg.setAttribute('viewBox', vb);
}

/** Bildpunkt im SVG → x in Metern (für die Platzierung). */
export function metersFromPointer(svg, s, clientX) {
  const rect = svg.getBoundingClientRect();
  if (!rect.width || !rect.height) return STAGE.widthM / 2;
  const vb = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number);
  const [vbX, vbY, vbW, vbH] = vb.length === 4 && vb[2] > 0 ? vb : [0, 0, VIEW.width, VIEW.height];
  void vbY;
  const k = Math.min(rect.width / vbW, rect.height / vbH);
  const offX = rect.left + (rect.width - vbW * k) / 2;
  let vx = vbX + (clientX - offX) / k;
  let cameraId = s.viewMode === 'plan' ? 'top' : s.camera;
  if (s.viewMode === 'split') {
    if (vx < VIEW.width / 2) { cameraId = 'top'; vx *= 2; }
    else { cameraId = s.camera === 'top' ? 'foh' : s.camera; vx = (vx - VIEW.width / 2) * 2; }
  }
  const cam = VIEW.cameras[cameraId] ?? VIEW.cameras.foh;
  return STAGE.widthM / 2 + (vx - cam.cx) / cam.scaleX;
}
