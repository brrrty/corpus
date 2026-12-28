module.exports = function (c) {
  const tags = {}, trails = {};
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("tagged", (l, t) => (tags[t] ??= l.filter((p) => p.data.title.includes(t))));
  c.addFilter("trail", (l, t) => (trails[t] ??= l.filter((p) => p.data.rank > 1)));
  c.addFilter("first", (l) => l.slice(0, 1));
  return { dir: { input: "src" } };
};
