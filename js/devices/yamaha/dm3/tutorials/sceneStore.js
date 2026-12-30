/**
 * DM3 Tutorial: Scene speichern.
 */
export default {
  id: 'dm3-scene-store',
  title: 'Scene speichern',
  summary: 'Scene List über den Touchscreen öffnen, Speicherplatz wählen und mit STORE sichern.',
  params: { scene: 4 },
  steps: [
    {
      text: 'Tippe oben rechts im 9″-Touchscreen auf die Scene-Anzeige (oder den Reiter SCENE), um die SCENE LIST zu öffnen.',
      target: 'dm3-scene-badge',
      screen: null
    },
    {
      text: 'Wähle in der Liste einen freien Speicherplatz – hier Scene 00{scene}.',
      target: 'dm3-scr-scene-slot',
      screen: 'scene-list'
    },
    {
      text: 'Tippe auf STORE, um alle Fader-, EQ-, HPF- und Mix-Einstellungen dauerhaft auf Scene 00{scene} zu speichern.',
      target: 'dm3-scr-scene-store',
      screen: 'scene-list'
    },
    {
      text: 'Fertig! Dein aktueller Mix ist auf Scene 00{scene} der DM3 gesichert.',
      target: null,
      screen: 'scene-list'
    }
  ]
};
