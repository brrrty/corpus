module.exports = function (c) {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const memo = {}; let saved;
  c.addFilter("tagged", (l, kind) => (memo[kind] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byTitle", (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)));
  c.addFilter("flip", (l) => l.reverse());
  c.addFilter("save", (l) => { saved = l; return "s"; });
  c.addFilter("saveIn", (o) => { saved = o.l; return "s"; });
  c.addFilter("saved", () => saved.map((p) => p.data.title).join());
  return { dir: { input: "src" } };
};
