// Stamps the shared guide kit (tools/guide-kit.html) into every game that has the GUIDE-KIT markers,
// so each game stays one self-contained HTML file but they all carry the same kit.
// Run: node tools/apply-guide-kit.js          (updates every game that already has the block)
//      node tools/apply-guide-kit.js --check  (exit 1 if any game's block is out of date)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const kit = fs.readFileSync(path.join(__dirname, 'guide-kit.html'), 'utf8').trim();
const RE = /<!-- GUIDE-KIT:START[\s\S]*?<!-- GUIDE-KIT:END -->/;
const check = process.argv.includes('--check');
let stale = 0;
for (const dir of fs.readdirSync(path.join(root, 'games'))) {
  const file = path.join(root, 'games', dir, dir + '.html');
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  if (!RE.test(html)) { console.log(`- ${dir}: no guide kit block`); continue; }
  const out = html.replace(RE, () => kit);
  if (out === html) { console.log(`= ${dir}: up to date`); continue; }
  stale++;
  if (check) console.log(`! ${dir}: out of date`); else { fs.writeFileSync(file, out); console.log(`* ${dir}: updated`); }
}
process.exit(check && stale ? 1 : 0);
