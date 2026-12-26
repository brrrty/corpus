module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.setConcurrency(10); c.addAsyncShortcode("wait", async () => { await new Promise((r) => setTimeout(r, 200)); return "w"; });
  return { dir: { input: "src" } };
};
