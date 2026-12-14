/**
 * app.js – Einstiegspunkt: Ladeanzeige (Prozent), Aufbau der Ansichten
 * (Vorderseite, Rückseite, StageMix), Tutorial-Liste, Ansichtsumschaltung
 * und Skalierung, sobald #app sichtbar ist. Das Tutorial-System (Chat,
 * Schritte, Highlights) liegt in js/tutorials/.
 */
import { APP } from './config.js';
import { initLayoutMode, initZoom } from './layout.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function setProgress(percent, text) {
  document.getElementById('progress-fill').style.width = `${percent}%`;
  document.getElementById('progress-percent').textContent = `${Math.round(percent)}%`;
  if (text) document.querySelector('.loading-text').textContent = text;
}

async function init() {
  try {
    // Breakpoints → body[data-layout]/[data-height], bevor irgendetwas skaliert wird.
    initLayoutMode();
    setProgress(APP.progress.start, 'Starte...');
    await wait(APP.loadingStepDelayMs);

    setProgress(APP.progress.modulesLoaded, 'Lade Module...');
    const [{ createState }, { buildConsole }, { createRearView }, { createStageMixView }, { initViews }, { initTutorials }] = await Promise.all([
      import('./state.js'),
      import('./console.js'),
      import('./rear/rearPanel.js'),
      import('./stagemix/stageMix.js'),
      import('./views.js'),
      import('./tutorials/index.js')
    ]);

    setProgress(APP.progress.consoleBuilt, 'Baue QL1 Oberfläche...');
    // Ein gemeinsamer Zustand für alle Ansichten (StageMix spiegelt Fader/ON).
    const state = createState();
    const frontContainer = document.getElementById('console-container');
    const { scale } = buildConsole(frontContainer, state);
    await wait(APP.loadingStepDelayMs);

    setProgress(APP.progress.rearBuilt, 'Baue Rückseite...');
    const rearContainer = document.getElementById('rear-container');
    const rear = createRearView(rearContainer);

    setProgress(APP.progress.stageMixBuilt, 'Baue StageMix...');
    const stageMixContainer = document.getElementById('stagemix-container');
    const stageMix = createStageMixView(stageMixContainer, state);

    const views = initViews({
      switcher: document.getElementById('view-switch'),
      views: [
        { id: 'front', container: frontContainer, scale },
        { id: 'rear', container: rearContainer, scale: rear.scale },
        { id: 'stagemix', container: stageMixContainer, scale: stageMix.scale }
      ]
    });

    // Geräte-Router (QL1 bleibt Standard; Chamsys-Pulte in js/devices/). Seine
    // views-Schnittstelle zeigt auf das aktive Gerät, damit der Zoom überall wirkt.
    const { createDeviceRouter } = await import('./devices/index.js');
    const devices = createDeviceRouter({ ql1: views });

    setProgress(APP.progress.tutorialsLoaded, 'Lade Tutorials...');
    const zoom = initZoom({ stage: document.getElementById('stage'), views: devices.views });

    // Fragen zu Setups über mehrere Geräte („Dante Patch QL1 Rio“) beantwortet zuerst
    // js/tutorials/crossDevice/bridge.js, sonst der lokale QL1-Provider.
    const [{ createLocalAnswerProvider }, { TUTORIALS, getTutorial }, { withCrossDevice }] = await Promise.all([
      import('./tutorials/answerProvider.js'),
      import('./tutorials/data/index.js'),
      import('./tutorials/crossDevice/bridge.js')
    ]);
    const ql1Tutorials = initTutorials({
      panel: document.getElementById('tutorial-panel'),
      windowLayer: frontContainer.querySelector('.ql1-screen__window-layer'),
      answerProvider: withCrossDevice(createLocalAnswerProvider({ getTutorial, tutorials: TUTORIALS }), 'ql1'),
      state,
      // Panel ein-/ausklappen ändert die Größe der Ansicht → neu skalieren.
      rescale: () => views.rescale(),
      zoom
    });

    // QL1 als Fläche der Setup-Ansicht (#setup=dante-ql1): Ansichten wie oben, ohne neu zu bauen.
    const { createQl1Pane } = await import('./devices/ql1Pane.js');
    devices.attachQl1Pane(createQl1Pane({
      views: [
        { id: 'front', container: frontContainer, scale },
        { id: 'rear', container: rearContainer, scale: rear.scale },
        { id: 'stagemix', container: stageMixContainer, scale: stageMix.scale }
      ],
      screenWindows: ql1Tutorials.screenWindows
    }));

    // Weitere Geräte (Chamsys QuickQ 20, MagicQ MQ250M), siehe js/devices/.
    await devices.mount({ zoom });

    // Erklärfenster beim Antippen von Bedienelementen (js/explain/, Texte pro Gerät).
    const { initExplain } = await import('./explain/index.js');
    initExplain();

    setProgress(APP.progress.done, 'Fertig');
    await wait(APP.loadingFinishDelayMs);

    document.getElementById('loading-overlay').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    // Erst jetzt hat der Container eine Größe (vorher display:none).
    // views.show() blendet die Ansicht aus dem URL-Hash ein und skaliert sie.
    views.show();
    devices.show();
  } catch (error) {
    console.error(error);
    setProgress(0, `Fehler: ${error.message}`);
  }
}

init();
