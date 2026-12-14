/**
 * devices/config.js – Geräteauswahl.
 */

export const DEFAULT_DEVICE = 'ql1';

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
    id: 'dante-controller',
    label: 'Dante Controller',
    title: 'Dante Controller – Interactive Tutorials',
    subtitle: 'Routing und Patching für Dante-Netzwerke',
    hashes: ['dante-controller', 'dante'],
    linkHash: 'dante-controller',
    category: 'audio',
    subcategory: 'software',
    manufacturer: 'Audinate',
    keywords: ['dante', 'controller', 'audinate', 'routing', 'patch', 'network', 'rio', 'clock', 'subscription'],
    module: './software/dante-controller/device.js'
  },
  {
    id: 'logic-pro',
    label: 'Logic Pro',
    title: 'Logic Pro – Interactive Tutorials',
    subtitle: 'DAW · Tracks, Plugins, Bus-Routing (schematisch)',
    hashes: ['logic-pro', 'logic'],
    linkHash: 'logic-pro',
    category: 'audio',
    subcategory: 'software',
    manufacturer: 'Apple',
    keywords: ['logic', 'logic pro', 'apple', 'daw', 'recording', 'plugin', 'bus', 'aux', 'send'],
    module: './software/logic-pro/device.js'
  },
  {
    id: 'soundbase',
    label: 'Soundbase',
    title: 'Soundbase – Interactive Tutorials',
    subtitle: 'Plattform für Audio-Teams · Coord: Funkfrequenzen (schematisch)',
    hashes: ['soundbase'],
    linkHash: 'soundbase',
    category: 'audio',
    subcategory: 'software',
    manufacturer: 'Soundbase',
    keywords: ['soundbase', 'sound base', 'coord', 'frequenz', 'frequenzkoordination', 'funk', 'rf', 'wireless'],
    module: './software/soundbase/device.js'
  },
  {
    id: 'ewdx',
    label: 'EW-DX',
    title: 'Sennheiser EW-DX – Interactive Tutorials',
    subtitle: 'Funkstrecke · Empfänger, Handsender, Taschensender',
    hashes: ['ewdx', 'ew-dx'],
    linkHash: 'ewdx',
    category: 'audio',
    subcategory: 'wireless',
    manufacturer: 'Sennheiser',
    keywords: ['ewdx', 'ew-dx', 'sennheiser', 'wireless', 'funk', 'mikro'],
    module: './wireless/ewdx/device.js'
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
  {
    id: 'astera-app',
    label: 'Astera App',
    shortLabel: 'Astera',
    title: 'Astera App – Interactive Tutorials',
    subtitle: 'Licht-App · Leuchten koppeln, Targets, Programme, Farben, DMX-Konfiguration',
    hashes: ['astera-app', 'astera'],
    linkHash: 'astera-app',
    category: 'licht',
    subcategory: 'software',
    manufacturer: 'Astera',
    keywords: ['astera', 'asterapp', 'astera app', 'titan', 'titan tube', 'ax3', 'ax5', 'ax9', 'ax10', 'bluetooth', 'asterabox', 'tube', 'leuchten', 'lichtapp', 'app'],
    module: './astera/app/device.js'
  },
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
    id: 'roland-v1hd',
    label: 'V-1HD',
    title: 'Roland V-1HD – Interactive Tutorials',
    subtitle: 'Videoregie · 4 HDMI-Eingänge, A/B-Fader, TRANSFORMER, Effekte',
    hashes: ['v-1hd', 'v1hd', 'roland-v1hd'],
    linkHash: 'v-1hd',
    module: './roland/v-1hd/device.js',
    category: 'video',
    subcategory: 'regien',
    manufacturer: 'Roland',
    keywords: ['roland', 'v-1hd', 'v1hd', 'v1', 'videomischer', 'bildmischer', 'videoregie', 'switcher', 'transformer', 'a/b fader']
  },
  {
    id: 'roland-v8hd',
    label: 'V-8HD',
    title: 'Roland V-8HD – Interactive Tutorials',
    subtitle: 'Videoregie · 8 HDMI-Eingänge, PGM/PST, PinP, DSK, Multiview',
    hashes: ['v-8hd', 'v8hd', 'roland-v8hd'],
    linkHash: 'v-8hd',
    module: './roland/v-8hd/device.js',
    category: 'video',
    subcategory: 'regien',
    manufacturer: 'Roland',
    keywords: ['roland', 'v-8hd', 'v8hd', 'v8', 'videomischer', 'bildmischer', 'videoregie', 'switcher', 'pinp', 'dsk', 'multiview']
  },
  {
    id: 'pixelhue',
    label: 'PixelHue',
    title: 'PixelHue – Interactive Tutorials',
    subtitle: 'Videoregier / Pixel-Mapping',
    hashes: ['pixelhue'],
    linkHash: 'pixelhue',
    category: 'video',
    subcategory: 'regien',
    manufacturer: 'PixelHue',
    keywords: ['pixelhue', 'pixel', 'mapping', 'led', 'videoregie'],
    module: './video/pixelhue/device.js'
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

export const DEVICE_VIEW = {
  maxScale: 2,
  chat: { widthVw: 22, minPx: 280, maxPx: 340 },
  viewPaddingPx: 8,
  headerPaddingYPx: 6
};
