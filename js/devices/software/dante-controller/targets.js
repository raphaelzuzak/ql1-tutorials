/**
 * dante-controller/targets.js – Highlight-Ziele (Schema: js/tutorials/targets.js).
 * Schlüssel = data-control-ID (Präfix "dc-"); {platzhalter} kommen aus den
 * Tutorial-Parametern (rxch, txch, channel). Feinabstimmung der Rahmen über
 * `highlight` (offset/padding/size/rect in Designpixeln) – hier zentral.
 */
const t = (control, label, highlight) => ({ control, label, ...(highlight ? { highlight } : {}) });

export const TARGETS = {
  // Hauptfenster
  'dc-menu-file': t('dc-menu-file', 'Menü File'),
  'dc-file-save-preset': t('dc-file-save-preset', 'File › Save Preset …'),
  'dc-preset-name': t('dc-preset-name', 'Dateiname des Presets'),
  'dc-preset-save': t('dc-preset-save', 'Save (Preset)'),
  'dc-tool-device-view': t('dc-tool-device-view', 'Device View (Werkzeugleiste)'),
  'dc-tab-routing': t('dc-tab-routing', 'Reiter Routing'),
  'dc-tab-info': t('dc-tab-info', 'Reiter Device Info'),
  'dc-tab-clock': t('dc-tab-clock', 'Reiter Clock Status'),
  'dc-tab-events': t('dc-tab-events', 'Reiter Events'),
  'dc-routing-grid': t('dc-routing-grid', 'Routing-Raster'),
  'dc-rx-device-ql1': t('dc-rx-device-ql1', 'Empfänger QL1 aufklappen'),
  'dc-tx-rio-ch': t('dc-tx-rio-{txch}', 'Sender Rio1608-D2, Kanal {txch}'),
  'dc-xp-route': t('dc-xp-ql1-{rxch}-rio-{txch}', 'Kreuzung QL1 {rxch} ← Rio {txch}'),
  'dc-xp-red': t('dc-xp-ql1-1-rio-1', 'Kreuzung QL1 01 ← Rio 01'),
  'dc-tx-rename-col': t('dc-tx-{device}-{channel}', 'Spalte des umbenannten Kanals'),
  'dc-clock-status-ql1': t('dc-clock-status-ql1', 'Primary Status QL1'),
  'dc-clock-sync-rio': t('dc-clock-sync-rio', 'Sync-Status Rio1608-D2'),
  'dc-clock-pref-ql1': t('dc-clock-pref-ql1', 'Preferred Leader QL1'),
  'dc-info-sr-rio': t('dc-info-sr-rio', 'Sample Rate Rio1608-D2'),
  'dc-events-list': t('dc-events-list', 'Ereignisliste'),
  'dc-status-clock': t('dc-status-clock', 'Clock Status (Statusleiste)'),
  'dc-status-events': t('dc-status-events', 'Event Log (Statusleiste)'),
  // Device View
  'dc-dv-device': t('dc-dv-device', 'Geräteauswahl im Device View'),
  'dc-dv-device-opt-ql1': t('dc-dv-device-opt-ql1', 'Gerät QL1 wählen'),
  'dc-dv-device-opt-rio': t('dc-dv-device-opt-rio', 'Gerät Rio1608-D2 wählen'),
  'dc-dv-device-opt-dvs': t('dc-dv-device-opt-dvs', 'Gerät Laptop-DVS wählen'),
  'dc-dv-tab-receive': t('dc-dv-tab-receive', 'Device View › Receive'),
  'dc-dv-tab-transmit': t('dc-dv-tab-transmit', 'Device View › Transmit'),
  'dc-dv-tab-latency': t('dc-dv-tab-latency', 'Device View › Latency'),
  'dc-dv-tab-config': t('dc-dv-tab-config', 'Device View › Device Config'),
  'dc-dv-rx': t('dc-dv-rx-{rxch}', 'Empfangskanal {rxch}'),
  'dc-dv-tx-label': t('dc-dv-tx-label-{channel}', 'Channel Label Kanal {channel}'),
  'dc-dv-samplerate': t('dc-dv-samplerate', 'Sample Rate (Auswahl)'),
  'dc-dv-sr-48000': t('dc-dv-sr-48000', '48 kHz'),
  'dc-dv-latency-select': t('dc-dv-latency-select', 'Device Latency (Auswahl)'),
  'dc-dv-lat-1': t('dc-dv-lat-1', '1 ms'),
  'dc-dv-latency-chart': t('dc-dv-latency-chart', 'Latenz-Histogramm'),
  'dc-dv-close': t('dc-dv-close', 'Device View schließen'),
  'dc-rename-ok': t('dc-rename-ok', 'OK (umbenennen)')
};
