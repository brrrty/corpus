module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const m = {};
  c.addFilter("cards", (l, k) => (m[k] ??= l.map((p) => ({ t: p.data.title, r: p.data.rank, n: 0, k: [1, 2] }))));
  c.addFilter("bump", (l) => { l.forEach((x) => { x.n++; }); return l; });
  c.addFilter("mark", (l, s) => { l.forEach((x) => { x.s = s; }); return l; });
  c.addFilter("cr", (l) => l.sort((a, b) => b.r - a.r));
  c.addFilter("ct", (l) => l.sort((a, b) => (a.t < b.t ? -1 : 1)));
  c.addFilter("showc", (l) => l.map((x) => x.t + x.n + (x.s ?? "")).join());
  c.addShortcode("markall", (s) => { m.x.forEach((x) => { x.s = s; }); return ""; });
  c.addFilter("showt", (l) => l.map((x) => x.t).join());
  c.addShortcode("nestrev", () => { m.x.forEach((x) => x.k.reverse()); return ""; });
  c.addFilter("showk", (l) => l.map((x) => x.t + x.k.join("")).join());

  return { dir: { input: "src" } };
};
