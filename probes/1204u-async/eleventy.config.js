const memo = {};
const wait = () => new Promise((r) => setTimeout(r, 5));
module.exports = (c) => {
  c.addFilter("tagged", (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("slowRank", async (l) => { l.sort((a, b) => b.data.rank - a.data.rank); await wait(); return l; });
  c.addFilter("slowTitle", async (l) => { l.sort((a, b) => (a.data.title < b.data.title ? -1 : 1)); await wait(); return l; });
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
