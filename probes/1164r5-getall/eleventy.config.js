
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addCollection("every", (api) => api.getAll()); c.addCollection("every2", (api) => api.getAll()); c.addCollection("sorted", (api) => api.getAllSorted()); c.addCollection("g1", (api) => api.getFilteredByGlob("src/p/*.md")); c.addCollection("g2", (api) => api.getFilteredByGlob("src/p/*.md")); c.addFilter("t", (l) => l.filter((p) => p.data.title).map((p) => p.data.title).join()); c.addFilter("rk", (l) => l.sort((a, b) => (b.data.rank || 0) - (a.data.rank || 0)));
  return { dir: { input: "src" } };
};
