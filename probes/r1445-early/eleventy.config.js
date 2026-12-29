const memo = {};
const rank = (a, b) => b.data.rank - a.data.rank;
const wait = () => new Promise((r) => setTimeout(r, 5));
const early = [{ t: "a" }, { t: "b" }, { t: "c" }];
module.exports = (c) => {
  c.addFilter("tagged", (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("fresh", (l) => l.filter((p) => p.data.rank > 0));
  c.addFilter("byRank", (l) => l.sort(rank));
  c.addFilter("early", () => early);
  c.addAsyncFilter("slowTagged", async (l, k) => { await wait(); return (memo[k] ??= l.filter((p) => p.data.rank > 0)); });
  c.addShortcode("sortKept", () => { if (memo.x) memo.x.sort(rank); return "sorted"; });
  c.addShortcode("popKept", () => { if (memo.x) memo.x.pop(); return "popped"; });
  c.addShortcode("flip", () => { early.reverse(); return "flipped"; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
