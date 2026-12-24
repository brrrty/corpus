let memo;
module.exports = (c) => {
  c.addCollection("posts", (col) => { memo = col.getFilteredByGlob("src/p/*.md"); memo.forEach((p, i) => { p.data.nextPost = memo[i + 1]; }); return memo; });
  c.addFilter("known", (p) => String(memo ? memo.indexOf(p) : "none"));
  return { dir: { input: "src" } };
};
