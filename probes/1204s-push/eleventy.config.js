module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const memo = {}; let saved;
  c.addFilter("tagged", (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byTitle", (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)));
  c.addFilter("id", (l) => l);
  c.addShortcode("sortit", (how) => { if (how === "rank") by(memo.x); else memo.x.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)); return ""; });
c.addFilter("add", (l) => { l.push(l[0]); return l; });
  return { dir: { input: "src" } };
};
