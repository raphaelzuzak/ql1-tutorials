/**
 * midas/m32/targets.js – Highlight-Ziele für alle M32-Tutorials (Präfix "m32-").
 */
const t = (control, label) => ({ control, label });

export const TARGETS = {
  'm32-ch-sel': t('m32-ch-{channel}-sel', 'SELECT Kanal {channel}'),
  'm32-ch-solo': t('m32-ch-{channel}-solo', 'SOLO Kanal {channel}'),
  'm32-ch-meter': t('m32-ch-{channel}-meter', 'Pegelanzeige Kanal {channel}'),
  'm32-ch-mute': t('m32-ch-{channel}-mute', 'MUTE Kanal {channel}'),
  'm32-ch-fader': t('m32-ch-{channel}-fader', 'Fader Kanal {channel}'),

  'm32-sc-preamp-view': t('m32-sc-preamp-view', 'VIEW (CONFIG/PREAMP)'),
  'm32-sc-gain': t('m32-sc-gain', 'GAIN-Regler'),
  'm32-sc-48v': t('m32-sc-48v', '+48V Phantomspeisung'),
  'm32-sc-lowcut': t('m32-sc-lowcut', 'LOW CUT (HPF)'),
  'm32-sc-lowcut-freq': t('m32-sc-lowcut-freq', 'LOW CUT FREQ'),

  'm32-sc-eq-view': t('m32-sc-eq-view', 'VIEW (EQUALIZER)'),
  'm32-sc-eq-on': t('m32-sc-eq-on', 'EQ Ein/Aus'),
  'm32-sc-eq-lomid': t('m32-sc-eq-lomid', 'Band LO MID'),
  'm32-sc-eq-mode': t('m32-sc-eq-mode', 'EQ MODE (Filterform)'),
  'm32-sc-eq-freq': t('m32-sc-eq-freq', 'EQ FREQ'),
  'm32-sc-eq-gain': t('m32-sc-eq-gain', 'EQ GAIN'),
  'm32-screen-eq-curve': t('m32-screen-eq-curve', 'EQ-Kurve im Display'),

  'm32-scenes-view': t('m32-scenes-view', 'VIEW (SCENES)'),
  'm32-screen-scene-slot': t('m32-screen-scene-slot', 'Freier Szenen-Slot 04'),
  'm32-screen-scene-save': t('m32-screen-scene-save', 'SAVE im Scenes-Display'),
  'm32-screen-scene-name': t('m32-screen-scene-name', 'Szenenname & Safes'),
  'm32-screen-scene-confirm': t('m32-screen-scene-confirm', 'SAVE bestätigen'),

  'm32-btn-routing': t('m32-btn-routing', 'ROUTING-Taste'),
  'm32-screen-routing-in1': t('m32-screen-routing-in1', 'Inputs 1–8 (Local / AES50)'),
  'm32-screen-routing-tab-out': t('m32-screen-routing-tab-out', 'Tab OUT 1–16'),
  'm32-screen-routing-out15': t('m32-screen-routing-out15', 'Out 15/16 (Main L/R)'),
  'm32-scenes-go': t('m32-scenes-go', 'SCENE GO'),
  'm32-screen-routing-tab-aes50': t('m32-screen-routing-tab-aes50', 'Tab AES50-A'),
  'm32-screen-routing-aes50-ok': t('m32-screen-routing-aes50-ok', 'AES50-A Ausgänge 1–8'),

  'm32-buslayer-bus1-8': t('m32-buslayer-bus1-8', 'Bus-Layer BUS 1–8'),
  'm32-bus-1-sel': t('m32-bus-1-sel', 'SELECT Bus 1 (Mon 1)'),
  'm32-btn-sof': t('m32-btn-sof', 'SENDS ON FADER'),

  'm32-btn-muteg': t('m32-btn-muteg', 'MUTE GRP-Taste'),
  'm32-screen-muteg-1': t('m32-screen-muteg-1', 'Mute Group 1 im Display'),
  'm32-muteg-1': t('m32-muteg-1', 'Mute Group 1 (MG 1)')
};
