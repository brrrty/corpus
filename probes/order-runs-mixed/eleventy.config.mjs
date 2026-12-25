import { spawnSync } from 'node:child_process';
// The outer build runs the same site many times, with the data files slow by turns.
const plans = [[0,0,0],[300,0,0],[0,300,0],[0,0,300],[300,300,0],[300,0,300],[0,300,300],[300,600,0],[600,300,0],[300,300,300]];
if (!process.env.INNER) {
  const seen = {};
  for (const plan of plans) for (let i = 0; i < 6; i++) {
    const r = spawnSync(process.execPath, [process.argv[1], '--output=_inner'], { env: { ...process.env, INNER: '1', PLAN: plan.join() }, encoding: 'utf8' });
    const line = (r.stdout + r.stderr).split('\n').find((l) => l.startsWith('ORDER')) ?? 'NONE ' + r.stderr.slice(0, 300);
    const key = plan.join() + ' ' + line;
    seen[key] = (seen[key] ?? 0) + 1;
  }
  for (const [k, n] of Object.entries(seen)) console.log(n + 'x ' + k);
}
export default function (c) {
  c.addCollection('posts', (api) => {
    const list = api.getAll().filter((p) => p.data.set);
    if (process.env.INNER) console.log('ORDER ' + list.map((p) => p.data.title).join(' '));
    return list;
  });
  return { dir: { input: 'src' } };
}
