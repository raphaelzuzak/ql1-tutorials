/**
 * explain/fallback.js – Allgemeiner Erklärtext nach Elementtyp.
 *
 * Gilt nur für Elemente mit data-control, zu denen weder ein eigener Text noch
 * ein Text eines Elternbereichs registriert ist, und nur in Geräteansichten
 * (EXPLAIN.fallback.scopeSelector). So zeigen auch neue Geräte (z. B. Video)
 * sofort sinnvolle Hinweise, bis sie eigene Texte in explanations.js haben.
 * Regeln und Texte stehen in EXPLAIN.fallback (config.js).
 */
import { EXPLAIN } from './config.js';

/** Kurze Beschriftung des Elements (aria-label, sonst sichtbarer Text) oder ''. */
function labelOf(node) {
  const max = EXPLAIN.fallback.maxLabelLength;
  const aria = node.getAttribute('aria-label')?.trim();
  const raw = aria || node.textContent?.trim().replace(/\s+/g, ' ') || '';
  return raw.length > max ? '' : raw;
}

/**
 * @param {Element} node  Element mit data-control
 * @returns {{ title: string, text: string }|null}
 */
export function fallbackExplanation(node) {
  const cfg = EXPLAIN.fallback;
  if (!cfg?.enabled || !node?.closest?.(cfg.scopeSelector)) return null;
  const rule = cfg.rules.find((item) => node.matches(item.selector));
  if (!rule) return null;
  const label = labelOf(node);
  return {
    title: label || rule.title,
    text: rule.text.replace('{label}', label || rule.title)
  };
}
