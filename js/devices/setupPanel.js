/**
 * devices/setupPanel.js – Einfaches Setup-Panel für Multi-Geräte-Ansichten.
 *
 * Nutzt connections.js. Zeigt verbundene Geräte nebeneinander an.
 * Noch ein Skelett – die Bots können es weiter ausbauen.
 */

import { CONNECTIONS, layoutFor } from './connections.js';

export function createSetupPanel(container, availableDeviceIds = []) {
  const setups = CONNECTIONS.filter((conn) =>
    conn.devices.every((id) => availableDeviceIds.includes(id))
  );

  const panel = document.createElement('div');
  panel.className = 'setup-panel';
  panel.innerHTML = `
    <div class="setup-header">Multi-Geräte Setup</div>
    <div class="setup-list">
      ${setups.length === 0 ? '<div class="empty">Keine verfügbaren Setups</div>' :
        setups.map((conn) => {
          const layout = layoutFor(conn);
          return `<div class="setup-item" data-id="${conn.id}">
            <strong>${conn.label}</strong><br>
            <small>${conn.description}</small>
            <div class="layout-hint">Primary: ${layout.primary} · Secondary: ${layout.secondary || '—'}</div>
          </div>`;
        }).join('')}
    </div>
  `;

  container.appendChild(panel);
  return panel;
}
