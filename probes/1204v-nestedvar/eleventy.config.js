module.exports = function (c) {
  const memo = {}; let saved;
  const by = (l) => l.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("tagged", (l, kind) => (memo[kind] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byTitle", (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)));
  c.addFilter("save", (l) => { saved = l; return "s"; });
  c.addFilter("saved", () => saved.map((p) => p.data.title).join());
  c.addFilter("groups", (l) => (memo.g ??= [{ k: "g", items: l.filter(() => true) }]));
  c.addFilter("inRank", (l) => { l.forEach((g) => by(g.items)); return l; });
  c.addFilter("inTitle", (l) => { l.forEach((g) => g.items.sort((a, b) => (a.data.title < b.data.title ? -1 : 1))); return l; });
  c.addFilter("show", (l) => l.map((g) => g.items.map((p) => p.data.title).join()).join(";"));

  return { dir: { input: "src" } };
};
