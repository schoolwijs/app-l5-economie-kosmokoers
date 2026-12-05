// Controleert index.html: het script moet geldig JavaScript zijn en er mogen geen externe bestanden in staan (regel van Schoolwijs).
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)];
let ok = true;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kosmokoers-'));
scripts.forEach((m, i) => {
  const file = path.join(dir, 'script' + i + (/type=["']module/.test(m[1]) ? '.mjs' : '.js'));
  fs.writeFileSync(file, m[2]);
  const r = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (r.status !== 0) { ok = false; console.error('Fout in script ' + i + ':\n' + r.stderr); }
});
fs.rmSync(dir, { recursive: true, force: true });
const external = html.match(/\b(?:src|href)=["']https?:\/\//g);
if (external) { ok = false; console.error('Externe bestanden gevonden: ' + external.length); }
for (const f of ['schoolwijs.json', 'cover.svg']) {
  if (!fs.existsSync(path.join(root, f))) { ok = false; console.error('Bestand ontbreekt: ' + f); }
}
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'schoolwijs.json'), 'utf8'));
// Schoolwijs weigert een samenvatting van meer dan 160 tekens.
if (!manifest.summary || manifest.summary.length > 160) { ok = false; console.error('summary in schoolwijs.json heeft ' + (manifest.summary || '').length + ' tekens (max 160).'); }
console.log(ok ? 'index.html is in orde (' + scripts.length + ' script).' : 'index.html heeft fouten.');
process.exit(ok ? 0 : 1);
