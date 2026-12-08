#!/usr/bin/env node
/**
 * check.js
 * CI check. Needs only Node, no install.
 *   1. src/engine.js and the page's inline script parse
 *   2. src/strata.json has 183 symbols, and every one builds with the
 *      engine at several angles and effects without throwing or coming out empty
 *   3. svg/ and sprite.svg hold exactly one file and one <symbol> per symbol
 *   4. The set counts in the README table match the data
 *
 * Usage: node scripts/check.js
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
let failed = 0;
const ok = (m) => console.log(`  ok    ${m}`);
const fail = (m) => { failed++; console.error(`  FAIL  ${m}`); };

console.log('Script syntax');
const parse = (label, file) => {
  try { execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); ok(label); }
  catch (e) { fail(`${label}\n${e.stderr}`); }
};
parse('src/engine.js', path.join(root, 'src/engine.js'));
parse('src/contact-sheet.js', path.join(root, 'src/contact-sheet.js'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
  const tmp = path.join(os.tmpdir(), `strata-inline-${i}.js`);
  fs.writeFileSync(tmp, m[1]);
  parse(`index.html <script> block ${i + 1}`, tmp);
});

console.log('Symbols build');
const S = require(path.join(root, 'src/engine.js'));
const D = require(path.join(root, 'src/strata.json'));
D.syms.length === 183 ? ok('183 symbols in src/strata.json') : fail(`expected 183 symbols, found ${D.syms.length}`);
const settings = [
  { n: 30, ratio: .56, angle: 0, cap: 'round', fx: 'lines', snap: true },
  { n: 64, ratio: .3, angle: 45, cap: 'square', fx: 'fade', snap: false },
  { n: 12, ratio: .8, angle: 90, cap: 'round', fx: 'dots', snap: true },
];
const broken = [];
D.syms.forEach(s => settings.forEach(o => {
  try { const { d } = S.build(S.tile(s, D.glyphs), o); if (!d || d.length < 20) broken.push(`${s.n} (${o.fx} ${o.angle}°)`); }
  catch (e) { broken.push(`${s.n} (${o.fx} ${o.angle}°): ${e.message}`); }
}));
broken.length ? fail(`${broken.length} build(s) failed: ${broken.slice(0, 5).join(', ')}`) : ok(`every symbol builds at ${settings.length} settings`);

console.log('Files');
const names = D.syms.map(s => s.n).sort();
const svgs = fs.readdirSync(path.join(root, 'svg')).filter(f => f.endsWith('.svg')).map(f => f.slice(0, -4)).sort();
const sprite = fs.readFileSync(path.join(root, 'sprite.svg'), 'utf8');
const ids = [...sprite.matchAll(/<symbol id="strata-([^"]+)"/g)].map(m => m[1]).sort();
const diff = (a, b) => a.filter(x => !b.includes(x));
const same = (label, list) => {
  const missing = diff(names, list), extra = diff(list, names);
  missing.length || extra.length
    ? fail(`${label}: missing ${missing.join(', ') || 'none'}; extra ${extra.join(', ') || 'none'}`)
    : ok(`${label} has all ${names.length}`);
};
same('svg/', svgs);
same('sprite.svg', ids);

console.log('README');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const counts = D.syms.reduce((m, s) => (m[s.c] = (m[s.c] || 0) + 1, m), {});
Object.entries(counts).forEach(([set, n]) => {
  const row = readme.match(new RegExp(`^\\| ${set} \\| (\\d+) \\|`, 'm'));
  !row ? fail(`README has no row for ${set}`) : +row[1] === n ? ok(`${set}: ${n}`) : fail(`${set}: README says ${row[1]}, data has ${n}`);
});

if (failed) { console.error(`\n${failed} check(s) failed`); process.exit(1); }
console.log('\nAll checks passed');
