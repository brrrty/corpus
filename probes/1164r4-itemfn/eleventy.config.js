const seen = {};
module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("show", (l) => l.join());
  c.addGlobalData("eleventyComputed", { same: (d) => d.collections.post });
  c.addFilter("viaItem", (l) => l[0].data.same.map((p) => p.data.title).join());
  return { dir: { input: "src" } };
};
