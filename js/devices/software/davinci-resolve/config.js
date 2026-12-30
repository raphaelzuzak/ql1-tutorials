/**
 * davinci-resolve/config.js – Maße, Texte und Demo-Daten der DaVinci-Resolve-
 * Oberfläche (Blackmagic Design), Video → Software.
 *
 * Designpixel 1440 × 900. Alle Maße gehen über CSS-Variablen (CSS_VARS) an
 * css/davinci-resolve.css; im Zeichencode stehen keine Maße.
 *
 * Aufbau nach dem DaVinci Resolve Reference Manual (Blackmagic Design):
 * Menüleiste, Seiten-Werkzeugleiste, Arbeitsbereich der Seite, Timeline bzw.
 * untere Bereiche, Seitenumschalter unten (Media, Cut, Edit, Fusion, Color,
 * Fairlight, Deliver).
 */
// ANNAHME: Eigene Nachzeichnung ohne Originalgrafiken, Icons oder Logos
// (Text/Unicode statt Symbolen). Farben und Abstände frei an das dunkle
// Resolve-Design angelehnt.

export const DESIGN = { width: 1440, height: 900 };

export const STYLESHEET = 'css/davinci-resolve.css';

export const LAYOUT = {
  menuBarHeight: 26,
  toolbarHeight: 40,
  pageBarHeight: 44,
  pageButtonWidth: 92,
  mediaPoolWidth: 312,
  inspectorWidth: 300,
  editViewerHeight: 330,
  timelineToolbarHeight: 40,
  timelineToolMinWidth: 42,
  rulerHeight: 26,
  videoTrackHeight: 56,
  audioTrackHeight: 48,
  trackHeaderWidth: 150,
  binListWidth: 96,
  colorTopHeight: 400,
  galleryWidth: 240,
  nodeGraphWidth: 420,
  clipStripHeight: 84,
  colorBottomHeight: 250,
  scopesWidth: 400,
  wheelSize: 118,
  deliverSettingsWidth: 380,
  renderQueueWidth: 360,
  fontSize: 13,
  smallFontSize: 11,
  /** Freiraum unten (Designpixel), damit die Zoom-Leiste der App auf niedrigen, breiten Bildschirmen den Seitenumschalter nicht überdeckt. */
  zoomBarReserve: 150
};

/** Seiten im unteren Umschalter. */
export const PAGES = [
  { key: 'media', label: 'Media', icon: '▤' },
  { key: 'cut', label: 'Cut', icon: '✂' },
  { key: 'edit', label: 'Edit', icon: '▥' },
  { key: 'fusion', label: 'Fusion', icon: '◈' },
  { key: 'color', label: 'Color', icon: '◉' },
  { key: 'fairlight', label: 'Fairlight', icon: '♪' },
  { key: 'deliver', label: 'Deliver', icon: '▶|' }
];
export const DEFAULT_PAGE = 'edit';

/** Kurzinfo der Seiten, die im ersten Stand nur dargestellt werden. */
export const PAGE_INFO = {
  media: { title: 'Media', text: 'Hier importierst und organisierst du Material: Ordner durchsuchen, Clips sichten und in den Media Pool übernehmen, Metadaten und Synchronisierung.' },
  cut: { title: 'Cut', text: 'Schneller Schnitt für kurze Projekte: zwei Timelines (Source Tape und Timeline), große Tasten für Insert, Append und Smart Insert.' },
  fusion: { title: 'Fusion', text: 'Node-basiertes Compositing für Effekte, Motion Graphics und Titel. Jeder Effekt ist ein Node, verbunden im Node-Editor.' },
  fairlight: { title: 'Fairlight', text: 'Tonbearbeitung und Mischung: Audiospuren, Mixer, Effekte, Automation und Loudness-Messung.' }
};

export const MENUS = ['DaVinci Resolve', 'File', 'Edit', 'Trim', 'Timeline', 'Clip', 'Mark', 'View', 'Playback', 'Fusion', 'Color', 'Fairlight', 'Workspace', 'Help'];

/** Timeline: Bildrate und Maßstab. */
export const TIMELINE = {
  fps: 25,
  /** Länge der sichtbaren Timeline in Sekunden. */
  seconds: 40,
  pxPerSecond: 30,
  startTimecode: '01:00:00:00',
  startHourSeconds: 3600,
  name: 'Timeline 1'
};

export const TRACKS = [
  { id: 'v2', label: 'V2', kind: 'video' },
  { id: 'v1', label: 'V1', kind: 'video' },
  { id: 'a1', label: 'A1', kind: 'audio' },
  { id: 'a2', label: 'A2', kind: 'audio' }
];

/** Demo-Projekt. Clips: Start und Länge in Sekunden. */
// ANNAHME: Beispielprojekt „Imagefilm“ mit Interview, B-Roll, Titel und Musik.
export const DEMO_CLIPS = [
  { id: 'titel', track: 'v2', name: 'Titel „Imagefilm“', start: 1, length: 4, color: '#8a5a2b', kind: 'title' },
  { id: 'interview', track: 'v1', name: 'Interview_A.mov', start: 0, length: 14, color: '#2f5f8f', kind: 'video' },
  { id: 'stadt', track: 'v1', name: 'B-Roll_Stadt.mov', start: 14, length: 8, color: '#2f7a62', kind: 'video' },
  { id: 'detail', track: 'v1', name: 'B-Roll_Detail.mov', start: 22, length: 8, color: '#5d4f8f', kind: 'video' },
  { id: 'interview-a', track: 'a1', name: 'Interview_A.mov', start: 0, length: 14, color: '#2d6a4a', kind: 'audio' },
  { id: 'musik', track: 'a2', name: 'Musik_Piano.wav', start: 0, length: 30, color: '#345f7a', kind: 'audio' }
];
export const DEFAULT_CLIP = 'interview';
/** Abspielposition zu Beginn (Sekunden). */
export const DEFAULT_PLAYHEAD = 6;

/** Media Pool: Bins und Clips. */
export const BINS = [
  { key: 'master', label: 'Master' },
  { key: 'interview', label: 'Interview' },
  { key: 'broll', label: 'B-Roll' },
  { key: 'audio', label: 'Audio' },
  { key: 'timelines', label: 'Timelines' }
];
export const MEDIA_CLIPS = [
  { id: 'm-interview', bin: 'interview', name: 'Interview_A.mov', shortName: 'Interview A', duration: '02:14:08', color: '#2f5f8f' },
  { id: 'm-interview-b', bin: 'interview', name: 'Interview_B.mov', shortName: 'Interview B', duration: '01:48:12', color: '#2f5f8f' },
  { id: 'm-stadt', bin: 'broll', name: 'B-Roll_Stadt.mov', shortName: 'Stadt B-Roll', duration: '00:21:00', color: '#2f7a62' },
  { id: 'm-detail', bin: 'broll', name: 'B-Roll_Detail.mov', shortName: 'Detail B-Roll', duration: '00:17:15', color: '#5d4f8f' },
  { id: 'm-drohne', bin: 'broll', name: 'B-Roll_Drohne.mov', shortName: 'Drohne', duration: '00:32:04', color: '#3f7a8f' },
  { id: 'm-musik', bin: 'audio', name: 'Musik_Piano.wav', shortName: 'Musik Piano', duration: '01:30:00', color: '#345f7a' },
  { id: 'm-timeline', bin: 'timelines', name: 'Timeline 1', shortName: 'Timeline 1', duration: '00:30:00', color: '#6b6b6b' }
];

/** Werkzeuge der Timeline (Edit-Seite). */
export const TOOLS = [
  { key: 'selection', label: 'Selection Mode', icon: '➤', shortcut: 'A' },
  { key: 'trim', label: 'Trim Edit Mode', icon: '⇥', shortcut: 'T' },
  { key: 'blade', label: 'Blade Edit Mode', icon: '✂', shortcut: 'B' }
];
export const TIMELINE_ACTIONS = [
  { key: 'insert', label: 'Insert Clip', icon: '⤓' },
  { key: 'overwrite', label: 'Overwrite Clip', icon: '↴' },
  { key: 'replace', label: 'Replace Clip', icon: '⇄' },
  { key: 'snap', label: 'Snapping', icon: '⌁' },
  { key: 'marker', label: 'Marker', icon: '⚑' }
];

/** Inspector (Edit-Seite): Reiter und Werte. */
export const INSPECTOR_TABS = ['Video', 'Audio', 'Effects', 'Transition', 'Image', 'File'];

/** Color-Seite. */
export const WHEELS = [
  { key: 'lift', label: 'Lift', hint: 'Schatten' },
  { key: 'gamma', label: 'Gamma', hint: 'Mitteltöne' },
  { key: 'gain', label: 'Gain', hint: 'Lichter' },
  { key: 'offset', label: 'Offset', hint: 'Gesamtbild' }
];
export const WHEEL_VALUES = {
  /** Neutraler Wert der Regler unter den Rädern (Resolve zeigt 0.00 bzw. 25.00 für Offset – hier einheitlich 0.00). */
  neutral: 0,
  min: -1,
  max: 1,
  step: 0.05,
  decimals: 2,
  /** Änderung pro gezogenem Designpixel (senkrecht) am Rad bzw. Regler. */
  perPixel: 0.01
};
// ANNAHME: Einheitliche neutrale Anzeige 0.00 für alle vier Regler.
export const NODES = [
  { id: 1, label: '01', name: 'Korrektur' },
  { id: 2, label: '02', name: 'Look' }
];
export const COLOR_PALETTE = [
  { key: 'wheels', label: 'Primaries · Wheels' },
  { key: 'curves', label: 'Curves' },
  { key: 'qualifier', label: 'Qualifier' },
  { key: 'window', label: 'Window' },
  { key: 'tracker', label: 'Tracker' }
];
export const SCOPES = [
  { key: 'parade', label: 'Parade' },
  { key: 'waveform', label: 'Waveform' },
  { key: 'vectorscope', label: 'Vectorscope' },
  { key: 'histogram', label: 'Histogram' }
];

/** Deliver-Seite. */
export const RENDER_PRESETS = [
  { key: 'custom', label: 'Custom Export' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'vimeo', label: 'Vimeo' },
  { key: 'tiktok', label: 'TikTok' },
  { key: 'prores', label: 'ProRes Master' },
  { key: 'h265', label: 'H.265 Master' }
];
export const FORMATS = ['MP4', 'QuickTime', 'MXF OP1A'];
export const CODECS = {
  MP4: ['H.264', 'H.265'],
  QuickTime: ['H.264', 'Apple ProRes 422 HQ', 'Apple ProRes 4444'],
  'MXF OP1A': ['DNxHR HQ', 'Apple ProRes 422 HQ']
};
export const RESOLUTIONS = ['1920 × 1080 HD', '3840 × 2160 UHD', '1280 × 720 HD'];
export const DEFAULT_RENDER = {
  preset: 'custom',
  fileName: 'Timeline 1',
  location: 'Filme/Export',
  renderWhat: 'Single clip',
  format: 'QuickTime',
  codec: 'Apple ProRes 422 HQ',
  resolution: '1920 × 1080 HD',
  frameRate: '25'
};
/** Vorgaben der Presets. */
export const PRESET_SETTINGS = {
  youtube: { format: 'MP4', codec: 'H.264', resolution: '1920 × 1080 HD' },
  vimeo: { format: 'MP4', codec: 'H.264', resolution: '1920 × 1080 HD' },
  tiktok: { format: 'MP4', codec: 'H.264', resolution: '1920 × 1080 HD' },
  prores: { format: 'QuickTime', codec: 'Apple ProRes 422 HQ', resolution: '1920 × 1080 HD' },
  h265: { format: 'MP4', codec: 'H.265', resolution: '3840 × 2160 UHD' }
};
export const RENDER = {
  /** Dauer eines simulierten Render-Durchlaufs pro Job (ms). */
  jobMs: 3000,
  tickMs: 100,
  percent: 100
};

/** Wiedergabe. */
export const PLAYBACK = { tickMs: 40, msPerSecond: 1000 };

const L = LAYOUT;
export const CSS_VARS = {
  'dr-width': DESIGN.width,
  'dr-height': DESIGN.height,
  'dr-menu-h': L.menuBarHeight,
  'dr-toolbar-h': L.toolbarHeight,
  'dr-pagebar-h': L.pageBarHeight,
  'dr-page-w': L.pageButtonWidth,
  'dr-pool-w': L.mediaPoolWidth,
  'dr-insp-w': L.inspectorWidth,
  'dr-viewer-h': L.editViewerHeight,
  'dr-tltool-h': L.timelineToolbarHeight,
  'dr-tltool-w': L.timelineToolMinWidth,
  'dr-ruler-h': L.rulerHeight,
  'dr-vtrack-h': L.videoTrackHeight,
  'dr-atrack-h': L.audioTrackHeight,
  'dr-thead-w': L.trackHeaderWidth,
  'dr-bin-w': L.binListWidth,
  'dr-color-top-h': L.colorTopHeight,
  'dr-gallery-w': L.galleryWidth,
  'dr-nodes-w': L.nodeGraphWidth,
  'dr-strip-h': L.clipStripHeight,
  'dr-color-bottom-h': L.colorBottomHeight,
  'dr-scopes-w': L.scopesWidth,
  'dr-wheel': L.wheelSize,
  'dr-deliver-w': L.deliverSettingsWidth,
  'dr-queue-w': L.renderQueueWidth,
  'dr-font': L.fontSize,
  'dr-font-small': L.smallFontSize,
  'dr-sec-w': TIMELINE.pxPerSecond,
  'dr-seconds': String(TIMELINE.seconds),
  'dr-zoombar-reserve': L.zoomBarReserve
};
