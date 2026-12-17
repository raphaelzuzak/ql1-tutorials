/** Tutorial Capture: Visualisierung. */
export default {
  id: 'capture-visualisation',
  title: 'Visualisierung',
  summary: 'Live-Ansicht, Kameraperspektive, Haze und Exposure einstellen.',
  steps: [
    { screen: 'vis-start', text: 'Schalte oben in der Werkzeugleiste auf „Live“. Die Bühne wird als 3D-Visualisierung mit Lichtkegeln gezeigt.', target: 'cap-view-live', advance: 'click' },
    { screen: 'vis-live', text: 'Wechsle die Kameraperspektive mit „Seite“. „FOH“ zeigt die Sicht vom Mischplatz, „Top“ den Blick von oben.', target: 'cap-cam-side', advance: 'click' },
    { screen: 'vis-sliders', text: 'Ziehe im Reiter „Live“ den Regler „Haze / Nebel“ hoch. Erst mit Dunst in der Luft werden die Lichtkegel richtig sichtbar. Dann „Weiter“.', target: 'cap-haze', advance: 'next' },
    { text: 'Mit „Exposure“ stellst du die Belichtung der Visualisierung ein, mit „Umgebungslicht“ die Helligkeit des Raums. Dann „Weiter“.', target: 'cap-exposure', advance: 'next' }
  ]
};
