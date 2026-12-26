
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("viaitem", (p) => p.data.nums.list.join()); c.addFilter("up", (l) => l.sort().join()); c.addShortcode("lst", (p) => p.data.nums.list.join());
  return { dir: { input: "src" } };
};
