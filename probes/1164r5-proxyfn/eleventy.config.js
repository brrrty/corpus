
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  let kept; c.addFilter("saved", () => kept.map((p) => p.data.title).join()); c.addFilter("save", new Proxy((l) => { kept = l; return "s"; }, {}));
  return { dir: { input: "src" } };
};
