/**
 * zoomCamera.js – Eine einzige Transform für jede Zoom-Bewegung.
 *
 * Ursache des früheren Ruckelns: Pro Frame wurden Zoomfaktor (Layout:
 * Hüllengröße, Zentrierung per margin:auto, Scrollbereich) UND scrollLeft/Top
 * (auf ganze Pixel gerundet, vom Scrollbereich begrenzt) neu gesetzt – das
 * Layout rechnete bei jedem Frame, und Skalierung und Scrollen arbeiteten
 * gegeneinander (das Ziel wanderte erst weg und dann zurück).
 *
 * Jetzt: Das Layout wird EINMAL auf den Endzustand gesetzt (Zoomwert +
 * Scrollposition, wie bisher gemessen). Die Fahrt dorthin ist nur noch eine
 * transform (translate + scale, transform-origin 0 0, will-change) auf der
 * Hülle der Ansicht – GPU-tauglich, ohne Layout, ohne Lesen pro Frame, mit
 * Bruchteil-Pixeln. Am Ende wird die Transform entfernt; Layout und Anzeige
 * sind dann identisch (kein Sprung). Das gilt für Zonen-Zoom, Gesamtansicht,
 * +/− sowie Pinch und Strg+Rad (Geste: Transform live, Layout erst am Ende).
 *
 * Während der Bewegung sperrt der Bereich das Scrollen (overflow hidden,
 * Scrollleistenbreite wird als Padding ersetzt, damit sich nichts verschiebt).
 * Alle Werte: ZOOM_GUIDE.motion (js/config.js).
 */
import { ZOOM_GUIDE } from './config.js';
import { poseAt, viewsDiffer, createTween } from './zoomAnimation.js';

const CLASS_MOVING = 'is-zoom-moving';

/**
 * Erlaubte Lage der oberen linken Ecke (eine Achse) bei Layout mit Scrollen:
 * passt der Inhalt, steht er mittig (lo = hi); sonst darf er bis zum Rand
 * (inkl. Padding) verschoben werden. Reine Funktion (testbar).
 * @param {{ start: number, size: number, padStart: number, padEnd: number }} box  sichtbarer Bereich der Achse
 * @param {number} content  Inhaltsgröße (Bildschirm-Pixel)
 * @returns {{ lo: number, hi: number }}
 */
export function originBounds({ start, size, padStart, padEnd }, content) {
  const free = size - padStart - padEnd;
  if (content <= free) {
    const centered = start + padStart + (free - content) / 2;
    return { lo: centered, hi: centered };
  }
  return { lo: start + size - padEnd - content, hi: start + padStart };
}

/**
 * Ansicht während einer Geste aus Ausgangsansicht und Fingern/Cursor.
 * Der Inhaltspunkt unter dem Startpunkt bleibt unter dem aktuellen Punkt.
 * Reine Funktion (testbar).
 * @param {{ f: number, x: number, y: number }} view0
 * @param {{ x: number, y: number }} anchor0   Startpunkt (Bildschirm)
 * @param {{ x: number, y: number }} anchor    aktueller Punkt (Bildschirm)
 * @param {number} ratio                       Faktoränderung seit dem Start
 * @param {{ min: number, max: number }} limits Faktorgrenzen
 */
export function gesturePose(view0, anchor0, anchor, ratio, limits) {
  const f = Math.min(limits.max, Math.max(limits.min, view0.f * ratio));
  const k = f / view0.f;
  return { f, x: anchor.x - (anchor0.x - view0.x) * k, y: anchor.y - (anchor0.y - view0.y) * k };
}

/**
 * @param {Object} options
 * @param {() => HTMLElement} options.getContainer  scrollender Bereich des aktiven Geräts
 * @param {() => ({ fit: number }|null)} options.getFit  Anpassungsfaktor der aktiven Ansicht
 * @param {(factor: number) => void} options.applyFactor  setzt den Gesamtfaktor und skaliert synchron neu
 * @param {() => void} options.rescale
 * @param {{ min: number, max: number }} options.zoomRange  Zoomwerte (relativ zur Anpassung)
 * @param {number} options.totalMax  Obergrenze des Gesamtfaktors (LAYOUT.scale.totalMax)
 * @param {() => void} [options.onIdle]  Bewegung beendet, Layout = Anzeige (Zustände aktualisieren)
 * @param {() => boolean} [options.reducedMotion]  prefers-reduced-motion: Ausgleich nach Gesten erfolgt dann sofort
 */
export function createZoomCamera({ getContainer, getFit, applyFactor, rescale, zoomRange, totalMax, onIdle, reducedMotion = () => false }) {
  const cfg = ZOOM_GUIDE.motion;
  const tween = createTween();
  /** @type {null|{ kind: 'run'|'gesture', container: HTMLElement, hull: HTMLElement, frame: HTMLElement, base: object, view: object, saved: object, onDone?: () => void }} */
  let active = null;
  let pending = false; // transition() läuft gerade (Layout wird verändert)
  let queuedFrame = 0;

  const frameOf = (container) => container?.querySelector('[data-tut-root]') ?? null;

  /** Ansicht des Layouts (ohne unsere Transform): Faktor und Lage des Bezugsrahmens. */
  function readLayout(container) {
    const frame = frameOf(container);
    const rect = frame.getBoundingClientRect();
    return { f: rect.width / frame.offsetWidth, x: rect.left, y: rect.top };
  }

  /** Aktuelle Ansicht: während der Bewegung die angezeigte, sonst die des Layouts. */
  const current = () => (active ? { ...(active.want ?? active.view) } : readLayout(getContainer()));

  const limits = () => {
    const fit = getFit()?.fit ?? 1;
    return { min: fit * zoomRange.min, max: Math.min(fit * zoomRange.max, Math.max(fit, totalMax)) };
  };

  /** Scrollen sperren, ohne dass sich das Layout verschiebt (Scrollleisten → Padding). */
  function lock(container) {
    const style = getComputedStyle(container);
    const saved = {
      overflow: container.style.overflow, paddingRight: container.style.paddingRight, paddingBottom: container.style.paddingBottom,
      bar: { x: container.offsetWidth - container.clientWidth - parseFloat(style.borderLeftWidth) - parseFloat(style.borderRightWidth),
        y: container.offsetHeight - container.clientHeight - parseFloat(style.borderTopWidth) - parseFloat(style.borderBottomWidth) }
    };
    if (saved.bar.x > 0) container.style.paddingRight = `${parseFloat(style.paddingRight) + saved.bar.x}px`;
    if (saved.bar.y > 0) container.style.paddingBottom = `${parseFloat(style.paddingBottom) + saved.bar.y}px`;
    container.style.overflow = 'hidden';
    return saved;
  }

  function engage(container, base) {
    const frame = frameOf(container);
    const hull = frame.parentElement;
    const saved = lock(container);
    hull.classList.add(CLASS_MOVING);
    active = { kind: 'run', container, hull, frame, base, view: { ...base }, saved };
    return active;
  }

  /** Transform entfernen, Scrollen freigeben. Das Layout bleibt, wie es ist. */
  function release() {
    if (!active) return;
    const { container, hull, saved } = active;
    hull.style.transform = '';
    hull.classList.remove(CLASS_MOVING);
    container.style.overflow = saved.overflow;
    container.style.paddingRight = saved.paddingRight;
    container.style.paddingBottom = saved.paddingBottom;
    if (queuedFrame) { cancelAnimationFrame(queuedFrame); queuedFrame = 0; }
    active = null;
  }

  /** Ansicht `view` über die Transform anzeigen (Layout steht bei active.base). */
  function show(view) {
    const { hull, base } = active;
    active.view = view;
    hull.style.transform = `translate3d(${view.x - base.x}px, ${view.y - base.y}px, 0) scale(${view.f / base.f})`;
  }

  /**
   * Fahrt von `from` nach `to`; das Layout steht bereits bei `to`.
   * @param {{ durationMs: number, easing: string, onDone?: () => void }} options
   */
  function run(container, from, to, { durationMs, easing, onDone }) {
    tween.cancel();
    if (durationMs <= 0 || !viewsDiffer(from, to, cfg.minTravelPx)) { onDone?.(); onIdle?.(); return; }
    engage(container, to);
    active.onDone = onDone;
    show(from);
    tween.run({
      durationMs, easing,
      onFrame: (e) => show(poseAt(from, to, e)),
      onDone: () => { const done = active?.onDone; release(); done?.(); onIdle?.(); }
    });
  }

  /**
   * Layout verändern und dorthin fahren. `change` setzt synchron den
   * Endzustand (Zoomwert, Scrollposition). Start ist die aktuell angezeigte
   * Ansicht – auch mitten in einer Fahrt oder nach Pinch/Scrollen.
   * @param {() => void} change
   * @param {{ durationMs: number, easing: string, onDone?: () => void }} options
   */
  function transition(change, options) {
    const container = getContainer();
    const from = current();
    tween.cancel();
    release();
    pending = true;
    try { change(); } finally { pending = false; }
    run(container, from, readLayout(container), options);
  }

  /** Laufende Fahrt sofort beenden (das Layout steht schon am Ziel). */
  function finish() {
    if (!active) return;
    if (active.kind === 'gesture') { endGesture(0); return; }
    tween.cancel();
    const done = active.onDone;
    release();
    done?.();
    onIdle?.();
  }

  /**
   * Layout auf die angezeigte Ansicht `view` bringen (Zoomwert + Scrollen) und
   * ggf. weich in die tatsächlich erreichbare Lage ausgleichen (Scrollgrenzen).
   */
  function commit(container, view, settleMs, onDone) {
    release();
    pending = true;
    try {
      const { min, max } = limits();
      applyFactor(Math.min(max, Math.max(min, view.f)));
      rescale();
      const layout = readLayout(container);
      container.scrollBy({ left: layout.x - view.x, top: layout.y - view.y, behavior: 'instant' });
    } finally { pending = false; }
    const reached = readLayout(container);
    run(container, view, reached, { durationMs: reducedMotion() ? 0 : settleMs, easing: cfg.settleEasing, onDone });
  }

  /** Aktive Fahrt durch Eingabe des Users abbrechen: angezeigte Ansicht bleibt stehen. */
  function interrupt() {
    if (!active) return;
    if (active.kind === 'gesture') return;
    tween.cancel();
    const { container, view } = active;
    commit(container, view, 0);
  }

  /**
   * Geste (Pinch, Strg+Rad): Die Transform folgt live, das Layout wird erst
   * beim Ende gesetzt. Frames werden gebündelt (höchstens einer pro Frame).
   * @returns {{ view: () => object, limits: () => object, set: (view: object) => void, end: () => void }}
   */
  function beginGesture() {
    if (active?.kind === 'gesture') endGesture(0);
    else interrupt(); // laufende Fahrt: die Geste startet an der angezeigten Ansicht
    tween.cancel();
    const container = getContainer();
    const base = readLayout(container);
    engage(container, base);
    active.kind = 'gesture';
    const bounds = boundsFor(container);
    active.bounds = bounds;
    return {
      view: () => ({ ...(active.want ?? active.view) }),
      limits,
      set(view) {
        if (!active || active.kind !== 'gesture') return;
        active.want = clampOrigin(view, container, bounds);
        if (queuedFrame) return;
        queuedFrame = requestAnimationFrame(() => {
          queuedFrame = 0;
          if (active?.kind === 'gesture') show(active.want);
        });
      },
      end: () => endGesture(cfg.settleMs)
    };
  }

  const boundsFor = (container) => {
    const style = getComputedStyle(container);
    const rect = container.getBoundingClientRect();
    return {
      x: { start: rect.left, size: container.clientWidth, padStart: parseFloat(style.paddingLeft), padEnd: parseFloat(style.paddingRight) },
      y: { start: rect.top, size: container.clientHeight, padStart: parseFloat(style.paddingTop), padEnd: parseFloat(style.paddingBottom) },
      width: container.clientWidth, height: container.clientHeight
    };
  };

  /** Lage so begrenzen, dass der Inhalt höchstens overscrollFraction über den Rand hinaus gezogen wird. */
  function clampOrigin(view, container, bounds) {
    const frame = frameOf(container);
    const slack = { x: bounds.width * cfg.overscrollFraction, y: bounds.height * cfg.overscrollFraction };
    const bx = originBounds(bounds.x, frame.offsetWidth * view.f);
    const by = originBounds(bounds.y, frame.offsetHeight * view.f);
    return {
      f: view.f,
      x: Math.min(bx.hi + slack.x, Math.max(bx.lo - slack.x, view.x)),
      y: Math.min(by.hi + slack.y, Math.max(by.lo - slack.y, view.y))
    };
  }

  function endGesture(settleMs) {
    if (!active || active.kind !== 'gesture') return;
    const { container } = active;
    const view = active.want ?? active.view;
    commit(container, view, settleMs);
  }

  return {
    transition,
    finish,
    interrupt,
    beginGesture,
    current,
    /** true, solange eine Transform angezeigt wird oder das Layout gerade umgestellt wird. */
    isBusy: () => pending || Boolean(active)
  };
}
