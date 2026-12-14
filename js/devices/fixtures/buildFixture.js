/**
 * fixtures/buildFixture.js – Baut die Oberfläche einer Leuchte aus ihrer
 * Modell-Konfiguration: Gesamtansicht, Bedienfeld (Display + Tasten oder
 * App-Formular) und DMX-Kasten. Lädt css/fixtures.css einmalig.
 */
import { FIXTURE_STYLESHEET } from './config.js';
import { buildOverview } from './body.js';
import { buildInfo } from './info.js';
import { buildMenuPanel } from './menuPanel.js';
import { buildFormPanel } from './formPanel.js';

function ensureStylesheet() {
  if (document.querySelector(`link[href="${FIXTURE_STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = FIXTURE_STYLESHEET;
  document.head.append(link);
}

/** @returns {{ screenWindows: { show: Function, hide: Function } }} */
export function buildFixture(content, model) {
  ensureStylesheet();
  content.classList.add('fx-root');
  const overview = buildOverview(content, model);
  const info = buildInfo(content, model);
  const build = model.panel?.kind === 'form' ? buildFormPanel : buildMenuPanel;
  const { screenWindows } = build(content, model, { overview, info });
  return { screenWindows };
}
