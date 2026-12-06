/**
 * devices/config.js – Geräteauswahl (QL1, Chamsys QuickQ 20, MagicQ MQ250M).
 *
 * Jedes Gerät ist über den URL-Hash erreichbar. Das QL1 bleibt Standard und
 * behält seine eigenen Ansichts-Hashes (#front, #rear, #stagemix, ohne Hash).
 * Die Chamsys-Pulte haben je eine Ansicht (#quickq20, #mq250m).
 * Maße der Pulte stehen NICHT hier, sondern in der config.js des Geräts.
 */

/** ID des Standardgeräts (unbekannte Hashes landen hier). */
export const DEFAULT_DEVICE = 'ql1';

/**
 * Reihenfolge = Reihenfolge der Knöpfe im Header.
 * @type {Array<{ id: string, label: string, title: string, subtitle: string,
 *                hashes: string[], linkHash: string, module?: string }>}
 *  hashes    alle Hash-Namen, die zu diesem Gerät gehören
 *  linkHash  Hash, den der Geräteknopf setzt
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
    linkHash: 'front'
  },
  {
    id: 'quickq20',
    label: 'QuickQ 20',
    title: 'Chamsys QuickQ 20 – Interactive Tutorials',
    subtitle: 'Lichtpult · Touchscreen, 20 Fixture- und 10 Playback-Fader',
    hashes: ['quickq20'],
    linkHash: 'quickq20',
    module: './chamsys/quickq20/device.js'
  },
  {
    id: 'mq250m',
    label: 'MQ250M',
    title: 'Chamsys MagicQ MQ250M – Interactive Tutorials',
    subtitle: 'Lichtpult · 15″-Touchscreen, 10 Motorfader, 10 Encoder-Playbacks',
    hashes: ['mq250m'],
    linkHash: 'mq250m',
    module: './chamsys/mq250m/device.js'
  }
];

/**
 * Skalierung und Desktop-Layout der Geräteansichten (gemeinsamer Skalierer
 * js/scaling.js). Gilt nur für die Chamsys-Pulte; das QL1 nutzt weiterhin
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
