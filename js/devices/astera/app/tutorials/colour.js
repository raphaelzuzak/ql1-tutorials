/**
 * Tutorial Astera App: Farbe einstellen (Programm „Just Red“ bekommt eine neue Farbe).
 * Quelle: AsteraApp-Handbuch „Changing the effect“ (Programm bearbeiten, Farbfelder C1…),
 * Farbdialog mit Color Picker, Gels, HSI Editor, Custom Colors.
 */
export default {
  id: 'astera-colour',
  title: 'Farbe einstellen',
  summary: 'Ein Target wählen, im Editor eine Farbe wählen (Farbrad, Schnellwahl, HSI) und starten.',
  steps: [
    { screen: 'targets', text: 'Wähle zuerst, welche Leuchten die Farbe bekommen: Tippe auf das Target „Front“.', target: 'aa-target-t2', advance: 'click' },
    { screen: 'targets-front', text: 'Wechsle zum Reiter Edit, dort stellst du Farben ein.', target: 'aa-tab-editor', advance: 'click' },
    { screen: 'editor-red', text: 'Das Programm „Just Red“ hat ein Farbfeld C1. Tippe darauf, um die Farbe zu ändern.', target: 'aa-edit-colour-0', advance: 'click' },
    { screen: 'colour-wheel', text: 'Im Farbrad wählst du Farbton (rundherum) und Sättigung (zum Rand hin). Tippe ins Rad.', target: 'aa-wheel', advance: 'click' },
    { screen: 'colour-open', text: 'Oder nimm eine Schnellwahl-Farbe, z. B. Blau.', target: 'aa-quick-blue', advance: 'click' },
    { text: 'Für genaue Werte: Wechsle auf den Reiter HSI.', target: 'aa-colour-mode-hsi', advance: 'click' },
    { screen: 'colour-hsi', text: 'Mit Hue (Farbton), Saturation, CCT (Weißton) und Dimming stellst du die Farbe genau ein. Ziehe den Schieber Hue, dann „Weiter“.', target: 'aa-hsi-hue', advance: 'next' },
    { text: 'Tippe auf „OK“, um die Farbe ins Programm zu übernehmen.', target: 'aa-colour-ok', advance: 'click' },
    { screen: 'colour-applied', text: 'Speichere das Programm mit „Save“.', target: 'aa-edit-save', advance: 'click' },
    { screen: 'programs-saved', text: 'Tippe auf das Programm: Es läuft jetzt auf dem gewählten Target „Front“ in der neuen Farbe.', target: 'aa-program-just-red', advance: 'click' }
  ]
};
