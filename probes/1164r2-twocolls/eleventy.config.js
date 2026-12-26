const seen = {};
module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("show", (l) => l.join());
  c.addCollection("x", (api) => api.getFilteredByTag("post")); c.addCollection("y", (api) => api.getAllSorted()); c.addCollection("z", (api) => api.getFilteredByGlob("src/p/*.md"));
  return { dir: { input: "src" } };
};
