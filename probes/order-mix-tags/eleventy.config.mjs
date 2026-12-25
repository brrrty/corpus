import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const plans = [0, 150, 300].flatMap((a) => [0, 150, 300].flatMap((b) => [0, 150, 300].map((c) => [a, b, c])));
if (!process.env.INNER) {
  const seen = {};
  for (const plan of plans) for (let i = 0; i < 2; i++) {
    const r = spawnSync(process.execPath, [process.argv[1], '--output=_inner'], { env: { ...process.env, INNER: '1', PLAN: plan.join() }, encoding: 'utf8' });
    const got = fs.existsSync('_inner/all/index.html') ? fs.readFileSync('_inner/all/index.html', 'utf8') : 'NONE' + r.stderr.slice(0, 200);
    const key = plan.join() + ' SHOWN ' + got;
    seen[key] = (seen[key] ?? 0) + 1;
  }
  for (const [k, n] of Object.entries(seen)) console.log(n + 'x ' + k);
}
export default function (c) {
  c.addCollection('listed', (api) => api.getAll());
  return { dir: { input: 'src' } };
}
