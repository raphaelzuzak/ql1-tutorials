/**
 * yamaha/dm7/targets.js – Zentrale Highlight-Ziele der Yamaha DM7 (Präfix "dm7-").
 */
const t = (control, label) => ({ control, label });

export const TARGETS = {
  'dm7-sel-ch': t('dm7-sel-{channel}', 'SEL-Taste Kanal {channel}'),
  'dm7-fader-ch': t('dm7-fader-{channel}', 'Fader Kanal {channel}'),
  'dm7-on-ch': t('dm7-on-{channel}', 'ON-Taste Kanal {channel}'),
  'dm7-tab-ch': t('dm7-tab-ch', 'Reiter CH VIEW'),
  'dm7-tab-gain': t('dm7-tab-gain', 'Reiter HA / HPF'),
  'dm7-tab-eq': t('dm7-tab-eq', 'Reiter EQ'),
  'dm7-tab-dante': t('dm7-tab-dante', 'Reiter DANTE PATCH'),
  'dm7-tab-scene': t('dm7-tab-scene', 'Reiter SCENE'),
  'dm7-card-gain': t('dm7-card-gain', 'HA / Gain & HPF Feld'),
  'dm7-card-eq': t('dm7-card-eq', '4-Band EQ Feld'),
  'dm7-card-dante': t('dm7-card-dante', 'Dante / Input Patch Feld'),
  'dm7-card-scene': t('dm7-card-scene', 'Scene Memory Feld'),
  'dm7-enc-gain': t('dm7-enc-gain', 'HA GAIN Encoder'),
  'dm7-enc-hpf': t('dm7-enc-hpf', 'HPF Encoder'),
  'dm7-enc-eq': t('dm7-enc-eq', 'EQ Encoder'),
  'dm7-enc-tnt': t('dm7-enc-tnt', 'TOUCH & TURN Regler'),
  'dm7-btn-store': t('dm7-btn-store', 'Hardware-Taste STORE'),
  'dm7-btn-scenelist': t('dm7-btn-scenelist', 'Taste SCENE LIST'),
  'dm7-scr-gain-plus': t('dm7-scr-gain-plus', 'Gain +3 dB'),
  'dm7-scr-48v': t('dm7-scr-48v', '+48V Phantomspeisung'),
  'dm7-scr-hpf-on': t('dm7-scr-hpf-on', 'HPF ON/OFF'),
  'dm7-scr-hpf-up': t('dm7-scr-hpf-up', 'HPF Frequenz +20 Hz'),
  'dm7-scr-eq-on': t('dm7-scr-eq-on', 'EQ ON/OFF'),
  'dm7-scr-eq-band-himid': t('dm7-scr-eq-band-himid', 'EQ-Band HI-MID'),
  'dm7-scr-eq-gain-minus': t('dm7-scr-eq-gain-minus', 'EQ Gain −2 dB'),
  'dm7-scr-eq-gain-plus': t('dm7-scr-eq-gain-plus', 'EQ Gain +2 dB'),
  'dm7-scr-scene-slot': t('dm7-scr-scene-{scene}', 'Scene-Speicherplatz {scene}'),
  'dm7-scr-scene-store': t('dm7-scr-scene-store', 'STORE im Scene-Fenster'),
  'dm7-patch-cell': t('dm7-patch-ch{channel}-rio{danteCh}', 'Dante Patch CH {channel} ← Rio {danteCh}'),
  'dm7-scr-close': t('dm7-scr-close', 'Fenster schließen')
};
