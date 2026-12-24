module.exports = function (c) {
  c.addCollection("posts", (col) => {
    const l = col.getFilteredByGlob("src/p/*.md");
    l.forEach((p) => { p.data.related = l.filter((q) => q !== p); });
    return l;
  });
  c.addFilter("rest", (posts, related) => posts.filter((p) => !related.includes(p)));
  return { dir: { input: "src" } };
};
