/**
 * app.js – Einstiegspunkt: Ladeanzeige (Prozent), Aufbau der Konsole,
 * Tutorial-Liste und Skalierung, sobald #app sichtbar ist.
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
    const [{ createState }, { buildConsole }] = await Promise.all([
      import('./state.js'),
      import('./console.js')
    ]);

    setProgress(APP.progress.consoleBuilt, 'Baue QL1 Oberfläche...');
    const state = createState();
    const { scale } = buildConsole(document.getElementById('console-container'), state);
    await wait(APP.loadingStepDelayMs);

    setProgress(APP.progress.tutorialsLoaded, 'Lade Tutorials...');
    buildTutorialList();

    setProgress(APP.progress.done, 'Fertig');
    await wait(APP.loadingFinishDelayMs);

    document.getElementById('loading-overlay').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    // Erst jetzt hat der Container eine Größe (vorher display:none).
    scale();
  } catch (error) {
    console.error(error);
    setProgress(0, `Fehler: ${error.message}`);
  }
}

init();
