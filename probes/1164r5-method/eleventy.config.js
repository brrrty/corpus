
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  let kept; c.addFilter("saved", () => kept.map((p) => p.data.title).join()); const o = { save(l) { kept = l; return "s"; } }; c.addFilter("save", o.save);
  return { dir: { input: "src" } };
};
