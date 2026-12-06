/**
 * devices/config.js – Geräteauswahl (QL1, Chamsys QuickQ 20, MagicQ MQ250M,
 * MA Lighting grandMA3 light, Video: ATEM Mini Pro, Beamer, Monitor, Midas M32).
 *
 * Jedes Gerät ist über den URL-Hash erreichbar. Das QL1 bleibt Standard und
 * behält seine eigenen Ansichts-Hashes (#front, #rear, #stagemix, ohne Hash).
 * Die weiteren Pulte haben je eine Ansicht (#quickq20, #mq250m, #gma3light).
 * Maße der Pulte stehen NICHT hier, sondern in der config.js des Geräts.
 */

/** ID des Standardgeräts (unbekannte Hashes landen hier). */
export const DEFAULT_DEVICE = 'ql1';

/**
 * Reihenfolge = Reihenfolge der Knöpfe im Header.
 * @type {Array<{ id: string, label: string, title: string, subtitle: string,
 *                hashes: string[], linkHash: string, shortLabel?: string, module?: string,
 *                category?: string, subcategory?: string }>}
 *  hashes    alle Hash-Namen, die zu diesem Gerät gehören
 *  linkHash  Hash, den der Geräteknopf setzt
 *  shortLabel  optional: Kurzform, wenn der Header sonst umbrechen würde
 *              (Tablet/Telefon, siehe fitSwitcher in index.js)
 *  category, subcategory  Einordnung in der Geräteauswahl (IDs aus categories.js,
 *            klein geschrieben): category 'audio' | 'licht' | 'video', z. B.
 *            subcategory 'consoles', 'regien', 'beamer', 'screens'. Hersteller und
 *            Suchbegriffe optional als manufacturer / keywords (sonst categoryMap.js)
 *  placements  optional: weitere Einordnungen ({ category, subcategory, note?, linkHash? })
 *  status    optional: 'soon' = in der Liste grau, nicht wählbar, ohne Routing;
 *            Standard und Freischalten: 'live' (hashes, linkHash, title, subtitle, module)
 *  module    Pfad (relativ zu js/devices/) des Gerätemoduls; QL1 hat keines,
 *            es wird weiterhin von js/app.js aufgebaut
 */
export const DEVICES = [
  {
    id: 'ql1',
    label: 'QL1',
    title: 'Yamaha QL1 – Interactive Tutorials',
    subtitle: 'Modulare Lernoberfläche',
    hashes: ['', 'front', 'rear', 'stagemix'],
    linkHash: 'front',
    category: 'audio',
    subcategory: 'consoles'
  },
  {
    id: 'midas-m32',
    label: 'Midas M32',
    shortLabel: 'M32',
    title: 'Midas M32 – Interactive Tutorials',
    subtitle: 'Digitalmischpult · 32 Kanäle, 25 Busse, Touchscreen',
    hashes: ['midas-m32', 'm32'],
    linkHash: 'midas-m32',
    category: 'audio',
    subcategory: 'consoles',
    manufacturer: 'Midas',
    keywords: ['midas', 'm32', 'm32r', 'mischpult', 'digital mixer'],
    module: './midas/m32/device.js'
  },
  {
    id: 'quickq20',
    label: 'QuickQ 20',
    shortLabel: 'QQ 20',
    title: 'Chamsys QuickQ 20 – Interactive Tutorials',
    subtitle: 'Lichtpult · Touchscreen, 20 Fixture- und 10 Playback-Fader',
    hashes: ['quickq20'],
    linkHash: 'quickq20',
    category: 'licht',
    subcategory: 'consoles',
    module: './chamsys/quickq20/device.js'
  },
  {
    id: 'mq250m',
    label: 'MQ250M',
    title: 'Chamsys MagicQ MQ250M – Interactive Tutorials',
    subtitle: 'Lichtpult · 15″-Touchscreen, 10 Motorfader, 10 Encoder-Playbacks',
    hashes: ['mq250m'],
    linkHash: 'mq250m',
    category: 'licht',
    subcategory: 'consoles',
    module: './chamsys/mq250m/device.js'
  },
  {
    id: 'gma3light',
    label: 'grandMA3 light',
    shortLabel: 'MA3',
    title: 'MA Lighting grandMA3 light – Interactive Tutorials',
    subtitle: 'Lichtpult · 2 × 15,6″-Multitouch, 15 Motorfader, 60 Executoren, 5 Dual-Encoder',
    hashes: ['gma3light'],
    linkHash: 'gma3light',
    category: 'licht',
    subcategory: 'consoles',
    module: './ma/grandma3light/device.js'
  },
  // --- Video: Regien, Beamer, Screens (AV-Bausteine in js/devices/av/) ---------
  {
    id: 'atem-mini-pro',
    label: 'ATEM',
    title: 'Blackmagic ATEM Mini Pro – Interactive Tutorials',
    subtitle: 'Videoregie · 4 HDMI-Eingänge, Program/Preview, Aufnahme & Stream',
    hashes: ['atem-mini-pro', 'atem', 'videoregie'],
    linkHash: 'atem-mini-pro',
    module: './blackmagic/atem-mini-pro/device.js',
    category: 'video',
    subcategory: 'regien',
    manufacturer: 'Blackmagic Design',
    keywords: ['atem', 'atem mini', 'blackmagic', 'videoregie', 'bildmischer', 'video switcher', 'mischer', 'program', 'preview', 'stream', 'livestream']
  },
  {
    id: 'beamer',
    label: 'Beamer',
    title: 'Beamer (Epson EB-Serie) – Interactive Tutorials',
    subtitle: 'Projektor · Trapezkorrektur, Zoom/Fokus, Quelle, Fernbedienung',
    hashes: ['beamer', 'epson-eb', 'projektor'],
    linkHash: 'beamer',
    module: './epson/eb-projector/device.js',
    category: 'video',
    subcategory: 'beamer',
    manufacturer: 'Epson',
    keywords: ['beamer', 'projektor', 'projector', 'epson', 'eb', 'leinwand', 'keystone', 'trapez']
  },
  {
    id: 'monitor',
    label: 'Monitor',
    title: 'Monitor mit OSD (generisch) – Interactive Tutorials',
    subtitle: 'Screen · Eingang, Bildmodus, Helligkeit/Kontrast, Farbtemperatur/Gamma, Skalierung',
    hashes: ['monitor', 'screen', 'osd-monitor'],
    linkHash: 'monitor',
    module: './generic/osd-monitor/device.js',
    category: 'video',
    subcategory: 'screens',
    manufacturer: 'generisch',
    keywords: ['monitor', 'screen', 'bildschirm', 'display', 'osd', 'kalibrieren', 'farbtemperatur', 'gamma']
  }
];

/**
 * Skalierung und Desktop-Layout der Geräteansichten (gemeinsamer Skalierer
 * js/scaling.js). Gilt für alle weiteren Pulte (Chamsys, MA); das QL1 nutzt weiterhin
 * LAYOUT in js/config.js. js/devices/index.js setzt diese Werte als
 * CSS-Variablen, css/devices.css wendet sie bei body[data-layout="wide"] an.
 */
export const DEVICE_VIEW = {
  /**
   * Obergrenze der Anpassung an den Platz. > 1 erlaubt, dass die Pulte auf
   * großen Monitoren größer als ihre Designgröße gezeichnet werden
   * (2 reicht für 2560 × 1440 und darüber).
   */
  maxScale: 2,
  /** Chat-Panel rechts (nur Desktop, "wide"): schmaler als beim QL1, damit das Pult mehr Platz bekommt. */
  chat: {
    /** Breite als Anteil der Fensterbreite (in vw) … */
    widthVw: 22,
    /** … mindestens und höchstens so viele Pixel. */
    minPx: 280,
    maxPx: 340
  },
  /** Innenabstand um das Pult (Desktop); QL1 und mobil: 1rem bzw. 0.5rem aus app.css. */
  viewPaddingPx: 8,
  /** Vertikaler Innenabstand der Kopfzeile (Desktop); spart Höhe für das Pult. */
  headerPaddingYPx: 6
};
