/**
 * yamaha/dm3/screens.js – Touchscreen-Fenster der Yamaha DM3 (9″ Multi-Touchscreen).
 * Orientiert am offiziellen Yamaha DM3 Reference Manual:
 *  - HA Gain & +48V im INPUT-Screen (mit TOUCH AND TURN verstellbar)
 *  - HPF direkt im EQ-Screen (HPF ON → HPF Handle → TOUCH AND TURN)
 *  - SCENE LIST über die obere Szenen-Anzeige
 *  - SETUP → PATCH → DANTE PATCH (nur DM3 Dante-Version!)
 * // ANNAHME: Vereinfachte schematische Darstellung der DM3-Touchscreen-Dialoge.
 */
import { buildEqCurveSvg, escapeHtml } from '../dm-common/components.js';
import { DM3_DANTE_SOURCES } from './config.js';

export function createDm3Screens(store) {
  return {
    input: {
      title: 'DM3 – INPUT / HA GAIN',
      render() {
        const ch = store.getSelectedChannel();
        return `
          <div class="dm-overlay-bar">
            <span class="dm-overlay-title">CH ${ch.id} (${escapeHtml(ch.name)}) · INPUT / HA GAIN</span>
            <button type="button" class="dm-overlay-close" data-control="dm3-scr-close" data-action="close-screen">✕ Schließen</button>
          </div>
          <div class="dm-panel-grid">
            <div class="dm-box">
              <div class="dm-kv-row"><span>HEAD AMP (HA) GAIN</span><span class="dm-big-val">${ch.gain > 0 ? '+' : ''}${ch.gain} dB</span></div>
              <div class="dm-ctrl-row">
                <button type="button" class="dm-chip" data-control="dm3-scr-gain-minus" data-action="gain-delta" data-val="-3">−3 dB</button>
                <button type="button" class="dm-chip is-on" data-control="dm3-scr-gain-field" data-action="gain-delta" data-val="3">Gain +3 dB (T&amp;T)</button>
                <button type="button" class="dm-chip ${ch.phantom ? 'is-danger' : ''}" data-control="dm3-scr-48v" data-action="toggle-48v">+48V ${ch.phantom ? 'ON' : 'OFF'}</button>
              </div>
              <div class="dm-note">Quelle: ${escapeHtml(ch.source)} · Gain-Feld antippen und rechts mit [TOUCH AND TURN] feinregeln.</div>
            </div>
            <div class="dm-box">
              <div class="dm-kv-row"><span>HPF-HINWEIS (DM3)</span><span class="dm-note" style="color:#fbbf24;">Im EQ-Screen</span></div>
              <div class="dm-note">Auf der Yamaha DM3 wird der Hochpassfilter (HPF) direkt im <strong>EQ-Screen</strong> eingeschaltet und per HPF-Handle + [TOUCH AND TURN] geregelt.</div>
              <div class="dm-ctrl-row">
                <button type="button" class="dm-chip is-on" data-control="dm3-scr-goto-eq" data-action="open-tab" data-tab="eq">Zum EQ / HPF-Screen →</button>
              </div>
            </div>
          </div>
        `;
      }
    },

    eq: {
      title: 'DM3 – 4-Band EQ & HPF',
      render() {
        const state = store.get();
        const ch = store.getSelectedChannel();
        const activeBand = ch.eq[state.eqBandIndex] ?? ch.eq[0];
        return `
          <div class="dm-overlay-bar">
            <span class="dm-overlay-title">CH ${ch.id} (${escapeHtml(ch.name)}) · EQ &amp; HPF</span>
            <div class="dm-ctrl-row">
              <button type="button" class="dm-chip ${ch.hpfOn ? 'is-danger' : ''}" data-control="dm3-scr-hpf-on" data-action="toggle-hpf">HPF ${ch.hpfOn ? 'ON' : 'OFF'}</button>
              <button type="button" class="dm-chip ${state.tntTarget === 'hpf' ? 'is-amber' : ''}" data-control="dm3-scr-hpf-handle" data-action="focus-hpf">HPF Handle: ${ch.hpfFreq} Hz</button>
              <button type="button" class="dm-chip ${ch.eqOn ? 'is-on' : ''}" data-control="dm3-scr-eq-on" data-action="toggle-eq">EQ ${ch.eqOn ? 'ON' : 'OFF'}</button>
              <button type="button" class="dm-overlay-close" data-control="dm3-scr-close" data-action="close-screen">✕</button>
            </div>
          </div>
          ${buildEqCurveSvg({ hpfOn: ch.hpfOn, hpfFreq: ch.hpfFreq, eqOn: ch.eqOn, bands: ch.eq })}
          <div class="dm-eq-bands">
            ${ch.eq.map((b, idx) => `
              <button type="button" class="dm-eq-band-card ${idx === state.eqBandIndex ? 'is-selected' : ''}" data-control="dm3-scr-eq-band-${b.id}" data-action="eq-band" data-val="${idx}">
                <div><strong>${b.label}</strong></div>
                <div>${b.freq >= 1000 ? `${(b.freq / 1000).toFixed(1)} kHz` : `${b.freq} Hz`}</div>
                <div>${b.gain > 0 ? '+' : ''}${b.gain.toFixed(1)} dB · Q ${b.q.toFixed(1)}</div>
              </button>
            `).join('')}
          </div>
          <div class="dm-ctrl-row">
            <span class="dm-note">Aktives Band: <strong>${activeBand.label}</strong></span>
            <button type="button" class="dm-chip" data-control="dm3-scr-eq-gain-minus" data-action="eq-gain" data-val="-2">Gain −2 dB</button>
            <button type="button" class="dm-chip" data-control="dm3-scr-eq-gain-plus" data-action="eq-gain" data-val="2">Gain +2 dB</button>
            <button type="button" class="dm-chip" data-control="dm3-scr-hpf-up" data-action="hpf-delta" data-val="20">HPF +20 Hz</button>
          </div>
        `;
      }
    },

    'scene-list': {
      title: 'DM3 – SCENE LIST',
      render() {
        const state = store.get();
        return `
          <div class="dm-overlay-bar">
            <span class="dm-overlay-title">SCENE LIST · Aktiv: ${String(state.activeScene).padStart(3, '0')}</span>
            <button type="button" class="dm-overlay-close" data-control="dm3-scr-close" data-action="close-screen">✕ Schließen</button>
          </div>
          <div class="dm-scene-list">
            ${state.scenes.map((s) => `
              <button type="button" class="dm-scene-row ${s.num === state.selectedScene ? 'is-selected' : ''}" data-control="dm3-scr-scene-${s.num}" data-action="select-scene" data-val="${s.num}">
                <span class="dm-scene-num">${String(s.num).padStart(3, '0')}</span>
                <span>${escapeHtml(s.title)}</span>
                <span class="dm-note">${escapeHtml(s.note)}</span>
              </button>
            `).join('')}
          </div>
          <div class="dm-scene-actions">
            <span class="dm-note">Ziel-Slot: Scene ${String(state.selectedScene).padStart(3, '0')}</span>
            <div class="dm-ctrl-row">
              <button type="button" class="dm-chip is-amber" data-control="dm3-scr-scene-store" data-action="store-scene">STORE (Speichern)</button>
              <button type="button" class="dm-chip is-on" data-control="dm3-scr-scene-recall" data-action="recall-scene">RECALL (Abrufen)</button>
            </div>
          </div>
        `;
      }
    },

    'setup-patch': {
      title: 'DM3 – SETUP › PATCH › DANTE PATCH',
      render() {
        const state = store.get();
        const rows = [1, 2, 3, 4];
        return `
          <div class="dm-overlay-bar">
            <span class="dm-overlay-title">SETUP › DANTE PATCH · ${escapeHtml(state.danteDevice)} (nur DM3 Dante)</span>
            <button type="button" class="dm-overlay-close" data-control="dm3-scr-close" data-action="close-screen">✕ Schließen</button>
          </div>
          <div class="dm-note" style="color:#d8b4fe;">Hinweis: Dante-Patching (16×16 @ 96 kHz) ist <strong>nur bei der DM3 (Dante-Version)</strong> verfügbar – nicht bei der DM3 Standard.</div>
          <div class="dm-patch-table">
            <div class="dm-patch-head">DM3 Input</div>
            ${DM3_DANTE_SOURCES.map((src) => `<div class="dm-patch-head">${escapeHtml(src.label)}</div>`).join('')}
            ${rows.map((chId) => {
              const ch = state.channels.find((c) => c.id === chId);
              const current = state.dantePatch[chId];
              return `
                <div class="dm-patch-rowlabel">CH ${chId} (${escapeHtml(ch?.name ?? '')})</div>
                ${DM3_DANTE_SOURCES.map((src) => `
                  <button type="button" class="dm-patch-cell ${current === src.id ? 'is-patched' : ''}" data-control="dm3-patch-ch${chId}-tio${src.id}" data-action="dante-patch" data-ch="${chId}" data-tio="${src.id}">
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
