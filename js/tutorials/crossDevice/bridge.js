/**
 * tutorials/crossDevice/bridge.js – Brücke von den Chats einzelner Geräte zu
 * den geräteübergreifenden Tutorials.
 *
 * Erkennt eine Frage im Chat eines Geräts (z. B. QL1: „Dante Patch QL1 Rio“,
 * „Wie verbinde ich QL1 mit Dante Controller?“) ein Tutorial mit passendem
 * match-Eintrag, antwortet der Chat kurz und öffnet die Setup-Ansicht
 * (#setup=<connection>) mit dem gestarteten Tutorial. Der Starter kommt vom
 * Geräte-Router (js/devices/index.js), weil die Chats vor ihm entstehen.
 *
 * match im Tutorial: Liste von Alternativen { chats?: string[], groups: string[][] }.
 * Eine Alternative trifft, wenn aus JEDER Gruppe mindestens ein Stichwort als
 * Wortanfang im normalisierten Text steht (normalize: klein, ohne Umlaute).
 * chats: nur in den Chats dieser Geräte (Geräte-ID) aktiv; ohne Angabe überall.
 */
import { normalize } from '../nlu/text.js';
import { CROSS_DEVICE_TUTORIALS } from './index.js';

/** Zeit, damit die Antwort im Chat steht, bevor die Ansicht wechselt. */
const START_DELAY_MS = 450;

/** @type {((tutorialId: string) => void)|null} */
let starter = null;
export function setCrossStarter(fn) { starter = fn; }

const hits = (text, keywords) => keywords.some((keyword) => (' ' + text).includes(' ' + normalize(keyword)));

/**
 * @param {string} question
 * @param {string|null} chatDevice  Geräte-ID des Chats, in dem gefragt wurde
 * @returns {Object|null} Tutorial oder null
 */
export function matchCrossTutorial(question, chatDevice = null) {
  const text = normalize(question);
  if (!text) return null;
  return CROSS_DEVICE_TUTORIALS.find((tutorial) => (tutorial.match ?? []).some((alternative) =>
    (!alternative.chats || (chatDevice && alternative.chats.includes(chatDevice)))
    && alternative.groups.every((group) => hits(text, group)))) ?? null;
}

/**
 * @returns {{ text: string, tutorial: null, crossTutorial: string }|null}
 */
export function crossAnswer(question, chatDevice = null) {
  if (!starter) return null;
  const tutorial = matchCrossTutorial(question, chatDevice);
  if (!tutorial) return null;
  setTimeout(() => starter?.(tutorial.id), START_DELAY_MS);
  return {
    text: 'Das läuft über mehrere Geräte: „' + tutorial.title + '“. Ich öffne die Setup-Ansicht mit beiden Geräten und zeige dir die Schritte – die Markierung wechselt zwischen den Flächen.',
    crossTutorial: tutorial.id
  };
}

/** Umhüllt einen Antwort-Provider: Fragen zu Setups zuerst, sonst der ursprüngliche. */
export function withCrossDevice(provider, chatDevice) {
  return { ...provider, answer: (question, context) => crossAnswer(question, chatDevice) ?? provider.answer(question, context) };
}
