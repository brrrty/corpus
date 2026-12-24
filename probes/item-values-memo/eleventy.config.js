let memo;
module.exports = (c) => {
  c.addCollection("posts", (col) => { memo = col.getFilteredByGlob("src/p/*.md"); memo.forEach((p, i) => { p.data.n = i; }); return memo; });
  c.addFilter("known", (p) => String(memo ? memo.indexOf(p) : "none"));
  return { dir: { input: "src" } };
};
