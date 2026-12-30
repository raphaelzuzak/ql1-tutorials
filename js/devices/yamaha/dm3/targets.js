/**
 * yamaha/dm3/targets.js – Zentrale Highlight-Ziele der Yamaha DM3 (Präfix "dm3-").
 */
const t = (control, label) => ({ control, label });

export const TARGETS = {
  'dm3-sel-ch': t('dm3-sel-{channel}', 'SEL-Taste Kanal {channel}'),
  'dm3-fader-ch': t('dm3-fader-{channel}', 'Fader Kanal {channel}'),
  'dm3-tab-home': t('dm3-tab-home', 'Reiter HOME'),
  'dm3-tab-input': t('dm3-tab-input', 'Reiter INPUT'),
  'dm3-tab-eq': t('dm3-tab-eq', 'Reiter EQ / HPF'),
  'dm3-tab-scene': t('dm3-tab-scene', 'Reiter SCENE'),
  'dm3-tab-setup': t('dm3-tab-setup', 'Reiter SETUP / PATCH'),
  'dm3-scene-badge': t('dm3-scene-badge', 'Scene-Anzeige oben rechts'),
  'dm3-tnt-readout': t('dm3-tnt-readout', 'Parameter-Anzeige oben rechts'),
  'dm3-enc-tnt': t('dm3-enc-tnt', 'TOUCH AND TURN Drehregler'),
  'dm3-scr-gain-field': t('dm3-scr-gain-field', 'Gain +3 dB / Auswahl'),
  'dm3-scr-48v': t('dm3-scr-48v', '+48V Phantomspeisung'),
  'dm3-scr-goto-eq': t('dm3-scr-goto-eq', 'Zum EQ / HPF-Screen'),
  'dm3-scr-hpf-on': t('dm3-scr-hpf-on', 'HPF ON/OFF Button'),
  'dm3-scr-hpf-handle': t('dm3-scr-hpf-handle', 'HPF Handle (Frequenz)'),
  'dm3-scr-eq-on': t('dm3-scr-eq-on', 'EQ ON/OFF'),
  'dm3-scr-eq-band-himid': t('dm3-scr-eq-band-himid', 'EQ-Band HI-MID'),
  'dm3-scr-eq-gain-plus': t('dm3-scr-eq-gain-plus', 'EQ Gain +2 dB'),
  'dm3-scr-scene-slot': t('dm3-scr-scene-{scene}', 'Scene-Speicherplatz {scene}'),
  'dm3-scr-scene-store': t('dm3-scr-scene-store', 'STORE (Speichern)'),
  'dm3-patch-cell': t('dm3-patch-ch{channel}-tio{danteCh}', 'Dante Patch CH {channel} ← Tio {danteCh}'),
  'dm3-scr-close': t('dm3-scr-close', 'Fenster schließen')
};
