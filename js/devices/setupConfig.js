/**
 * devices/setupConfig.js – Darstellung und Texte der Setup-Ansicht (mehrere
 * Geräte gleichzeitig). Welche Geräte zusammenpassen, steht in connections.js.
 */

/** Wert von body[data-device], solange eine Setup-Ansicht offen ist (CSS-Schalter). */
export const SETUP_BODY_DEVICE = 'setup';
export const SETUP_STYLESHEET = 'css/setup.css';

export const SETUP_VIEW = {
  /** Höchstens so viele Geräte nebeneinander; unter narrowMaxWidthPx Bereichsbreite höchstens narrowColumns. */
  maxColumns: 3,
  narrowColumns: 2,
  narrowMaxWidthPx: 1100,
  /** Abstand zwischen den Flächen (px). */
  gapPx: 6,
  /** Obergrenze der Anpassung je Fläche (wie DEVICE_VIEW.maxScale). */
  paneMaxScale: 2,
  /** Untergrenze der Anpassung je Fläche. */
  paneMinScale: 0.05,
  /** Rahmen um die Fläche, die Zoom und Tutorial gerade steuern. */
  focusOutlinePx: 2,
  focusColor: '#f0b429',
  /** Markierung einer Zubehör-Infokarte im Tutorial-Hinweisschritt. */
  accessoryColor: '#ff3b30',
  accessoryPulseMs: 1100,
  /** Mindesthöhe der Knöpfe in der Verbindungsleiste (Touch). */
  barButtonMinHeightPx: 36
};

export const SETUP_TEXT = {
  titlePrefix: 'Setup',
  subtitle: 'Mehrere Geräte gemeinsam · Verbindung, Zubehör und geräteübergreifende Tutorials',
  pickerLabel: 'Setup',
  barLabel: 'Verbindung',
  devicesLabel: 'Geräte',
  requiresLabel: 'Benötigt',
  close: '× Schließen',
  closeLabel: 'Setup schließen und zum ersten Gerät',
  focusHint: 'Tippen, um dieses Gerät zu steuern (Zoom, Pinch)',
  unavailableTitle: 'Dieses Setup ist bald verfügbar',
  unavailableBack: 'Zurück zum Gerät',
  viewLabels: { front: 'Vorderseite', rear: 'Rückseite', stagemix: 'StageMix' },
  customTitle: 'Eigenes Setup zusammenstellen',
  customHint: 'Wähle 2–3 Geräte, die du nebeneinander sehen möchtest.',
  customOpen: 'Setup öffnen',
  pickerSetupsTitle: 'Setups (mehrere Geräte)',
  pickerFitsLabel: 'Passt zu',
  pickerSoonText: 'bald',
  greeting: 'Hier siehst du mehrere Geräte gemeinsam. Die Tutorials springen zwischen den Geräten und zeigen auch Zubehör wie Sender oder Kabel. Zum Beispiel:',
  greetingNoTutorials: 'Hier siehst du mehrere Geräte gemeinsam. Für diese Kombination gibt es noch kein geräteübergreifendes Tutorial – die Tutorials der einzelnen Geräte findest du über die Geräteauswahl.',
  examples: ['Wie verbinde ich das?'],
  placeholder: 'Frag z. B. „Wie verbinde ich das?“',
  fallback: 'Dazu habe ich in diesem Setup noch kein Tutorial. Wähle eines der Tutorials:'
};
