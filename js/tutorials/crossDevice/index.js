/**
 * tutorials/crossDevice/index.js – Skelett für geräteübergreifende Tutorials.
 *
 * Wird später mit echten Schritten gefüllt, die zwischen Geräten wechseln.
 */

export const CROSS_DEVICE_TUTORIALS = [
  {
    id: 'dante-patch-ql1',
    title: 'Dante Patch QL1 ↔ Rio',
    connectionId: 'dante-ql1',
    steps: [
      { device: 'ql1', text: 'Dante-Seite auf dem QL1 öffnen', target: 'dante-page' },
      { device: 'dante-controller', text: 'Geräte im Dante Controller prüfen', target: 'device-list' }
    ]
  },
  {
    id: 'atem-beamer-source',
    title: 'Beamer-Quelle am ATEM wählen',
    connectionId: 'atem-beamer',
    steps: [
      { device: 'atem-mini-pro', text: 'Preview-Eingang wählen', target: 'preview-buttons' },
      { device: 'eb-projector', text: 'Quelle am Beamer bestätigen', target: 'source-select' }
    ]
  }
];
