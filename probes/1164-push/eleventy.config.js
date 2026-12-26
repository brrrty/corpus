module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  const seen = []; c.addFilter("log", (l) => { seen.push(l[0].data.title); return seen.join(); });
  return { dir: { input: "src" } };
};
