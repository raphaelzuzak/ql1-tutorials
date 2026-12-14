/**
 * vr-120hd/intents.js – Chat-Daten für den VR-120HD (Schema wie js/tutorials/intents.js).
 */
import { SOURCES, STREAM_PLATFORMS, CHANNELS } from './config.js';
import { normalize } from '../../../tutorials/intentMatcher.js';

const SWITCH = ['kamera', 'camera', 'cam', 'eingang', 'input', 'quelle', 'schalten', 'umschalten', 'wechseln'];

export const INTENTS = [
  { id: 'vr120-switch', keywords: [{ words: ['live', 'program', 'programm', 'preset', 'preview', 'cut', 'auto', 'uebergang', 'ueberblend', 'umschalten', 'auf sendung'], weight: 3 }, { words: SWITCH, weight: 1 }],
    reply: 'Kanal {input} legst du mit der VIDEO-SWITCHER-Taste auf Preset (grün) und schaltest mit AUTO oder CUT live.', tutorial: 'vr120-switch' },
  { id: 'vr120-stream', keywords: [{ words: ['stream', 'streamen', 'streaming', 'livestream', 'youtube', 'facebook', 'twitch', 'rtmp', 'on air', 'senden', 'uebertragen'], weight: 4 }, { words: ['starten', 'start', 'stoppen', 'internet'], weight: 1 }],
    reply: 'Gestreamt wird direkt vom VR-120HD: LAN an DIRECT STREAM, im Touchscreen STREAMING wählen, Plattform ({platform}) antippen und <ON AIR>.', tutorial: 'vr120-stream' },
  { id: 'vr120-record', keywords: [{ words: ['aufnahme', 'aufnehmen', 'aufzeichnen', 'record', 'rec', 'mitschnitt', 'mitschneiden', 'nehme', 'nehmen', 'aufzeichnung', 'usb stick'], weight: 4 }, { words: ['starten', 'stoppen', 'speichern'], weight: 1 }],
    reply: 'Aufnehmen: USB-Speicher einstecken und REC drücken; erneut REC stoppt.', tutorial: 'vr120-record' },
  { id: 'vr120-audio', keywords: [{ words: ['ton', 'audio', 'mikrofon', 'mikro', 'mic', 'pegel', 'gain', 'lautstaerke', 'lauter', 'leiser', 'mute', 'stumm', 'solo', 'fader'], weight: 3 }, { words: ['kanal', 'einstellen', 'einpegeln'], weight: 1 }],
    reply: 'Ton auf Kanal {channel}: GAIN einstellen, Fader hochziehen, mit SOLO abhören, mit MUTE stumm schalten.', tutorial: 'vr120-audio' },
  { id: 'vr120-pinp', keywords: [{ words: ['pinp', 'pip', 'bild im bild', 'bild in bild', 'fenster', 'key', 'einblendung', 'inset', 'picture in picture'], weight: 4 }, { words: ['kamera', 'quelle', 'position'], weight: 1 }],
    reply: 'Bild-im-Bild: PinP & KEY {pinp} SETUP, Quelle im Touchscreen wählen, mit PVW prüfen und mit PGM live schalten.', tutorial: 'vr120-pinp' },
  { id: 'vr120-scene', keywords: [{ words: ['szene', 'scene', 'scene memory', 'speicher', 'speichern', 'abrufen', 'preset memory'], weight: 4 }, { words: ['laden', 'sichern', 'merken'], weight: 1 }],
    reply: 'SCENE MEMORY: MODE-Taste SCENE MEMORY, dann Taste {scene} lange halten speichert, kurz drücken ruft auf.', tutorial: 'vr120-scene' },
  { id: 'vr120-output-fade', keywords: [{ words: ['schwarz', 'black', 'ausblenden', 'output fade', 'fade', 'abblenden', 'pause', 'dunkel'], weight: 3 }, { words: ['bild', 'ausgang', 'alles'], weight: 1 }],
    reply: 'Mit OUTPUT FADE rechts blendest du das ganze Bild zu Schwarz aus und wieder ein.', tutorial: 'vr120-output-fade' },
  { id: 'vr120-help', keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für den Roland VR-120HD zeige ich dir diese Abläufe:',
    suggestions: [
      { tutorial: 'vr120-switch', label: 'Kamera live schalten' },
      { tutorial: 'vr120-stream', label: 'Streaming starten' },
      { tutorial: 'vr120-record', label: 'Aufnahme' },
      { tutorial: 'vr120-audio', label: 'Mikrofon & Ton' },
      { tutorial: 'vr120-pinp', label: 'Bild-im-Bild' },
      { tutorial: 'vr120-scene', label: 'Szenen speichern' },
      { tutorial: 'vr120-output-fade', label: 'Bild ausblenden' }
    ] }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für den VR-120HD noch kein Tutorial. Ich zeige dir z. B., wie du eine Kamera live schaltest, streamst, aufnimmst, den Ton einstellst oder ein Bild-im-Bild einblendest.',
  suggestions: [
    { tutorial: 'vr120-switch', label: 'Kamera live schalten' },
    { tutorial: 'vr120-stream', label: 'Streaming starten' },
    { tutorial: 'vr120-audio', label: 'Mikrofon & Ton' }
  ]
};

export const EXAMPLES = ['Wie schalte ich Kamera 3 live?', 'Wie starte ich den Stream auf YouTube?', 'Wie nehme ich auf?', 'Mikrofon auf Kanal 2 einpegeln'];

const INPUT_PATTERN = /\b(?:kamera|camera|cam|eingang|input|quelle)\s*(?:nr\s*)?(\d)\b/;
const CHANNEL_PATTERN = /\b(?:kanal|channel|ch)\s*(\d)\b/;
const SCENE_PATTERN = /\b(?:szene|scene|speicher)\s*(\d)\b/;
const PINP_PATTERN = /\b(?:pinp|pip|key)\s*(\d)\b/;

export function extractParams(question) {
  const text = normalize(question);
  const params = {};
  const input = Number(text.match(INPUT_PATTERN)?.[1]);
  if (input >= 1 && input <= SOURCES.names.length) params.input = input;
  const channel = Number(text.match(CHANNEL_PATTERN)?.[1]);
  if (channel >= 1 && channel <= CHANNELS) params.channel = channel;
  const scene = Number(text.match(SCENE_PATTERN)?.[1]);
  if (scene >= 1 && scene <= 8) params.scene = scene;
  const pinp = Number(text.match(PINP_PATTERN)?.[1]);
  if (pinp >= 1 && pinp <= 4) params.pinp = pinp;
  const platform = STREAM_PLATFORMS.find((p) => text.includes(` ${p.id} `));
  if (platform) Object.assign(params, { platformId: platform.id, platform: platform.label });
  return params;
}
