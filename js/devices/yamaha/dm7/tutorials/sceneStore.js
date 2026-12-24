/**
 * DM7 Tutorial: Scene speichern.
 */
export default {
  id: 'dm7-scene-store',
  title: 'Scene speichern',
  summary: 'Scene List öffnen, freien Speicherplatz wählen und aktuellen Mix mit STORE sichern.',
  params: { scene: 4 },
  steps: [
    {
      text: 'Öffne die SCENE LIST über den Reiter SCENE im Haupt-Touchscreen (oder über die Taste SCENE LIST rechts im Panel).',
      target: 'dm7-tab-scene',
      screen: null
    },
    {
      text: 'Wähle in der Liste den gewünschten Speicherplatz – hier Scene 00{scene} (noch frei, damit du keinen bestehenden Soundcheck überschreibst).',
      target: 'dm7-scr-scene-slot',
      screen: 'scene-list'
    },
    {
      text: 'Tippe auf STORE, um alle aktuellen Fader-, EQ-, Patch- und Mix-Einstellungen auf Scene 00{scene} zu sichern.',
      target: 'dm7-scr-scene-store',
      screen: 'scene-list'
    },
    {
      text: 'Tipp: Alternativ kannst du auf der DM7 auch die physische STORE-Taste im SCENE-MEMORY-Block rechts drücken. Fertig!',
      target: 'dm7-btn-store',
      screen: 'scene-list',
      advance: 'next'
    }
  ]
};
