// Meet hoe winbaar het spel is: speelt index.html?bench in Chrome zonder venster (zie bench() in index.html).
// Voorbeeld: npm run bench -- --weeks 30 --level normaal --bot slim,invest --games 20 --at 10,20 --detail --json uit.json
// Opties: --weeks, --level (makkelijk/normaal/moeilijk), --mode (kapitein/kadet), --bot (simpel,gemiddeld,slim,invest,belegger),
// --games, --seed, --at (tussenstand na die weken), --detail (geld per week per soort), --json (bewaar de uitkomst),
// --race 200 (vrij spel vanaf week 1 zoals in het origineel: wie haalt als eerste het doel, binnen hoogstens 200 weken?).
// Chrome: zet CHROME=/pad/naar/chrome als het niet op de gewone plaats staat.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const { spawnSync } = require('child_process');

const opts = {};
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  const m = args[i].match(/^--(\w+)$/);
  if (!m) continue;
  if (args[i + 1] === undefined || args[i + 1].startsWith('--')) opts[m[1]] = true;
  else opts[m[1]] = args[++i];
}

const query = new URLSearchParams({ bench: '' });
for (const k of ['weeks', 'level', 'mode', 'games', 'seed', 'bot', 'at', 'race']) if (typeof opts[k] === 'string') query.set(k, opts[k]);
if (opts.detail) query.set('detail', '');

const chrome = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((c) => c && fs.existsSync(c));
if (!chrome) {
  console.error('Chrome niet gevonden. Geef het pad mee: CHROME=/pad/naar/chrome npm run bench');
  process.exit(1);
}

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'kosmokoers-bench-'));
const url = pathToFileURL(path.join(__dirname, '..', 'index.html')).href + '?' + query;
const run = spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--user-data-dir=' + profile, '--virtual-time-budget=900000', '--dump-dom', url],
{ encoding: 'utf8', maxBuffer: 64 << 20, timeout: 20 * 60 * 1000 });
fs.rmSync(profile, { recursive: true, force: true });

const found = (run.stdout || '').match(/<pre id="bench">([\s\S]*?)<\/pre>/);
if (!found) {
  console.error('Geen uitkomst van de testspelers.\n' + (run.stderr || '').slice(-2000));
  process.exit(1);
}
const unescape = (t) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const out = JSON.parse(unescape(found[1]));
if (typeof opts.json === 'string') fs.writeFileSync(path.resolve(opts.json), JSON.stringify(out, null, 1));

const eur = (v) => (v === null || v === undefined ? '–' : '€ ' + Math.round(v).toLocaleString('nl-BE'));
const cols = (cells, widths) => cells.map((c, i) => String(c).padEnd(widths[i])).join('  ');
const st = out.settings;
console.log(`${st.race ? 'vrij spel tot het doel, hoogstens ' + st.race : st.weeks} weken · ${st.level} · ${st.mode} · ${st.games} spellen per testspeler (seed ${st.seed + 1} tot ${st.seed + st.games})\n`);
const widths = [10, 9, 7, 13, 13, 13, 11, 5, 9, 6, 13, 7];
const head = ['speler', 'gewonnen', 'plaats', 'nettowaarde', 'gem. conc.', 'beste conc.', 'schuldvrij', 'vast', 'failliet', 'schip', 'aandelen', 'invest.'];
console.log(cols(head, widths));
for (const [bot, b] of Object.entries(out.bots)) {
  const free = b.debtFreeWeek === null ? 'nooit' : 'week ' + b.debtFreeWeek + (b.neverDebtFree ? ' (' + b.neverDebtFree + '×nooit)' : '');
  console.log(cols([bot, b.wins + '/' + b.games, b.rank, eur(b.nw), eur(b.aiAvg), eur(b.aiBest), free, b.stuck, b.bankrupt, b.ship, eur(b.stocks), b.facs], widths));
  for (const [w, a] of Object.entries(b.at || {})) {
    console.log(cols(['  na ' + w, a.wins + '/' + b.games, a.rank, eur(a.nw), eur(a.aiAvg), eur(a.aiBest)], widths));
  }
  if (b.race) {
    const r = b.race;
    console.log(`  race tot het doel: jij eerst ${r.me}/${b.games}${r.meWeek ? ' (week ' + r.meWeek + ')' : ''}, een concurrent eerst ${r.ai}/${b.games}, niemand binnen ${st.race} weken ${r.none}/${b.games}`
      + (r.week ? ', mediaan week ' + r.week : ''));
  }
  if (b.errors.length) console.log('  fouten: ' + b.errors.join(' | '));
}
for (const [bot, b] of Object.entries(out.bots)) {
  if (!b.flows) continue;
  console.log(`\nGeld per week (${bot})`);
  console.log('  jij:        ' + Object.entries(b.flows.me).map(([k, v]) => k + ' ' + eur(v)).join(', '));
  console.log('  concurrent: ' + Object.entries(b.flows.ai).map(([k, v]) => k + ' ' + eur(v)).join(', '));
}
