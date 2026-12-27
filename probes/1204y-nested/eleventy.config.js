module.exports = function (c) {
  const memo = {}; let saved;
  const by = (l) => l.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("tagged", (l, kind) => (memo[kind] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byTitle", (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)));
  c.addFilter("save", (l) => { saved = l; return "s"; });
  c.addFilter("saved", () => saved.map((p) => p.data.title).join());
  c.addFilter("withText", (l, s) => l.map((p) => p.data.title).join() + "/" + s); c.addFilter("sortMemo", (s, how) => { if (how === "rank") by(memo.x); else memo.x.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)); return how; });
  c.addFilter("dropMemo", () => { memo.x.pop(); return "d"; });
  c.addFilter("sortLater", async () => { await 1; by(memo.x); return "l"; });
  c.addFilter("byText", (l, s) => l.reverse());
  return { dir: { input: "src" } };
};
