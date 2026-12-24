/**
 * yamaha/dm7/screens.js – Touchscreen-Fenster der Yamaha DM7 (Main Screen 1).
 * // ANNAHME: Vereinfachte schematische Darstellung der DM7-Touchscreen-Dialoge (HA/Gain, PEQ, Scene List, Dante Input Patch).
 */
import { buildEqCurveSvg, escapeHtml } from '../dm-common/components.js';
import { DM7_DANTE_SOURCES } from './config.js';

export function createDm7Screens(store) {
  return {
    'ha-gain': {
      title: 'DM7 – HA / Gain & HPF',
      render() {
        const ch = store.getSelectedChannel();
        return `
          <div class="dm-overlay-bar">
            <span class="dm-overlay-title">CH ${ch.id} (${escapeHtml(ch.name)}) · HA / GAIN &amp; HPF</span>
            <button type="button" class="dm-overlay-close" data-control="dm7-scr-close" data-action="close-screen">✕ Schließen</button>
          </div>
          <div class="dm-panel-grid">
            <div class="dm-box">
              <div class="dm-kv-row"><span>HEAD AMP (HA) GAIN</span><span class="dm-big-val">${ch.gain > 0 ? '+' : ''}${ch.gain} dB</span></div>
              <div class="dm-ctrl-row">
                <button type="button" class="dm-chip" data-control="dm7-scr-gain-minus" data-action="gain-delta" data-val="-3">−3 dB</button>
                <button type="button" class="dm-chip is-on" data-control="dm7-scr-gain-plus" data-action="gain-delta" data-val="3">+3 dB</button>
                <button type="button" class="dm-chip ${ch.phantom ? 'is-danger' : ''}" data-control="dm7-scr-48v" data-action="toggle-48v">+48V ${ch.phantom ? 'ON' : 'OFF'}</button>
              </div>
              <div class="dm-note">Eingang: ${escapeHtml(ch.danteIn)} · Zielpegel ca. −18 dBFS (Nominal)</div>
            </div>
            <div class="dm-box">
              <div class="dm-kv-row"><span>HIGH PASS FILTER (HPF)</span><span class="dm-big-val">${ch.hpfFreq} Hz</span></div>
              <div class="dm-ctrl-row">
                <button type="button" class="dm-chip ${ch.hpfOn ? 'is-on' : ''}" data-control="dm7-scr-hpf-on" data-action="toggle-hpf">HPF ${ch.hpfOn ? 'ON' : 'OFF'}</button>
                <button type="button" class="dm-chip" data-control="dm7-scr-hpf-down" data-action="hpf-delta" data-val="-20">−20 Hz</button>
                <button type="button" class="dm-chip" data-control="dm7-scr-hpf-up" data-action="hpf-delta" data-val="20">+20 Hz</button>
              </div>
              <div class="dm-note">Trittschallfilter entfernt tieffrequentes Rumpeln (z. B. 80–120 Hz bei Gesang/Sprache).</div>
            </div>
          </div>
        `;
      }
    },

    eq: {
      title: 'DM7 – 4-Band Parametric EQ',
      render() {
        const state = store.get();
        const ch = store.getSelectedChannel();
        const activeBand = ch.eq[state.eqBandIndex] ?? ch.eq[0];
        return `
          <div class="dm-overlay-bar">
            <span class="dm-overlay-title">CH ${ch.id} (${escapeHtml(ch.name)}) · 4-BAND EQ</span>
            <div class="dm-ctrl-row">
              <button type="button" class="dm-chip ${ch.eqOn ? 'is-on' : ''}" data-control="dm7-scr-eq-on" data-action="toggle-eq">EQ ${ch.eqOn ? 'ON' : 'OFF'}</button>
              <button type="button" class="dm-overlay-close" data-control="dm7-scr-close" data-action="close-screen">✕</button>
            </div>
          </div>
          ${buildEqCurveSvg({ hpfOn: ch.hpfOn, hpfFreq: ch.hpfFreq, eqOn: ch.eqOn, bands: ch.eq })}
          <div class="dm-eq-bands">
            ${ch.eq.map((b, idx) => `
              <button type="button" class="dm-eq-band-card ${idx === state.eqBandIndex ? 'is-selected' : ''}" data-control="dm7-scr-eq-band-${b.id}" data-action="eq-band" data-val="${idx}">
                <div><strong>${b.label}</strong></div>
                <div>${b.freq >= 1000 ? `${(b.freq / 1000).toFixed(1)} kHz` : `${b.freq} Hz`}</div>
                <div>${b.gain > 0 ? '+' : ''}${b.gain.toFixed(1)} dB · Q ${b.q.toFixed(1)}</div>
              </button>
            `).join('')}
          </div>
          <div class="dm-ctrl-row">
            <span class="dm-note">Aktives Band: <strong>${activeBand.label}</strong></span>
            <button type="button" class="dm-chip" data-control="dm7-scr-eq-gain-minus" data-action="eq-gain" data-val="-2">Gain −2 dB</button>
            <button type="button" class="dm-chip" data-control="dm7-scr-eq-gain-plus" data-action="eq-gain" data-val="2">Gain +2 dB</button>
            <button type="button" class="dm-chip" data-control="dm7-scr-eq-freq-down" data-action="eq-freq" data-val="-1">Freq −</button>
            <button type="button" class="dm-chip" data-control="dm7-scr-eq-freq-up" data-action="eq-freq" data-val="1">Freq +</button>
          </div>
        `;
      }
    },

    'scene-list': {
      title: 'DM7 – SCENE LIST',
      render() {
        const state = store.get();
        return `
          <div class="dm-overlay-bar">
            <span class="dm-overlay-title">SCENE LIST · Aktiv: ${String(state.activeScene).padStart(3, '0')}</span>
            <button type="button" class="dm-overlay-close" data-control="dm7-scr-close" data-action="close-screen">✕ Schließen</button>
          </div>
          <div class="dm-scene-list">
            ${state.scenes.map((s) => `
              <button type="button" class="dm-scene-row ${s.num === state.selectedScene ? 'is-selected' : ''}" data-control="dm7-scr-scene-${s.num}" data-action="select-scene" data-val="${s.num}">
                <span class="dm-scene-num">${String(s.num).padStart(3, '0')}</span>
                <span>${escapeHtml(s.title)}</span>
                <span class="dm-note">${escapeHtml(s.note)}</span>
              </button>
            `).join('')}
          </div>
          <div class="dm-scene-actions">
            <span class="dm-note">Ziel-Slot: Scene ${String(state.selectedScene).padStart(3, '0')}</span>
            <div class="dm-ctrl-row">
              <button type="button" class="dm-chip is-amber" data-control="dm7-scr-scene-store" data-action="store-scene">STORE (Speichern)</button>
              <button type="button" class="dm-chip is-on" data-control="dm7-scr-scene-recall" data-action="recall-scene">RECALL (Abrufen)</button>
            </div>
          </div>
        `;
      }
    },

    'dante-patch': {
      title: 'DM7 – DANTE INPUT PATCH',
      render() {
        const state = store.get();
        const rows = [1, 2, 3, 4];
        return `
          <div class="dm-overlay-bar">
            <span class="dm-overlay-title">DANTE PATCH (INPUT) · ${escapeHtml(state.danteDevice)} · 96 kHz</span>
            <button type="button" class="dm-overlay-close" data-control="dm7-scr-close" data-action="close-screen">✕ Schließen</button>
          </div>
          <div class="dm-note">Wähle pro DM7-Eingangskanal (Zeile) den gewünschten Dante-Kanal der Stagebox (${escapeHtml(state.danteDevice)}).</div>
          <div class="dm-patch-table">
            <div class="dm-patch-head">DM7 Input</div>
            ${DM7_DANTE_SOURCES.map((src) => `<div class="dm-patch-head">${escapeHtml(src.label)}</div>`).join('')}
            ${rows.map((chId) => {
              const ch = state.channels.find((c) => c.id === chId);
              const current = state.dantePatch[chId];
              return `
                <div class="dm-patch-rowlabel">CH ${chId} (${escapeHtml(ch?.name ?? '')})</div>
                ${DM7_DANTE_SOURCES.map((src) => `
                  <button type="button" class="dm-patch-cell ${current === src.id ? 'is-patched' : ''}" data-control="dm7-patch-ch${chId}-rio${src.id}" data-action="dante-patch" data-ch="${chId}" data-rio="${src.id}">
                    ${current === src.id ? '● PATCHED' : `Dante ${src.id}`}
                  </button>
                `).join('')}
              `;
            }).join('')}
          </div>
        `;
      }
    }
  };
}
