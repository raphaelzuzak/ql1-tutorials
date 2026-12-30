/** l-acoustics/la-network-manager/intents.js – Chat-Daten. */
export const INTENTS = [
  { id: 'lnm-online', keywords: [{ words: ['online', 'finden', 'suchen', 'verbinden', 'netzwerk', 'scan', 'geraet', 'geraete'], weight: 3 }], reply: 'Online gehen: Auf „Go Online“ klicken, die Software sucht die Geräte im L-NET. Ich zeige es dir.', tutorial: 'lnm-online' },
  { id: 'lnm-preset', keywords: [{ words: ['preset', 'laden', 'gruppe', 'gruppen'], weight: 3 }], reply: 'Preset laden: Gerät wählen, Preset-Auswahl öffnen, Preset anklicken. Ich zeige es dir.', tutorial: 'lnm-preset' },
  { id: 'lnm-mute-gain', keywords: [{ words: ['mute', 'stumm', 'gain', 'pegel', 'lauter', 'leiser'], weight: 3 }], reply: 'Mute und Gain: Gerät oder Gruppe wählen und Mute bzw. +/− beim Gain nutzen. Ich zeige es dir.', tutorial: 'lnm-mute-gain' }
];
export const FALLBACK = {
  reply: 'Dazu habe ich für LA Network Manager noch kein Tutorial. Ich kann dir zeigen, wie du online gehst, ein Preset lädst oder Mute und Gain bedienst.',
  suggestions: [{ tutorial: 'lnm-online', label: 'Geräte finden und online gehen' }, { tutorial: 'lnm-preset', label: 'Preset laden' }, { tutorial: 'lnm-mute-gain', label: 'Mute und Gain' }]
};
export const EXAMPLES = ['Wie gehe ich online?', 'Wie lade ich ein Preset?', 'Wie ändere ich den Gain einer Gruppe?'];
