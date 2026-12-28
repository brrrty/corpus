const memo = {};
const rank=(a,b)=>b.data.rank-a.data.rank, title=(a,b)=>(a.data.title<b.data.title?-1:1);
const names=(l)=>l.map((p)=>p.data.title).join();
module.exports = (c) => {
  c.addFilter("tagged", (l, k) => (memo[k] ??= l.filter((p) => p.data.rank > 0)));
  c.addFilter("byRank", (l) => l.sort(rank));
  c.addFilter("byTitle", (l) => l.sort(title));
  c.addFilter("titles", (l) => names(l));
  c.addShortcode("plain", (s) => "[" + s + "]");
  c.addTransform("t", async function (s) { await new Promise((r) => setTimeout(r, 2)); if (memo.x) memo.x.sort(title); return s + "<!--t-->"; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
