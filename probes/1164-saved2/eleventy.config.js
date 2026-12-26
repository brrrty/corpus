module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  let kept; c.addFilter("save", (l) => { kept = l; return "s"; }); c.addFilter("saved", () => kept.map((p) => p.data.title).join());
  return { dir: { input: "src" } };
};
