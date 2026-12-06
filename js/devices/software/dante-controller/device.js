/**
 * software/dante-controller/device.js – Dante Controller Oberfläche.
 *
 * Typisches Layout: Geräteliste links, Routing-Matrix in der Mitte, Details rechts.
 */

const LAYOUT = {
  width: 1280,
  height: 800,
  sidebarWidth: 280,
  detailWidth: 300,
  headerHeight: 48,
  matrixCell: 28
};

const DEVICES = [
  { id: 'ql1', name: 'QL1-Console', channels: 16, status: 'online' },
  { id: 'rio', name: 'Rio1608-D', channels: 16, status: 'online' },
  { id: 'stagebox', name: 'Stagebox-01', channels: 8, status: 'online' }
];

function buildDanteController(content) {
  content.innerHTML = '';
  const root = document.createElement('div');
  root.style.cssText = `
    width: ${LAYOUT.width}px;
    height: ${LAYOUT.height}px;
    background: #1a1d23;
    color: #e8eaed;
    font-family: system-ui, sans-serif;
    display: flex;
    flex-direction: column;
    border-radius: 8px;
    overflow: hidden;
  `;

  const header = document.createElement('div');
  header.style.cssText = `
    height: ${LAYOUT.headerHeight}px;
    background: #252a32;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #333;
    font-weight: 600;
  `;
  header.textContent = 'Dante Controller';
  root.appendChild(header);

  const body = document.createElement('div');
  body.style.cssText = 'flex:1; display:flex; overflow:hidden;';

  const sidebar = document.createElement('div');
  sidebar.style.cssText = `
    width: ${LAYOUT.sidebarWidth}px;
    background: #20242b;
    border-right: 1px solid #333;
    padding: 12px;
    overflow-y: auto;
  `;
  sidebar.innerHTML = '<div style="font-size:12px;color:#888;margin-bottom:8px;">DEVICES</div>';
  DEVICES.forEach((dev) => {
    const item = document.createElement('div');
    item.dataset.target = `device-${dev.id}`;
    item.style.cssText = 'padding:10px 8px;border-radius:6px;margin-bottom:4px;background:#2a3038;cursor:pointer;';
    item.innerHTML = `<div style="font-weight:500;">${dev.name}</div><div style="font-size:11px;color:#8ab4f8;">${dev.channels} ch · ${dev.status}</div>`;
    sidebar.appendChild(item);
  });
  body.appendChild(sidebar);

  const matrix = document.createElement('div');
  matrix.style.cssText = 'flex:1; padding:16px; overflow:auto;';
  matrix.innerHTML = `
    <div style="font-size:13px;color:#aaa;margin-bottom:12px;">Routing Matrix</div>
    <div style="display:grid; grid-template-columns: repeat(8, ${LAYOUT.matrixCell}px); gap:2px;">
      ${Array.from({length: 64}, (_, i) => `<div data-target="matrix-cell-${i}" style="width:${LAYOUT.matrixCell}px;height:${LAYOUT.matrixCell}px;background:${i%9===0?'#3d5a80':'#2c333c'};border-radius:3px;cursor:pointer;"></div>`).join('')}
    </div>
  `;
  body.appendChild(matrix);

  const detail = document.createElement('div');
  detail.style.cssText = `width:${LAYOUT.detailWidth}px;background:#20242b;border-left:1px solid #333;padding:16px;`;
  detail.innerHTML = `
    <div style="font-size:12px;color:#888;margin-bottom:8px;">DEVICE INFO</div>
    <div style="font-size:14px;margin-bottom:12px;">QL1-Console</div>
    <div data-target="subscribe-btn" style="background:#3d5a80;padding:8px 12px;border-radius:6px;text-align:center;cursor:pointer;font-size:13px;">Subscribe</div>
  `;
  body.appendChild(detail);

  root.appendChild(body);
  content.appendChild(root);
}

export default {
  id: 'dante-controller',
  design: { width: LAYOUT.width, height: LAYOUT.height },
  build(content) {
    buildDanteController(content);
    return {};
  },
  targets: {},
  tutorials: [],
  intents: [],
  greeting: 'Hallo! Hier kannst du Dante-Routing und Patching lernen.',
  placeholder: 'Frag z. B. „Wie patche ich die Rio auf den QL1?“'
};
