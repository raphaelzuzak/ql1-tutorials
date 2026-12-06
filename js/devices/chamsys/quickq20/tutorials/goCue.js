/**
 * Tutorial QuickQ 20: Cue-Stack mit der GO-Taste abfahren.
 * Quellen (QuickQ-Handbuch v13, recordingcues.html):
 *  - "Changing a Chase to a Cue Stack" (Option "change to cue stack")
 *  - "Playing Back a Cue Stack" (Vorschau halten/doppeltippen öffnet die
 *    Cue-Liste; GO-Taste am Pult; laufender Cue grün umrandet)
 *  - "Go to a Cue"
 *  - "Theatre Mode" (GO unten rechts steuert dann nur Playback 1)
 */
// UNSICHER: Die Taste ❚❚ im MASTER-Bereich wird als Pause/Stop gedeutet
// (Foto-Symbol; das Handbuch zeigt dort nur ein Icon).
export default {
  id: 'qq20-go-cue',
  title: 'Cue-Stack mit GO abfahren',
  summary: 'Cue-Liste eines Playbacks öffnen und Cues mit GO nacheinander starten.',
  params: { playback: 1 },
  steps: [
    // Handbuch: "Selecting a playback by holding or double tapping on the cue stack preview … will display the cue list"
    { text: 'Halte oder doppeltippe im Touchscreen die Vorschau von Playback {playback}. Die Cue-Liste öffnet sich.', target: 'qq20-screen-preview', advance: 'click', screen: null },
    // Handbuch: "To change a chase to a cue stack … select the option change to cue stack"
    { text: 'Mehrere Cues auf einem Playback laufen ohne Theater-Modus als Chase. Für GO-Betrieb tippe auf „Change to Cue Stack“ (neue Cues bekommen 3 s Überblendzeit).', target: 'qq20-cuestack-change', advance: 'click', screen: 'cuestack' },
    // Handbuch: "Then the GO button on the console can be used to run the cues on the cue stack."
    { text: 'Drücke GO (▶) unten rechts im MASTER-Bereich. Der nächste Cue startet mit seiner Überblendzeit.', target: 'qq20-go', advance: 'click' },
    // Handbuch: "A running cue will have a green outline and a progress bar in the fade column."
    { text: 'Der laufende Cue hat einen grünen Rahmen und einen Fortschrittsbalken in der Fade-Spalte. Mit jedem GO geht es einen Cue weiter.', target: 'qq20-cuestack-running', advance: 'next' },
    { text: 'Mit der Pause-Taste (❚❚) hältst du einen laufenden Cue an.', target: 'qq20-pause', advance: 'click' },
    // Handbuch: "Go to a Cue"
    { text: 'Zu einem bestimmten Cue springst du mit „Go To Cue“ und tippst dann den Cue an.', target: 'qq20-cuestack-goto', advance: 'next' },
    // Handbuch "Theatre Mode"
    { text: 'Hinweis: Im Theater-Modus (Settings) steuert die GO-Taste nur Playback 1. Achte darauf, dass der Grand Master oben steht.', target: 'qq20-grand-master', advance: 'next', screen: null }
  ]
};
