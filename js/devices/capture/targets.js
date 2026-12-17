/**
 * capture/targets.js – Highlight-Ziele des Capture-Moduls (Schlüssel = data-control, Präfix "cap-").
 */
const target = (control, label) => ({ control, label });

export const TARGETS = {
  'cap-menubar': target('cap-menubar', 'Menüleiste'),
  'cap-toolbar': target('cap-toolbar', 'Werkzeugleiste'),
  'cap-tab-library': target('cap-tab-library', 'Reiter „Bibliothek“'),
  'cap-tab-design': target('cap-tab-design', 'Reiter „Design“'),
  'cap-tab-live': target('cap-tab-live', 'Reiter „Live“'),
  'cap-mtab-stage': target('cap-mtab-stage', 'Reiter „Bühne“'),
  'cap-mtab-library': target('cap-mtab-library', 'Reiter „Bibliothek“'),
  'cap-mtab-design': target('cap-mtab-design', 'Reiter „Design“'),
  'cap-mtab-live': target('cap-mtab-live', 'Reiter „Live“'),
  'cap-lib-mh-spot': target('cap-lib-mh-spot', '„Moving Head Spot“ in der Bibliothek'),
  'cap-truss': target('cap-truss', 'Traverse (vorne)'),
  'cap-patch': target('cap-patch', 'Patch-Übersicht'),
  'cap-fixture': target('cap-fixture', 'Scheinwerfer auf der Bühne'),
  'cap-intensity': target('cap-intensity', 'Regler „Intensität“'),
  'cap-color': target('cap-color', 'Farbauswahl'),
  'cap-pan': target('cap-pan', 'Regler „Pan“'),
  'cap-view-live': target('cap-view-live', 'Ansicht „Live“'),
  'cap-cam-side': target('cap-cam-side', 'Kamera „Seite“'),
  'cap-haze': target('cap-haze', 'Regler „Haze / Nebel“'),
  'cap-exposure': target('cap-exposure', 'Regler „Exposure“')
};
