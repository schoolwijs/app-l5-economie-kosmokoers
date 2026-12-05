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
    compareMechanics(out);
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

// Legt wat het spel deed (gemeten in de zelftest) naast app/mechanics.json, waarde per waarde.
// Getallen kloppen als ze binnen 0,5% liggen, of binnen de marge die bij een toevalsmeting staat.
function compareMechanics(out) {
  const file = path.join(__dirname, 'mechanics.json');
  const measured = Array.isArray(out.measured) ? out.measured : [];
  if (!fs.existsSync(file) || !measured.length) return;
  const sheet = JSON.parse(fs.readFileSync(file, 'utf8')).values || [];
  const rows = sheet.map((v) => {
    const got = measured.find((x) => x.name === v.name);
    if (!got) return { name: v.name, sheet: v.value, observed: null, match: null, how: 'niet gemeten' };
    let match;
    if (typeof v.value === 'number' && typeof got.observed === 'number') {
      const tol = got.tolerance ?? Math.max(1e-9, Math.abs(v.value) * 0.005);
      match = Math.abs(got.observed - v.value) <= tol + 1e-9;
    } else match = got.observed === v.value;
    return { name: v.name, sheet: v.value, observed: got.observed, match, how: got.how, ...(got.tolerance !== undefined ? { tolerance: got.tolerance } : {}) };
  });
  const errors = measured.filter((x) => x.name === 'meetfout');
  const done = rows.filter((x) => x.match !== null);
  const wrong = done.filter((x) => !x.match);
  const open = rows.filter((x) => x.match === null);
  out.mechanics = rows;
  out.steps.push({
    step: 'mechanics',
    passed: done.length > 0 && wrong.length === 0 && errors.length === 0,
    detail: done.length + ' van ' + rows.length + ' waarden uit mechanics.json gemeten in het spel; ' + (done.length - wrong.length) + ' kloppen'
      + (wrong.length ? '; anders: ' + wrong.map((x) => x.name + ' (blad ' + x.sheet + ', gemeten ' + x.observed + ')').join(', ') : '')
      + (open.length ? '; niet gemeten: ' + open.map((x) => x.name).join(', ') : '')
      + (errors.length ? '; meetfout: ' + errors.map((x) => x.observed).join('; ') : ''),
  });
}

app.on('window-all-closed', () => app.quit());
