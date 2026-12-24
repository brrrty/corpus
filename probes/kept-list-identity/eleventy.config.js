let memo, own;
module.exports = (c) => {
  c.addCollection("posts", (col) => { memo = col.getFilteredByGlob("src/p/*.md"); return memo; });
  c.addCollection("groups", (col) => (own = { list: [1, 2] }, [own]));
  c.addFilter("isMemo", (l) => String(l === memo));
  c.addFilter("isOwn", (o) => String(o === own));
  return { dir: { input: "src" } };
};
