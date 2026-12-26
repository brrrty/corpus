
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("odd", (l) => l.sort((a, b) => (a.data.rank % 2) - (b.data.rank % 2)));
  return { dir: { input: "src" } };
};
