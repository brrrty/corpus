const seen = {};
module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("show", (l) => l.join());
  c.addFilter("saved", () => seen.l.join()); c.addGlobalData("eleventyComputed", { k: (d) => { if (d.nums) seen.l = d.nums.list; return "k"; } });
  return { dir: { input: "src" } };
};
