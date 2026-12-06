// Tabellengesteuerter Test des lokalen QL1-Chats (js/tutorials/nlu/).
// Aufruf (ohne Abhängigkeiten):  node tests/matcher.test.mjs
// Jede Zeile: Frage → erwartete Art (kind), Tutorial, optional Parameter.
import { createLocalAnswerProvider } from '../js/tutorials/answerProvider.js';
import { TUTORIALS, getTutorial } from '../js/tutorials/data/index.js';

const provider = createLocalAnswerProvider({ getTutorial, tutorials: TUTORIALS, delayMs: 0 });

/** kind: start | tone | explain | disambiguate | suggest | help | fallback
 *  tutorial: gestartetes Tutorial (start) bzw. erster Vorschlag (sonst)
 *  includes: alle diese Tutorials müssen unter den Vorschlägen sein
 *  params: erwartete Parameter (Teilmenge) */
const CASES = [
  // Automixer
  ['Wie aktiviere ich den Automixer?', { kind: 'start', tutorial: 'automixer' }],
  ['automixer einrichten', { kind: 'start', tutorial: 'automixer' }],
  ['Wie geht der Automxer', { kind: 'start', tutorial: 'automixer' }],
  ['dugan auf dem podium', { kind: 'start', tutorial: 'automixer' }],
  ['Automixer kurz und schnell', { kind: 'start', tutorial: 'automixer-quick' }],
  ['Automixer Kurzfassung für Kanal 3', { kind: 'start', tutorial: 'automixer-quick', params: { channel: 3 } }],
  ['Was bedeuten die Automixer Parameter?', { kind: 'start', tutorial: 'automixer-params' }],
  ['Automixer weight und override einstellen', { kind: 'start', tutorial: 'automixer-params' }],
  ['Was macht der Automixer?', { kind: 'explain', tutorial: 'automixer' }],
  ['Wofür ist WEIGHT?', { kind: 'explain', tutorial: 'automixer-params' }],
  // Gain / HPF / Phantom
  ['Wie stelle ich das Gain ein?', { kind: 'start', tutorial: 'gain-hpf' }],
  ['Mikro auf Kanal 4 einpegeln', { kind: 'start', tutorial: 'gain-hpf', params: { channel: 4 } }],
  ['Kanal 7 clippt, was tun', { kind: 'start', tutorial: 'gain-hpf', params: { channel: 7 } }],
  ['Hochpass einschalten', { kind: 'start', tutorial: 'gain-hpf' }],
  ['Low Cut bei CH3', { kind: 'start', tutorial: 'gain-hpf', params: { channel: 3 } }],
  ['Was macht der HPF?', { kind: 'explain', tutorial: 'gain-hpf' }],
  ['was macht der hochpas', { kind: 'explain', tutorial: 'gain-hpf' }],
  ['Was ist Phantomspeisung?', { kind: 'explain', tutorial: 'gain-hpf' }],
  ['+48V einschalten', { kind: 'start', tutorial: 'gain-hpf' }],
  // EQ
  ['Wie benutze ich den EQ?', { kind: 'start', tutorial: 'eq-basics' }],
  ['Equaliser auf Kanal zwei', { kind: 'start', tutorial: 'eq-basics', params: { channel: 2 } }],
  ['EQ flat machen', { kind: 'start', tutorial: 'eq-basics' }],
  ['Was ist ein EQ', { kind: 'explain', tutorial: 'eq-basics' }],
  ['EQ bei 300 Hz absenken', { kind: 'start', tutorial: 'eq-basics' }],
  // Szenen
  ['Szene speichern', { kind: 'start', tutorial: 'scene-store' }],
  ['Wie speichere ich eine Szene?', { kind: 'start', tutorial: 'scene-store' }],
  ['scene 12 store', { kind: 'start', tutorial: 'scene-store', params: { scene: 12 } }],
  ['Szene 3 abrufen', { kind: 'start', tutorial: 'scene-recall', params: { scene: 3 } }],
  ['Szene laden', { kind: 'start', tutorial: 'scene-recall' }],
  ['Szenen', { kind: 'suggest', includes: ['scene-store', 'scene-recall'] }],
  ['Was ist eine Szene?', { kind: 'explain', tutorial: 'scene-store' }],
  // Dante
  ['Dante patch', { kind: 'start', tutorial: 'dante-patch' }],
  ['Wie patche ich die Rio auf Kanal 5?', { kind: 'start', tutorial: 'dante-patch', params: { channel: 5 } }],
  ['Stagebox einrichten', { kind: 'start', tutorial: 'dante-patch' }],
  ['Was ist Dante?', { kind: 'explain', tutorial: 'dante-patch' }],
  ['Danke!', { kind: 'fallback' }],
  // Monitor / DCA / Mute / Cue
  ['Monitormix für den Sänger machen', { kind: 'start', tutorial: 'sends-on-fader' }],
  ['Sends on Fader auf Mix 3', { kind: 'start', tutorial: 'sends-on-fader', params: { mix: 3 } }],
  ['In-Ear Mix einstellen', { kind: 'start', tutorial: 'sends-on-fader' }],
  ['Kanal 6 auf DCA 2 legen', { kind: 'start', tutorial: 'dca-mute', params: { channel: 6, dca: 2 } }],
  ['Mutegruppe zuweisen', { kind: 'start', tutorial: 'dca-mute' }],
  ['Was ist ein DCA?', { kind: 'explain', tutorial: 'dca-mute' }],
  ['Kanal 2 vorhören', { kind: 'start', tutorial: 'cue-solo', params: { channel: 2 } }],
  ['Solo im Kopfhörer', { kind: 'start', tutorial: 'cue-solo' }],
  // USB
  ['Show auf USB speichern', { kind: 'start', tutorial: 'usb-save' }],
  ['Backup auf Stick sichern', { kind: 'start', tutorial: 'usb-save' }],
  ['Showfile vom USB-Stick laden', { kind: 'start', tutorial: 'usb-load' }],
  ['speichern', { kind: 'fallback', includes: ['scene-store', 'usb-save'] }],
  // Octaver
  ['Gitarre auf Kanal 2 eine Oktave tiefer (Octaver)', { kind: 'start', tutorial: 'guitar-pitch', params: { channel: 2 } }],
  ['pitch shifter auf ch 4', { kind: 'start', tutorial: 'guitar-pitch', params: { channel: 4 } }],
  // Klangprobleme (instrument- und kanalabhängig)
  ['Gitarre auf Kanal 2 ist zu höhenlastig, mach sie bassiger', { kind: 'tone', tutorial: 'tone-warmer', includes: ['guitar-pitch'], params: { channel: 2, instrument: 'Gitarre' } }],
  ['gitare klingt zu hell', { kind: 'tone', tutorial: 'tone-warmer', params: { channel: 2, instrument: 'Gitarre' } }],
  ['Die Gitarre auf CH7 ist so schrill', { kind: 'tone', tutorial: 'tone-warmer', params: { channel: 7 } }],
  ['Stimme zu dumpf', { kind: 'tone', tutorial: 'tone-clarity', params: { instrument: 'Stimme', channel: 5 } }],
  ['Vocals auf Kanal 3 klingen dumpf und undeutlich', { kind: 'tone', tutorial: 'tone-clarity', params: { channel: 3, instrument: 'Stimme' } }],
  ['Sprecher versteht man schlecht, klingt muffig', { kind: 'tone', tutorial: 'tone-clarity' }],
  ['Kick mehr Druck', { kind: 'tone', tutorial: 'tone-punch', params: { instrument: 'Kick', channel: 1 } }],
  ['Bassdrum auf Kanal 9 braucht mehr Punch', { kind: 'tone', tutorial: 'tone-punch', params: { channel: 9, instrument: 'Kick' } }],
  ['Bass matscht', { kind: 'tone', tutorial: 'tone-mud', params: { instrument: 'Bass', channel: 3 } }],
  ['der E-Bass auf Kanal 4 ist total matschig', { kind: 'tone', tutorial: 'tone-mud', params: { channel: 4, instrument: 'Bass' } }],
  ['Gitarre klingt dünn', { kind: 'tone', tutorial: 'tone-warmer', params: { instrument: 'Gitarre' } }],
  ['Kanal 8 dröhnt', { kind: 'tone', tutorial: 'tone-mud', params: { channel: 8 } }],
  ['Stimme zu dumpf und Bass matscht', { kind: 'disambiguate', includes: ['tone-clarity', 'tone-mud'] }],
  ['Was mache ich wenn die Stimme dumpf klingt?', { kind: 'tone', tutorial: 'tone-clarity' }],
  // Mehrdeutig / Hilfe / Fallback
  ['Gain und EQ einstellen', { kind: 'disambiguate', includes: ['gain-hpf', 'eq-basics'] }],
  ['Hilfe', { kind: 'help' }],
  ['Welche Tutorials gibt es?', { kind: 'help' }],
  ['Wie spät ist es?', { kind: 'fallback' }],
  ['Pizza bestellen', { kind: 'fallback' }],
  ['Kanal 20 einpegeln', { kind: 'start', tutorial: 'gain-hpf', params: { channel: 1 }, textIncludes: 'Kanal 20' }]
];

let failed = 0;
for (const [question, expected] of CASES) {
  const answer = await provider.answer(question, {});
  const started = answer.tutorial?.id;
  const firstSuggestion = answer.suggestions?.find((s) => s.tutorial)?.tutorial;
  const tutorial = started ?? firstSuggestion;
  const params = answer.tutorial?.params ?? answer.suggestions?.[0]?.params ?? {};
  const suggested = (answer.suggestions ?? []).map((s) => s.tutorial).filter(Boolean);
  const problems = [];
  if (expected.kind && answer.kind !== expected.kind) problems.push(`kind ${answer.kind} ≠ ${expected.kind}`);
  if (expected.tutorial && tutorial !== expected.tutorial) problems.push(`tutorial ${tutorial} ≠ ${expected.tutorial}`);
  for (const id of expected.includes ?? []) if (!suggested.includes(id) && started !== id) problems.push(`fehlt Vorschlag ${id}`);
  for (const [key, value] of Object.entries(expected.params ?? {})) if (params[key] !== value) problems.push(`${key}=${params[key]} ≠ ${value}`);
  if (expected.textIncludes && !answer.text.includes(expected.textIncludes)) problems.push(`Text ohne "${expected.textIncludes}"`);
  if (answer.tutorial && !getTutorial(answer.tutorial.id)) problems.push('unbekanntes Tutorial');
  if (problems.length) {
    failed++;
    console.log(`✗ ${question}\n    ${problems.join('; ')}\n    → ${JSON.stringify({ kind: answer.kind, tutorial, params, concepts: answer.concepts })}`);
  } else {
    console.log(`✓ ${question}  → ${answer.kind}${tutorial ? ` ${tutorial}` : ''}`);
  }
}
console.log(`\n${CASES.length - failed}/${CASES.length} bestanden`);
process.exit(failed ? 1 : 0);
