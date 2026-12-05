// Kosmokoers als los venster (Electron). Het spel zelf is hetzelfde index.html als op Schoolwijs.
// Starten: npm start   Een foto maken: npx electron . --screenshot shot.png   Zelftest: npx electron . --self-test out.json
'use strict';
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');

const args = process.argv;
const shotAt = args.indexOf('--screenshot');
const shotFile = shotAt >= 0 ? args[shotAt + 1] : null;
const testAt = args.indexOf('--self-test');
const testFile = testAt >= 0 ? args[testAt + 1] : null;

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1366, height: 800, minWidth: 360, minHeight: 500,
    title: 'Kosmokoers', backgroundColor: '#f7f1e6', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false },
  });
  if (testFile) {
    // Dezelfde zelftest als ?selftest in de browser.
    await win.loadFile(path.join(__dirname, 'index.html'), { search: 'selftest' });
    let out = null;
    for (let i = 0; i < 240 && !out; i++) {
      out = await win.webContents.executeJavaScript('window.__selftest || null');
      if (!out) await new Promise((r) => setTimeout(r, 250));
    }
    out = out || { version: 1, steps: [{ step: 'move', passed: false, detail: 'de zelftest gaf geen verslag binnen 60 s' }] };
    fs.writeFileSync(path.resolve(testFile), JSON.stringify(out, null, 1));
    app.exit(0);
    return;
  }
  await win.loadFile(path.join(__dirname, 'index.html'));
  if (!shotFile) return;
  await new Promise((r) => setTimeout(r, 2500));
  const img = await win.webContents.capturePage();
  fs.writeFileSync(path.resolve(shotFile), img.toPNG());
  app.exit(0);
});

app.on('window-all-closed', () => app.quit());
