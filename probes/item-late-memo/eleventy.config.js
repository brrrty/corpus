let memo;
module.exports = (c) => {
  c.addCollection("posts", (col) => { memo = col.getFilteredByGlob("src/p/*.md");  return memo; });
  c.addFilter("known", (p) => String(memo ? memo.indexOf(p) : "none") + (memo ? memo[0].data.count : ""));
  return { dir: { input: "src" } };
};
