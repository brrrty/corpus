import fs from 'node:fs';
import { createRequire } from 'node:module';
const { transform } = createRequire(process.cwd() + '/x.js')('lightningcss');
const load = (p) => fs.existsSync(p) ? fs.readFileSync(p, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : [];
const key = (r) => `${r.url} ${r.type} ${r.bucket}`;
const a = load('/tmp/11ty.jsonl'), b = load('/tmp/brrrty.jsonl');
console.log('records', a.length, b.length);
const ref = new Map(a.filter((r) => r.type === 'css').map((r) => [key(r), r.content]));
let shown = 0;
for (const r of b.filter((r) => r.type === 'css')) {
  let err = '';
  try { transform({ code: Buffer.from(r.content), drafts: { nesting: true }, filename: 'x.css' }); } catch (e) { err = `${e.message} ${JSON.stringify(e.loc)}`; }
  const want = ref.get(key(r));
  console.log(key(r), 'len', r.content.length, 'want', want?.length, want === r.content ? 'SAME' : 'DIFF', err);
  if (want !== r.content && err && shown++ < 2) {
    console.log('----- BRRRTY'); console.log(JSON.stringify(r.content));
    console.log('----- 11TY'); console.log(JSON.stringify(want));
  }
}
console.log('=== 11ty records with content');
for (const r of a.filter((r) => r.content.length)) console.log('11TY', key(r), r.content.length, JSON.stringify(r.content.slice(0, 80)));
console.log('11ty total', a.length, 'css', a.filter((r) => r.type === 'css').length, 'brrrty total', b.length);
const h = fs.readFileSync('_site/disclaimer/index.html', 'utf8');
for (const m of h.matchAll(/<(style)[^>]*>([\s\S]*?)<\/style>/g)) console.log('11TY-HTML style', m[2].length, JSON.stringify(m[2].slice(0, 600)));
const br = b.find((r) => r.url === '/disclaimer/' && r.content.length);
console.log('BRRRTY-disclaimer', JSON.stringify(br?.content));
for (const p of ['@11ty/eleventy-plugin-webc', '@11ty/eleventy-plugin-bundle', '@11ty/eleventy-plugin-webc/node_modules/@11ty/eleventy-plugin-bundle']) {
  try { console.log(p, JSON.parse(fs.readFileSync(`node_modules/${p}/package.json`)).version); } catch { console.log(p, 'absent'); }
}
