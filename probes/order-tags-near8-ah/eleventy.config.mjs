import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const plans = ['', 'bdefahcg'];
if (!process.env.INNER) {
  const seen = {};
  for (const plan of plans) for (let i = 0; i < 8; i++) {
    fs.rmSync('_inner', { recursive: true, force: true });
    const r = spawnSync(process.execPath, [process.argv[1], '--output=_inner'], { env: { ...process.env, INNER: '1', PLAN: plan }, encoding: 'utf8' });
    const read = (p) => fs.existsSync(`_inner/${p}/index.html`) ? fs.readFileSync(`_inner/${p}/index.html`, 'utf8').trim() : 'NONE' + r.stderr.slice(0, 200);
    const key = 'plan=' + plan + ' SHOWN ' + ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((f) => f + read(f + '/1')).join(' ') + ' ORDER ' + read('all');
    seen[key] = (seen[key] ?? 0) + 1;
  }
  for (const [k, n] of Object.entries(seen)) console.log(n + 'x ' + k);
}
export default function (c) {
  c.addFilter('near', (list, url) => {
    const i = list.findIndex((p) => p.url === url);
    const series = list[i].data.series;
    return [list[i - 1], list[i + 1]].filter((p) => p && p.data.series === series).map((p) => p.url).join();
  });
  c.addCollection('listed', (api) => api.getAll().filter((p) => p.data.post));
  return { dir: { input: 'src' } };
}
