// Random splices of the highlight cases' code, and what Prism gives for each.
'use strict';
const fs = require('fs');
const path = require('path');
const { FENCES, load } = require('./pins.cjs');

const env = load(require('path').resolve('node_modules'));
for (const f of FENCES) env.PrismLoader(f);
let s = 1;
const rand = (n) => {
  s = (s * 1103515245 + 12345) % 2147483648;
  return Math.floor((s / 2147483648) * n);
};
const out = [];
const dir = '_site/prism/highlight';
for (const file of fs.readdirSync(dir).sort()) {
  const { language, cases } = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const lines = cases.flatMap((c) => c.code.split('\n'));
  for (let i = 0; i < 600; i++) {
    let code = Array.from({ length: 1 + rand(5) }, () => lines[rand(lines.length)]).join('\n');
    if (rand(2)) code = code.slice(rand(8), code.length - rand(8));
    let r;
    try {
      r = { html: env.Prism.highlight(code, env.Prism.languages[language], language) };
    } catch (e) {
      r = { error: String(e.message) };
    }
    out.push(JSON.stringify({ language, grammar: env.normalize(language), code, ...r }));
  }
}
fs.writeFileSync(process.argv[2], out.join('\n') + '\n');
