const memo = {};
const wait = () => new Promise((r) => setTimeout(r, 5));
const rank = (a, b) => b.data.rank - a.data.rank;
let one;
module.exports = (c) => {
  c.addFilter('tagged', (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter('fresh', (l) => l.filter((p) => p.data.rank > 0));
  c.addFilter('byRank', (l) => l.sort(rank));
  c.addFilter('withTag', (l) => Object.assign(Promise.resolve(l.length), { tag: 'T' }));
  c.addFilter('cached', (l) => (one ??= Promise.resolve(l.length)));
  c.addFilter('later', async (l) => l.length);
  c.addJavaScriptFunction('jsTagged', (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addShortcode('sortKept', () => { if (memo.x) memo.x.sort(rank); return 'sorted'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
