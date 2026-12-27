module.exports = function (c) {
  const memo = {}; let saved;
  const by = (l) => l.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("tagged", (l, kind) => (memo[kind] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byTitle", (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)));
  c.addFilter("save", (l) => { saved = l; return "s"; });
  c.addFilter("saved", () => saved.map((p) => p.data.title).join());
  c.addFilter("objs", (l) => (memo.o ??= l.map((p) => ({ t: p.data.title, n: 0 }))));
  c.addFilter("bump", (l, by) => { l.forEach((o) => { o.n = by; }); return l; });
  c.addFilter("ns", (l) => l.map((o) => o.t + o.n).join());

  return { dir: { input: "src" } };
};
