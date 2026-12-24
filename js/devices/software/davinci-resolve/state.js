/**
 * davinci-resolve/state.js – Zustand des Demo-Projekts und Aktionen.
 * Seitenwechsel, Timeline (Auswahl, Blade, Playhead), Color (Räder, Nodes)
 * und Deliver (Render-Einstellungen, Render Queue).
 */
import {
  DEFAULT_PAGE, DEFAULT_CLIP, DEFAULT_PLAYHEAD, DEMO_CLIPS, TIMELINE, WHEEL_VALUES,
  DEFAULT_RENDER, PRESET_SETTINGS, CODECS, RENDER, PLAYBACK, NODES
} from './config.js';

const clone = (value) => JSON.parse(JSON.stringify(value));
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Sekunden → Timecode HH:MM:SS:FF (Start bei 01:00:00:00). */
export function timecode(seconds) {
  const total = Math.max(0, seconds) + TIMELINE.startHourSeconds;
  const frames = Math.floor((total % 1) * TIMELINE.fps + 1e-6);
  const s = Math.floor(total);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames)}`;
}

const neutralWheels = () => Object.fromEntries(['lift', 'gamma', 'gain', 'offset'].map((k) => [k, WHEEL_VALUES.neutral]));

export function createResolveState() {
  const listeners = new Set();
  const emit = () => listeners.forEach((fn) => fn());
  let playTimer = null;
  let renderTimer = null;
  let splitCounter = 0;

  const fresh = () => ({
    page: DEFAULT_PAGE,
    tool: 'selection',
    bin: 'master',
    inspector: true,
    mediaPool: true,
    selectedClip: DEFAULT_CLIP,
    clips: clone(DEMO_CLIPS),
    playhead: DEFAULT_PLAYHEAD,
    playing: false,
    color: { wheels: neutralWheels(), node: 1, scope: 'parade', palette: 'wheels' },
    deliver: { ...DEFAULT_RENDER, queue: [], rendering: false, formatMenu: null }
  });
  let state = fresh();

  const stopPlay = () => { clearInterval(playTimer); playTimer = null; state.playing = false; };
  const stopRender = () => { clearInterval(renderTimer); renderTimer = null; state.deliver.rendering = false; };
  const clipEnd = () => Math.max(...state.clips.map((c) => c.start + c.length));

  const actions = {
    setPage(page) { if (state.page !== page) { state.page = page; emit(); } },
    setTool(tool) { state.tool = tool; emit(); },
    setBin(bin) { state.bin = bin; emit(); },
    toggleInspector() { state.inspector = !state.inspector; emit(); },
    toggleMediaPool() { state.mediaPool = !state.mediaPool; emit(); },
    selectClip(id) {
      if (state.clips.some((c) => c.id === id)) { state.selectedClip = id; emit(); }
    },
    setPlayhead(seconds) { state.playhead = clamp(seconds, 0, TIMELINE.seconds); emit(); },
    /**
     * Klick auf einen Clip in der Timeline: mit dem Blade wird der Clip an der
     * Klickposition geteilt (Resolve: Blade schneidet dort, wo man klickt),
     * sonst wird er ausgewählt.
     */
    clipClicked(id, seconds) {
      const clip = state.clips.find((c) => c.id === id);
      if (!clip) return;
      if (state.tool === 'blade') {
        const at = Math.round(seconds * TIMELINE.fps) / TIMELINE.fps;
        if (at > clip.start + 1 / TIMELINE.fps && at < clip.start + clip.length - 1 / TIMELINE.fps) {
          splitCounter++;
          const right = { ...clip, id: `${clip.id}-b${splitCounter}`, start: at, length: clip.start + clip.length - at };
          clip.length = at - clip.start;
          if (!/ \(\d+\)$/.test(right.name)) right.name = `${right.name}`;
          state.clips.push(right);
          state.selectedClip = right.id;
          state.playhead = at;
        }
      } else {
        state.selectedClip = id;
      }
      emit();
    },
    play() {
      if (state.playing) { stopPlay(); emit(); return; }
      if (state.playhead >= clipEnd()) state.playhead = 0;
      state.playing = true;
      let last = performance.now();
      playTimer = setInterval(() => {
        const now = performance.now();
        state.playhead += (now - last) / PLAYBACK.msPerSecond;
        last = now;
        if (state.playhead >= clipEnd()) { state.playhead = clipEnd(); stopPlay(); }
        emit();
      }, PLAYBACK.tickMs);
      emit();
    },
    stop() { stopPlay(); emit(); },
    toStart() { stopPlay(); state.playhead = 0; emit(); },
    toEnd() { stopPlay(); state.playhead = clipEnd(); emit(); },

    setWheel(key, value) {
      if (!(key in state.color.wheels)) return;
      state.color.wheels[key] = Math.round(clamp(value, WHEEL_VALUES.min, WHEEL_VALUES.max) * 100) / 100;
      emit();
    },
    nudgeWheel(key, direction) { actions.setWheel(key, state.color.wheels[key] + direction * WHEEL_VALUES.step); },
    resetWheels() { state.color.wheels = neutralWheels(); emit(); },
    selectNode(id) { if (NODES.some((n) => n.id === id)) { state.color.node = id; emit(); } },
    setScope(scope) { state.color.scope = scope; emit(); },

    setPreset(preset) {
      state.deliver.preset = preset;
      Object.assign(state.deliver, PRESET_SETTINGS[preset] ?? {});
      state.deliver.formatMenu = null;
      emit();
    },
    toggleMenu(menu) { state.deliver.formatMenu = state.deliver.formatMenu === menu ? null : menu; emit(); },
    closeMenu() { if (state.deliver.formatMenu) { state.deliver.formatMenu = null; emit(); } },
    setFormat(format) {
      if (!CODECS[format]) return;
      state.deliver.format = format;
      if (!CODECS[format].includes(state.deliver.codec)) state.deliver.codec = CODECS[format][0];
      state.deliver.preset = 'custom';
      state.deliver.formatMenu = null;
      emit();
    },
    setCodec(codec) {
      state.deliver.codec = codec;
      state.deliver.preset = 'custom';
      state.deliver.formatMenu = null;
      emit();
    },
    addToQueue() {
      const d = state.deliver;
      d.queue.push({
        id: d.queue.length + 1,
        name: d.fileName,
        preset: d.preset,
        format: d.format,
        codec: d.codec,
        resolution: d.resolution,
        progress: 0,
        status: 'Bereit'
      });
      d.formatMenu = null;
      emit();
    },
    renderAll() {
      const pending = () => state.deliver.queue.find((j) => j.status !== 'Fertig');
      if (state.deliver.rendering || !pending()) return;
      state.deliver.rendering = true;
      let job = pending();
      job.status = 'Rendert';
      let last = performance.now();
      renderTimer = setInterval(() => {
        const now = performance.now();
        job.progress = Math.min(RENDER.percent, job.progress + ((now - last) / RENDER.jobMs) * RENDER.percent);
        last = now;
        if (job.progress >= RENDER.percent) {
          job.status = 'Fertig';
          job = pending();
          if (!job) { stopRender(); emit(); return; }
          job.status = 'Rendert';
        }
        emit();
      }, RENDER.tickMs);
      emit();
    },
    finishRender() {
      stopRender();
      state.deliver.queue.forEach((j) => { j.progress = RENDER.percent; j.status = 'Fertig'; });
      emit();
    },
    clearQueue() { stopRender(); state.deliver.queue = []; emit(); },

    reset() {
      stopPlay();
      stopRender();
      splitCounter = 0;
      state = fresh();
      emit();
    }
  };

  return {
    get: () => state,
    actions,
    clip: (id) => state.clips.find((c) => c.id === id),
    onChange(listener) { listeners.add(listener); return () => listeners.delete(listener); }
  };
}
