module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const g = {};
  c.addFilter("groups", (l, k) => (g[k] ??= ["A", "B"].map((n) => ({ n, items: l.filter((p) => p.data.rank > 0) }))));
  c.addFilter("inRank", (l) => { l.forEach((x) => by(x.items)); return l; });
  c.addFilter("inTitle", (l) => { l.forEach((x) => x.items.sort((a, b) => (a.data.title < b.data.title ? -1 : 1))); return l; });
  c.addFilter("showg", (l) => l.map((x) => x.n + ":" + x.items.map((p) => p.data.title).join()).join(";"));
  c.addShortcode("ingroups", () => { g.x.forEach((x) => x.items.sort((a, b) => (a.data.title < b.data.title ? -1 : 1))); return ""; });

  return { dir: { input: "src" } };
};
