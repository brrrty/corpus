
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("via", (l) => l[0].data.collections.post.map((p) => p.data.title).join());
  return { dir: { input: "src" } };
};
