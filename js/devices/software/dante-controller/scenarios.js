/**
 * dante-controller/scenarios.js – Benannte Demo-Zustände für Tutorials und
 * die Schritt-Parameter, die device.js auswertet (applyStep).
 *
 * Ein Szenario setzt zuerst alles auf den Zustand ab Werk (store.actions.reset)
 * und wendet dann die Felder hier an. Dieselben Felder dürfen auch in den
 * screenParams einzelner Tutorial-Schritte stehen:
 *   tab          Reiter des Hauptfensters ('routing' | 'info' | 'clock' | 'network' | 'events')
 *   expandRx     { geräteId: true|false } Empfänger auf-/zuklappen
 *   expandTx     { geräteId: true|false } Sender auf-/zuklappen
 *   deviceView   geräteId (Device View öffnen) | null (schließen)
 *   dvTab        Reiter im Device View
 *   dropdown     offene Auswahlliste im Device View ('device' | 'samplerate' | 'latency'); fehlt = zu
 *   ensure       [[rxGerät, rxKanal, txGerät, txKanal, an?]] Abos sicherstellen
 *   unsubscribe  [[rxGerät, rxKanal]] Abos entfernen
 *   sampleRate   { geräteId: Hz }
 *   latency      { geräteId: ms }
 *   preferred    { geräteId: true|false }
 *   txLabel      [geräteId, kanal, name]
 */
import { DEVICE_CONFIG } from './config.js';

export const SCENARIOS = {
  /** Ab Werk. */
  default: {},
  /** Rio-Eingang 1 → QL1 Kanal 1: Abo fehlt noch, QL1-Empfänger zugeklappt. */
  route: { tab: 'routing', unsubscribe: [['ql1', '{rxch}']], expandRx: { ql1: false } },
  /** Rote Abos: Rio läuft mit falscher Sample Rate. */
  red: { tab: 'routing', sampleRate: { rio: DEVICE_CONFIG.wrongSampleRate }, expandRx: { ql1: true } }
};
