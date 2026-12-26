
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addPairedShortcode("wrap", (x, l) => x + l.map((p) => p.data.title).join()); c.addNunjucksGlobal("rank", (l) => { l.sort((a, b) => b.data.rank - a.data.rank); return ""; });
  return { dir: { input: "src" } };
};
