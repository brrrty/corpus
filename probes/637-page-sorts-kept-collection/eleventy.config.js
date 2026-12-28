module.exports = function (c) {
  let kept;
  const get = (api) => (kept ??= api.getFilteredByGlob("src/p/*.md"));
  c.addCollection("kept", get);
  c.addCollection("best", (api) => get(api).filter((p) => p.data.rank > 1));
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  return { dir: { input: "src" } };
};
