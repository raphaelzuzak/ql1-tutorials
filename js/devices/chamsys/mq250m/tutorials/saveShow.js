/**
 * Tutorial MQ250M: Show speichern.
 * Quelle: MagicQ-Handbuch
 *  - quick_start.html "Saving the Show" und system_management.html "Saving
 *    Shows": SAVE SHOW im Setup-Fenster, beliebiger Dateiname, Endung .shw
 *    automatisch; Backup (.sbk) läuft automatisch ("AutoS" in der Statusanzeige);
 *    Versionen unter eigenen Namen (myshow-patch.shw, myshow-final.shw)
 *  - "Show File Name Auto Increment": Name mit _001 → Vorschlag _002
 */
export default {
  id: 'mq-save-show',
  title: 'Show speichern',
  summary: 'Im Setup-Fenster mit SAVE SHOW die Show unter einem Dateinamen sichern.',
  params: { fileName: 'myshow-patch' },
  steps: [
    { text: 'Drücke SETUP, um das Setup-Fenster zu öffnen.', target: 'mq-key-setup', advance: 'click', screen: null },
    // Handbuch: "press the SAVE SHOW soft button in the Setup Window"
    { text: 'Drücke den Soft-Button SAVE SHOW.', target: 'mq-setup-save-show', advance: 'click', screen: 'setup' },
    // Handbuch: "You can choose any filename - MagicQ will automatically set the file extension to .shw"
    { text: 'Gib einen Dateinamen ein, z. B. „{fileName}“. Die Endung .shw ergänzt MagicQ selbst. Dann „Weiter“.', target: 'mq-save-name', advance: 'next', screen: 'save-show' },
    { text: 'Bestätige mit ENTER.', target: 'mq-key-enter', advance: 'click' },
    // Handbuch: "save the show as myshow-patch.shw after you have patched and then as myshow-final.shw"
    { text: 'Gespeichert. Speichere regelmäßig und unter verschiedenen Namen (z. B. nach dem Patchen und am Ende der Programmierung), damit du zurückspringen kannst.', target: 'mq-save-name', advance: 'next', screen: 'save-show', screenParams: { saved: true } }
  ]
};
