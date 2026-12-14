/**
 * Tutorial VR-120HD: Direkt streamen (DIRECT STREAM, Touchscreen <ON AIR>).
 * Quelle: Reference Manual, Kapitel Streaming („Touch <ON AIR>“ … „Touch <ON AIR> once more to stop streaming“).
 */
// UNSICHER: Bildschirmaufbau und Reihenfolge der Plattform-Auswahl schematisch.
export default {
  id: 'vr120-stream',
  title: 'Streaming starten (ON AIR)',
  summary: 'Netzwerk anschließen, im Touchscreen Plattform wählen und mit <ON AIR> den Stream starten und stoppen.',
  params: { platformId: 'youtube', platform: 'YouTube Live' },
  steps: [
    { text: 'Verbinde das Netzwerkkabel mit DIRECT STREAM auf der Rückseite. (Alternativ: Computer an USB STREAM, dann streamt der Computer.)', target: 'vr120-direct-stream', advance: 'next', screen: null },
    { text: 'Tippe im Touchscreen auf „STREAMING / RECORDING“.', target: 'vr120-touch-streaming', advance: 'click', screen: 'home' },
    { text: 'Wähle die Plattform „{platform}“ (Zugangsdaten bzw. Stream-Key werden einmalig eingerichtet).', target: 'vr120-touch-platform', advance: 'click', screen: 'stream' },
    { text: 'Tippe auf <ON AIR>: Der Stream startet, das Programmbild ist live im Internet.', target: 'vr120-touch-onair', advance: 'click', screen: 'stream' },
    { text: 'Der Stream läuft. Zum Beenden tippst du <ON AIR> noch einmal an.', target: 'vr120-touch-onair', advance: 'next', screen: 'stream-live' }
  ]
};
