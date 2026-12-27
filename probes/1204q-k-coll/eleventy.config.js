const memo = {}; let last = "none"; let n = 0; let first; const seen = [];
module.exports = function (c) {
  const by = (l) => l.sort((a, b) => b.data.rank - a.data.rank);
  const byT = (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1));
  c.addFilter("byRank", by);
  c.addFilter("byTitle", byT);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("tagged", (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("withText", (l, s) => l.map((p) => p.data.title).join() + "/" + s);
  c.addFilter("sortMemo", (s, how) => { if (how === "rank") by(memo.x); else byT(memo.x); return how; });
  c.addFilter("idle", (s) => s);
  c.addFilter("remember", (s) => { const was = last; last = s; return was; });
  c.addFilter("first", (s) => (first ??= s));
  c.addFilter("count", (s) => s + ++n);
  c.addFilter("note", (s) => { seen.push(s); return ""; });
  c.addFilter("seen", () => seen.join());
  c.addFilter("wrap", (l) => ({ l }));
  c.addFilter("unwrap", (o) => o.l);
  c.addShortcode("sortit", (how) => { if (how === "rank") by(memo.x); else byT(memo.x); return ""; });
  c.addShortcode("show", (l) => l.map((p) => p.data.title).join());
  c.addCollection("kept", (api) => (memo.x ??= api.getFilteredByTag("post").filter((p) => p.data.rank > 0)));
  
  return { dir: { input: "src" } };
};
