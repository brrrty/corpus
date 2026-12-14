module.exports = function (c) {
  c.addCollection("ranked", (col) => col.getFilteredByGlob("src/p/*.md"));
  c.addFilter("by_rank", (list) => list.sort((a, b) => b.data.rank - a.data.rank));
  return { dir: { input: "src" } };
};
