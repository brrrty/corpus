
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  let n = 0; c.addShortcode("n", () => String(++n));
  return { dir: { input: "src" } };
};
