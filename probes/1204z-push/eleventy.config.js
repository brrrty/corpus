const memo = {}; const sleep = (n) => new Promise((r) => setTimeout(r, n));
module.exports = function (c) {
  const by = (l) => l.sort((a, b) => b.data.rank - a.data.rank);
  const byT = (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1));
  c.addFilter("byRank", by);
  c.addFilter("byTitle", byT);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("tagged", (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("withText", (l, s) => l.map((p) => p.data.title).join() + "/" + s);
  c.addFilter("sortMemo", (s, how) => { if (how === "rank") by(memo.x); else byT(memo.x); return how; });
  c.addFilter('drop', (s) => { memo.x.pop(); return 'd'; }); c.addFilter('add', (s, p) => { memo.x.push(memo.x[0]); return 'a'; });
  return { dir: { input: "src" } };
};
