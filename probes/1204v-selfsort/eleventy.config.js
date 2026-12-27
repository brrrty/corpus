module.exports = function (c) {
  const memo = {}; let saved;
  const by = (l) => l.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("tagged", (l, kind) => (memo[kind] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byTitle", (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)));
  c.addFilter("save", (l) => { saved = l; return "s"; });
  c.addFilter("saved", () => saved.map((p) => p.data.title).join());
  c.addFilter("ks", (l, how) => { const m = (memo.x ??= l.filter(() => true)); return how === "rank" ? by(m) : m.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)); });
  return { dir: { input: "src" } };
};
