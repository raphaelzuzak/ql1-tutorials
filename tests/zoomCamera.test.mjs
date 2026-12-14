// Reine Funktionen der Zoom-Bewegung: node tests/zoomCamera.test.mjs
import assert from 'node:assert/strict';
import { poseAt, viewsDiffer, EASINGS } from '../js/zoomAnimation.js';
import { gesturePose, originBounds } from '../js/zoomCamera.js';

const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≉ ${b}`);

// poseAt: Start und Ende exakt, Faktor geometrisch.
const from = { f: 1, x: 100, y: 50 };
const to = { f: 4, x: -300, y: -120 };
assert.deepEqual(poseAt(from, to, 0), from);
for (const key of ['f', 'x', 'y']) close(poseAt(from, to, 1)[key], to[key]);
close(poseAt(from, to, 0.5).f, 2);

// Der Fixpunkt (Inhaltspunkt, der stehen bleibt) bleibt über die ganze Fahrt auf demselben Bildschirmpunkt.
const q = { x: (to.x - from.x) / (from.f - to.f), y: (to.y - from.y) / (from.f - to.f) };
for (let e = 0; e <= 1; e += 0.1) {
  const p = poseAt(from, to, e);
  close(p.x + q.x * p.f, from.x + q.x * from.f, 1e-6);
  close(p.y + q.y * p.f, from.y + q.y * from.f, 1e-6);
}

// Ohne Faktorwechsel: lineares Verschieben.
const pan = poseAt({ f: 2, x: 0, y: 0 }, { f: 2, x: 100, y: 40 }, 0.25);
close(pan.x, 25); close(pan.y, 10); close(pan.f, 2);

// Easing: 0 → 0, 1 → 1, monoton.
for (const fn of Object.values(EASINGS)) {
  close(fn(0), 0); close(fn(1), 1);
  let last = 0;
  for (let t = 0; t <= 1; t += 0.05) { assert.ok(fn(t) >= last - 1e-12); last = fn(t); }
}

assert.equal(viewsDiffer(from, { ...from, x: from.x + 0.2 }, 0.5), false);
assert.equal(viewsDiffer(from, { ...from, x: from.x + 2 }, 0.5), true);

// gesturePose: Der Inhaltspunkt unter dem Startpunkt liegt immer unter dem aktuellen Punkt.
const limits = { min: 1, max: 8 };
const view0 = { f: 2, x: 30, y: 10 };
const a0 = { x: 200, y: 150 };
const a1 = { x: 230, y: 120 };
const g = gesturePose(view0, a0, a1, 2.5, limits);
close(g.f, 5);
close((a1.x - g.x) / g.f, (a0.x - view0.x) / view0.f);
close((a1.y - g.y) / g.f, (a0.y - view0.y) / view0.f);
close(gesturePose(view0, a0, a0, 100, limits).f, limits.max);
close(gesturePose(view0, a0, a0, 0.001, limits).f, limits.min);

// originBounds: passt der Inhalt, mittig; sonst bis zum Rand.
assert.deepEqual(originBounds({ start: 0, size: 500, padStart: 0, padEnd: 0 }, 300), { lo: 100, hi: 100 });
assert.deepEqual(originBounds({ start: 10, size: 500, padStart: 0, padEnd: 0 }, 900), { lo: -390, hi: 10 });

console.log('zoomCamera: OK');
