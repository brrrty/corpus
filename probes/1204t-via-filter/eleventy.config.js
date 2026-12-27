module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const memo = {}; let saved;
  c.addFilter("tagged", (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byTitle", (l) => l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)));
  c.addFilter("id", (l) => l);
  c.addShortcode("sortit", (how) => { if (how === "rank") by(memo.x); else memo.x.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)); return ""; });

  const tools = { s: (h) => { if (h === "rank") by(memo.x); else memo.x.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)); return ""; }, get g() { return tools.s("title"); } };
  const helper = tools.s;
  c.addShortcode("viaHelper", (h) => helper(h));
  c.addShortcode("viaMethod", (h) => tools.s(h));
  c.addShortcode("viaGetter", () => tools.g);
  c.addShortcode("viaTemplate", () => `${{ toString: () => tools.s("title") }}`);
  c.addShortcode("viaFilter", (h) => c.getShortcode("sortit")(h));
  c.addPairedShortcode("pair", (b, h) => { tools.s(h); return b; });
  c.addNunjucksGlobal("globalSort", (h) => tools.s(h));
  c.addGlobalData("datas", () => ({ sort: (h) => tools.s(h) }));
  c.addFilter("maker", (h) => () => tools.s(h));
  c.addNunjucksAsyncFilter("later", (h, cb) => setTimeout(() => cb(null, tools.s(h)), 1));

  return { dir: { input: "src" } };
};
