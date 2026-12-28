const memo = {};
const rank=(a,b)=>b.data.rank-a.data.rank;
module.exports = (c) => {
  c.addFilter("tagged", (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byRank", (l) => l.sort(rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addShortcode("sortKept", () => { if (memo.x) memo.x.sort(rank); return "sorted"; });
  c.addTransform("t", function (s) { return s + "<!--t-->"; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
