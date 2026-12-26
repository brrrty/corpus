module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("first", (l) => { const { nums } = l[0].data; return nums.list.join(); });
  return { dir: { input: "src" } };
};
