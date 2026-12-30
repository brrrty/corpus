const memo = {};
const until = async (there) => { for (let i = 0; i < 400 && !there(); i++) await new Promise((r) => setTimeout(r, 5)); };
module.exports = (c) => {
  c.addFilter('tagged', (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter('titles', (l) => { memo.shown = true; return l.map((p) => p.data.title).join(); });
  c.addFilter('later', async (x) => { await until(() => memo.shown); return x; });
  c.addShortcode('sortKept', async () => { await until(() => memo.x); memo.x.sort((a, b) => b.data.rank - a.data.rank); return 'sorted'; });
  return { dir: { input: 'src' }, markdownTemplateEngine: 'njk' };
};
