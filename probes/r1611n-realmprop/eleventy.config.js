const memo = {};
const wait = (n) => new Promise((r) => setTimeout(r, n || 5));
const keep = (l, k) => l.filter((p) => p.data.rank > 0);
const rank = (a, b) => b.data.rank - a.data.rank;
module.exports = (c) => {
  c.addFilter('sync', keep);
  c.addFilter('tagged', (l, k) => Object.assign(Promise.resolve(memo[k] ??= require('vm').runInNewContext('(l) => Array.from(l)')(keep(l, k))), { x: [] }));
  c.addFilter('slow', async (l, k) => { await wait(); return keep(l, k); });
  c.addFilter('nested', async (l, k) => { await 1; return wait().then(() => keep(l, k)); });
  c.addFilter('kept', (l, k) => (memo['p' + k] ??= Promise.resolve(keep(l, k))));
  c.addFilter('keptSlow', (l, k) => (memo['p' + k] ??= wait(20).then(() => keep(l, k))));
  c.addFilter('obj', async (l, k) => ({ list: keep(l, k) }));
  c.addFilter('sortKept', (k) => { if (memo[k]) memo[k].sort(rank); return ''; });
  c.addFilter('sortAsync', async (k) => { if (memo[k]) memo[k].sort(rank); return ''; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
