/**
 * atem-mini-pro/screens.js – Tutorial-Fenster der Videoregie: schematischer
 * Einstellungsdialog von „ATEM Software Control“ (Umschalten zwischen
 * Cut-Bus- und Program/Preview-Modus). Keine Bildschirmkopie.
 * Jedes antippbare Feld trägt eine data-control-ID.
 */
// UNSICHER: Menüpfad und Beschriftung des Dialogs sind nach Handbuchtext
// („In cut bus mode … / In program preview mode …“) angenommen.
export const SCREENS = {
  software: {
    title: 'ATEM Software Control – Einstellungen',
    render: ({ mode = 'cut' } = {}) => `
      <div class="av-win atem-win" role="dialog" aria-label="ATEM Software Control – Einstellungen">
        <div class="av-win__title">ATEM Software Control · Einstellungen → Allgemein</div>
        <div class="av-win__body">
          <p class="av-win__hint">Umschaltmodus des Bedienfelds</p>
          <button type="button" class="av-win__option ${mode === 'cut' ? 'is-selected' : ''}" data-control="atem-sw-cut-bus">○ Cut Bus – Eingangstaste schaltet sofort auf Sendung</button>
          <button type="button" class="av-win__option ${mode === 'pp' ? 'is-selected' : ''}" data-control="atem-sw-program-preview">○ Program Preview – Eingangstaste legt auf Preview, CUT/AUTO schaltet</button>
        </div>
      </div>`
  }
};
