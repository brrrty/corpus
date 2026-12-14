module.exports = function (c) {
  let memo;
  c.addCollection("uniq", (col) => (memo ??= col.getFilteredByGlob("src/p/*.md")).filter(() => true));
  c.addFilter("by_date", (list) => list.sort((a, b) => b.data.rank - a.data.rank));
  return { dir: { input: "src" } };
};
