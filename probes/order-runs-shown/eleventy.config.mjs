import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const plans = [[0,0,0],[300,0,0],[0,300,0],[0,0,300],[300,600,0],[600,300,0],[0,300,600]];
if (!process.env.INNER) {
  const seen = {};
  for (const plan of plans) for (let i = 0; i < 5; i++) {
    const r = spawnSync(process.execPath, [process.argv[1], '--output=_inner'], { env: { ...process.env, INNER: '1', PLAN: plan.join() }, encoding: 'utf8' });
    const got = ['a/1','a/2','a/3','b/1','b/2','b/3','c/1','c/2','c/3','c/4'].map((p) => p + '=' + (fs.existsSync(`_inner/${p}/index.html`) ? fs.readFileSync(`_inner/${p}/index.html`, 'utf8').match(/\[(.*)\]/)[1] : 'NONE' + r.stderr.slice(0, 200)));
    const key = plan.join() + ' SHOWN ' + got.join(' ');
    seen[key] = (seen[key] ?? 0) + 1;
  }
  for (const [k, n] of Object.entries(seen)) console.log(n + 'x ' + k);
}
export default function (c) {
  c.addCollection('listed', (api) => api.getAll().filter((p) => p.data.post));
  c.addFilter('near', function (list) {
    const i = list.findIndex((p) => p.url === this.page.url);
    const series = list[i].data.series;
    return [list[i - 1], list[i + 1]].filter((p) => p && p.data.series === series).map((p) => p.url).join();
  });
  return { dir: { input: 'src' } };
}
