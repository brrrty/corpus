import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const plans = [[0, 0], [300, 0], [0, 300], [300, 300], [300, 600]];
if (!process.env.INNER) {
  const seen = {};
  for (const plan of process.env.ONCE ? [] : plans) for (let i = 0; i < 6; i++) {
    const r = spawnSync(process.execPath, [process.argv[1], '--output=_inner'], { env: { ...process.env, INNER: '1', PLAN: plan.join() }, encoding: 'utf8' });
    const got = ['only-b'].map((p) => p + '=' + (fs.existsSync(`_inner/${p}/index.html`) ? fs.readFileSync(`_inner/${p}/index.html`, 'utf8') : 'NONE' + r.stderr.slice(0, 200)));
    const key = plan.join() + ' SHOWN ' + got.join(' ');
    seen[key] = (seen[key] ?? 0) + 1;
  }
  for (const [k, n] of Object.entries(seen)) console.log(n + 'x ' + k);
}
export default function (c) {
  c.addCollection('listed', (api) => api.getAll().filter((p) => p.data.from === 'b'));
  return { dir: { input: 'src' } };
}
