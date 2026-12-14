/**
 * Tutorial VR-120HD: Szenen speichern und abrufen (SCENE MEMORY).
 * Quelle: Reference Manual, Panel Descriptions 24 (MODE: SCENE MEMORY).
 */
export default {
  id: 'vr120-scene',
  title: 'Szene speichern & abrufen (SCENE MEMORY)',
  summary: 'MODE auf SCENE MEMORY, Taste lange halten zum Speichern, kurz drücken zum Abrufen.',
  params: { scene: 1 },
  steps: [
    { text: 'Drücke im Bereich MODE die Taste SCENE MEMORY. Die VIDEO-SWITCHER-Tasten sind jetzt Szenenspeicher.', target: 'vr120-mode-scene', advance: 'click', screen: null },
    { text: 'Halte Taste {scene} gedrückt, bis die Szene gespeichert ist (hier genügt Antippen).', target: 'vr120-scene-key', advance: 'click' },
    { text: 'Der Touchscreen bestätigt: SCENE {scene} gespeichert.', target: 'vr120-touchscreen', advance: 'next', screen: 'scene' },
    { text: 'Abrufen: Taste {scene} kurz drücken. Danach SCENE MEMORY erneut drücken, um wieder Quellen zu schalten.', target: 'vr120-mode-scene', advance: 'click', screen: null }
  ]
};
