
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const all = []; c.addFilter("save", all.push.bind(all)); c.addFilter("saved", () => all[0].map((p) => p.data.title).join());
  return { dir: { input: "src" } };
};
