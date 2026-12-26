
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("byTitle", (l) => l.sort((a, b) => a.data.title < b.data.title ? -1 : 1)); c.addFilter("top", (l) => l.reverse().slice(0, 2));
  return { dir: { input: "src" } };
};
