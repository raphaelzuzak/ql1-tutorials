/**
 * yamaha/dm-common/intents.js – Gemeinsame Parameter-Extraktion für DM7 & DM3.
 */

export function extractDmParams(question, { maxCh = 16, maxScene = 20 } = {}) {
  const text = String(question ?? '');
  const params = {};

  const chMatch = text.match(/(?:kanal|channel|ch|eingang|input|mikro(?:fon)?)s*#?s*(d{1,2})/i);
  if (chMatch) {
    const ch = Number(chMatch[1]);
    if (ch >= 1 && ch <= maxCh) params.channel = ch;
  }

  const sceneMatch = text.match(/(?:szene|scene|speicherplatz|slot)s*#?s*(d{1,3})/i);
  if (sceneMatch) {
    const sc = Number(sceneMatch[1]);
    if (sc >= 1 && sc <= maxScene) params.scene = sc;
  }

  const danteMatch = text.match(/(?:rio|tio|stagebox|dante)s*(?:ch|kanal|in)?s*#?s*(d{1,2})/i);
  if (danteMatch) {
    const dch = Number(danteMatch[1]);
    if (dch >= 1 && dch <= maxCh) params.danteCh = dch;
  }

  return params;
}
