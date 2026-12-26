
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addNunjucksFilter("vars", function () { return this.getVariables().collections.post.map((p) => p.data.title).join(); }); c.addNunjucksFilter("look", function () { return this.lookup("collections").post.map((p) => p.data.title).join(); });
  return { dir: { input: "src" } };
};
