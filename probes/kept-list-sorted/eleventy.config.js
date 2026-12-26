module.exports = (c) => {
  let kept;
  c.addCollection("kept", (col) => (kept ??= col.getFilteredByGlob("src/p/*.md")));
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("flip", (l) => l.reverse());
  c.addFilter("peek", () => kept);
  return { dir: { input: "src" } };
};
