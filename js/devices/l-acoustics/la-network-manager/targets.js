/** l-acoustics/la-network-manager/targets.js – Highlight-Ziele (Präfix "lnm-"). */
const t = (control, label) => ({ control, label });
export const TARGETS = {
  'lnm-go-online': t('lnm-go-online', 'Go Online'),
  'lnm-mode': t('lnm-mode', 'Online-/Offline-Status'),
  'lnm-unit-list': t('lnm-unit-list', 'Geräteliste'),
  'lnm-workspace': t('lnm-workspace', 'Workspace'),
  'lnm-unit-la4x-1': t('lnm-unit-la4x-1', 'LA4X L in der Geräteliste'),
  'lnm-card-la4x-1': t('lnm-card-la4x-1', 'LA4X L im Workspace'),
  'lnm-card-la4x-3': t('lnm-card-la4x-3', 'LA4X SUB im Workspace'),
  'lnm-preset-select': t('lnm-preset-select', 'Preset-Auswahl'),
  'lnm-preset-033': t('lnm-preset-033', 'Preset 033 SB18_60'),
  'lnm-mute-la4x-3-1': t('lnm-mute-la4x-3-1', 'Mute Ausgang 1'),
  'lnm-gain-up': t('lnm-gain-up', 'Gain +'),
  'lnm-gain-value': t('lnm-gain-value', 'Gain-Wert'),
  'lnm-group-subs-mute': t('lnm-group-subs-mute', 'Gruppe SUBS: Mute'),
  'lnm-group-main-gain-up': t('lnm-group-main-gain-up', 'Gruppe MAIN L/R: Gain +'),
  'lnm-groups': t('lnm-groups', 'Gruppen'),
  'lnm-inspector': t('lnm-inspector', 'Geräte-Details')
};
