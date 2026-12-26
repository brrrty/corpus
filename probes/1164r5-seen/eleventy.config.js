
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const seen = new Set(); c.addFilter("once", (l) => { const r = l.filter((p) => !seen.has(p.url)); if (r[0]) seen.add(r[0].url); return r.map((p) => p.data.title).join(); });
  return { dir: { input: "src" } };
};
