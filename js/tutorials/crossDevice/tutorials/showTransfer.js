/**
 * Geräteübergreifend: Show vom QuickQ 20 per USB-Stick aufs MQ250M.
 * Quellen:
 *  - QuickQ-Handbuch v13, filemanagement.html: „Saving to a USB Stick … press
 *    Files > Backup Show to USB. A message will pop up when QuickQ has finished
 *    saving the .shw and .xhw files“; „.shw files are compatible with the ChamSys
 *    MagicQ software“; FAT32, ideal bis 32 GB.
 *  - MagicQ-Handbuch, system_management.html „Loading Shows“: LOAD SHOW im
 *    Setup-Fenster, löscht bestehende Programmierung (Rückfrage), .shw vs. .sbk,
 *    vorher genug Universes aktivieren (Setup, View Settings, Set Universes).
 */
// UNSICHER: Auswahl des USB-Laufwerks im LOAD-SHOW-Fenster des MQ250M (Soft-Button
// USB DRIVE wie im File Manager); im Handbuch nur für den File Manager beschrieben.
import { accessoryStep } from '../segments.js';

export default {
  id: 'chamsys-show-transfer',
  title: 'Show vom QuickQ 20 aufs MQ250M',
  summary: 'Am QuickQ auf USB sichern, Stick umstecken, am MQ250M mit LOAD SHOW laden.',
  keywords: ['show', 'showfile', 'usb', 'uebertragen', 'übertragen', 'kopieren', 'laden', 'backup', 'stick'],
  params: { fileName: 'meine-show' },
  steps: [
    accessoryStep('usb-stick', 'Steck einen FAT32-formatierten USB-Stick (ideal bis 32 GB) ins QuickQ 20.'),
    { device: 'quickq20', text: 'QuickQ 20: Tippe oben im Touchscreen auf das Menü-Symbol (Main Menu).', target: 'qq20-screen-menu', advance: 'click', screen: null },
    { device: 'quickq20', text: 'Wähle Files.', target: 'qq20-menu-files', advance: 'click', screen: 'menu' },
    { device: 'quickq20', text: 'Tippe auf „Backup Show to USB“.', target: 'qq20-files-backup', advance: 'click', screen: 'files' },
    { device: 'quickq20', text: 'Warte auf die Meldung, dass .shw und .xhw gespeichert sind – erst dann den Stick abziehen.', target: 'qq20-files-backup', advance: 'next', screen: 'files' },
    accessoryStep('usb-stick', 'Steck den Stick ins MQ250M (USB-Buchse vorne oder hinten). Tipp: Vorher in Setup → View Settings → Set Universes genug Universes aktivieren, sonst gehen Köpfe verloren.'),
    { device: 'mq250m', text: 'MQ250M: Drücke SETUP.', target: 'mq-key-setup', advance: 'click', screen: null },
    { device: 'mq250m', text: 'Drücke den Soft-Button LOAD SHOW.', target: 'mq-setup-load-show', advance: 'click', screen: 'setup' },
    { device: 'mq250m', text: 'Wechsle oben auf das USB-Laufwerk.', target: 'mq-load-usb', advance: 'click', screen: 'load-show', screenParams: { usb: false } },
    { device: 'mq250m', text: 'Wähle „{fileName}.shw“ (nicht die .sbk-Datei – das sind automatische Backups).', target: 'mq-load-file', advance: 'click', screen: 'load-show', screenParams: { usb: true } },
    { device: 'mq250m', text: 'Das Laden ersetzt die aktuelle Programmierung. Bestätige die Rückfrage mit ENTER.', target: 'mq-key-enter', advance: 'click', screen: 'load-show', screenParams: { usb: true, confirm: true } },
    { device: 'mq250m', text: 'Fertig: Die QuickQ-Show läuft jetzt am MQ250M. Konsolen-Einstellungen bleiben dabei unverändert (nur Show-Daten werden geladen).', target: 'mq-load-file', advance: 'next', screen: 'load-show', screenParams: { usb: true, loaded: true } }
  ]
};
