/**
 * soundbase/targets.js – Highlight-Ziele (Schema: js/tutorials/targets.js), Präfix "sb-".
 */
const t = (control, label, highlight) => ({ control, label, ...(highlight ? { highlight } : {}) });

export const TARGETS = {
  'sb-app-coord': t('sb-app-coord', 'App Coord'),
  'sb-nav-inventory': t('sb-nav-inventory', 'Inventory'),
  'sb-nav-spectrum': t('sb-nav-spectrum', 'Spectrum'),
  'sb-nav-monitoring': t('sb-nav-monitoring', 'Monitoring'),
  'sb-nav-reports': t('sb-nav-reports', 'Reports'),
  'sb-add': t('sb-add', 'Add device'),
  'sb-add-model-ewdx': t('sb-add-model-ewdx', 'Sennheiser EW-DX'),
  'sb-add-confirm': t('sb-add-confirm', 'Hinzufügen'),
  'sb-coordinate': t('sb-coordinate', 'Coordinate'),
  'sb-spectrum': t('sb-spectrum', 'Spektrum'),
  'sb-inventory': t('sb-inventory', 'Inventar-Tabelle'),
  'sb-desktop': t('sb-desktop', 'Desktop-Verbindung'),
  'sb-discover': t('sb-discover', 'Discover'),
  'sb-deploy': t('sb-deploy', 'Deploy'),
  'sb-mon-1': t('sb-mon-1', 'Telemetrie Kanal 1'),
  'sb-report-share': t('sb-report-share', 'Report-Link'),
  'sb-info': t('sb-info', 'Was ist SoundBase?')
};
