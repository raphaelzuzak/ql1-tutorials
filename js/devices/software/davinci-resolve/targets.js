/**
 * davinci-resolve/targets.js – Highlight-Ziele (Schema: js/tutorials/targets.js).
 * Schlüssel mit Präfix "dr-".
 */
const t = (control, label) => ({ control, label });

export const TARGETS = {
  'dr-page-edit': t('dr-page-edit', 'Seite Edit (unten)'),
  'dr-page-color': t('dr-page-color', 'Seite Color (unten)'),
  'dr-page-deliver': t('dr-page-deliver', 'Seite Deliver (unten)'),
  'dr-media-pool': t('dr-media-pool', 'Media Pool'),
  'dr-clip-interview': t('dr-clip-interview', 'Clip „Interview_A.mov“ auf V1'),
  'dr-tool-blade': t('dr-tool-blade', 'Blade (Rasierklinge, B)'),
  'dr-tool-selection': t('dr-tool-selection', 'Selection Mode (A)'),
  'dr-viewer-play': t('dr-viewer-play', 'Wiedergabe im Timeline Viewer'),
  'dr-inspector': t('dr-inspector', 'Inspector'),
  'dr-color-clip-interview': t('dr-color-clip-interview', 'Clip „Interview_A.mov“ in der Clip-Leiste'),
  'dr-node-1': t('dr-node-1', 'Node 01'),
  'dr-wheel-lift': t('dr-wheel-lift', 'Farbrad Lift'),
  'dr-wheel-gamma': t('dr-wheel-gamma', 'Farbrad Gamma'),
  'dr-wheel-gain': t('dr-wheel-gain', 'Farbrad Gain'),
  'dr-scopes': t('dr-scopes', 'Scopes'),
  'dr-preset-youtube': t('dr-preset-youtube', 'Preset YouTube'),
  'dr-format': t('dr-format', 'Format'),
  'dr-codec': t('dr-codec', 'Codec'),
  'dr-add-to-queue': t('dr-add-to-queue', 'Add to Render Queue'),
  'dr-render-all': t('dr-render-all', 'Render All'),
  'dr-render-queue': t('dr-render-queue', 'Render Queue')
};
