module.exports = function (c) {
  c.addFilter("byRank", (list) => list.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  let kept, trail;
  c.addCollection("kept", (col) => (kept ??= col.getFilteredByGlob("src/p/*.md")));
  c.addFilter("trail", (l) => (trail ??= l.filter((p) => p.data.rank > 1)));
  c.addFilter("peek", () => kept);
  return { dir: { input: "src" } };
};
