
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  let kept; c.addFilter("saved", () => kept.map((p) => p.data.title).join()); function save(l) { kept = l; return "s"; } c.addFilter("save", save.bind(null));
  return { dir: { input: "src" } };
};
