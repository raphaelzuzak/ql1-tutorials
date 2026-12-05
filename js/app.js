/**
 * app.js – Einstiegspunkt: Ladeanzeige (Prozent), Aufbau der Ansichten
 * (Vorderseite, Rückseite, StageMix), Tutorial-Liste, Ansichtsumschaltung
 * und Skalierung, sobald #app sichtbar ist.
 */
import { APP } from './config.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function setProgress(percent, text) {
  document.getElementById('progress-fill').style.width = `${percent}%`;
  document.getElementById('progress-percent').textContent = `${Math.round(percent)}%`;
  if (text) document.querySelector('.loading-text').textContent = text;
}

function buildTutorialList() {
  const list = document.getElementById('tutorial-list');
  list.innerHTML = '';
  APP.tutorials.forEach((title) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tutorial-item';
    button.textContent = title;
    button.addEventListener('click', () => alert(`Tutorial: ${title} (kommt als Nächstes)`));
    item.append(button);
    list.append(item);
  });
}

async function init() {
  try {
    setProgress(APP.progress.start, 'Starte...');
    await wait(APP.loadingStepDelayMs);

    setProgress(APP.progress.modulesLoaded, 'Lade Module...');
    const [{ createState }, { buildConsole }, { createRearView }, { createStageMixView }, { initViews }] = await Promise.all([
      import('./state.js'),
      import('./console.js'),
      import('./rear/rearPanel.js'),
      import('./stagemix/stageMix.js'),
      import('./views.js')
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

    setProgress(APP.progress.tutorialsLoaded, 'Lade Tutorials...');
    buildTutorialList();

    setProgress(APP.progress.done, 'Fertig');
    await wait(APP.loadingFinishDelayMs);

    document.getElementById('loading-overlay').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    // Erst jetzt hat der Container eine Größe (vorher display:none).
    // views.show() blendet die Ansicht aus dem URL-Hash ein und skaliert sie.
    views.show();
  } catch (error) {
    console.error(error);
    setProgress(0, `Fehler: ${error.message}`);
  }
}

init();
