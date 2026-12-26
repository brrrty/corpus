
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addCollection("cfg", (api) => api.getFilteredByTag("post"));
  return { dir: { input: "src" } };
};
