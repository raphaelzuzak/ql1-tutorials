/**
 * Tutorial QuickQ 20: Show speichern.
 * Quelle (QuickQ-Handbuch v13, filemanagement.html):
 *  - "Saving Your Show": Main Menu → Files → Save Show; unter neuem Namen
 *    über Save Show As
 *  - "Saving to a USB Stick": Files → Backup Show to USB
 *  - "Show Files": .shw-Dateien (kompatibel zur MagicQ-Software)
 */
export default {
  id: 'qq20-save-show',
  title: 'Show speichern',
  summary: 'Über Main Menu → Files die aktuelle Show sichern (auch unter neuem Namen oder auf USB).',
  params: {},
  steps: [
    { text: 'Tippe oben im Touchscreen auf das Menü-Symbol (Main Menu).', target: 'qq20-screen-menu', advance: 'click', screen: null },
    { text: 'Wähle Files.', target: 'qq20-menu-files', advance: 'click', screen: 'menu' },
    // Handbuch: "press > Files > Save Show"
    { text: 'Tippe auf „Save Show“. Eine bereits benannte Show wird direkt als .shw-Datei gespeichert.', target: 'qq20-files-save', advance: 'click', screen: 'files' },
    // Handbuch: "Save Show As" / "Backup Show to USB" / "We recommend that you save your show regularly."
    { text: 'Gespeichert. Für einen neuen Namen nimmst du „Save Show As“, für einen anderen Pult oder den QuickQ Designer „Backup Show to USB“ (FAT32-Stick). Speichere regelmäßig und vor großen Änderungen.', target: 'qq20-files-save', advance: 'next', screen: 'files', screenParams: { saved: true } }
  ]
};
