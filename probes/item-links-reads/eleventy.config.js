module.exports = function (c) {
  c.addCollection("posts", (col) => {
    const l = col.getFilteredByGlob("src/p/*.md");
    l.forEach((p, i) => { p.data.nextPost = l[(i + 1) % 3]; p.data.prevPost = l[(i + 2) % 3]; p.data.near = l.filter((q) => q !== p); p.data.w = i; });
    return l;
  });
  c.addFilter("title", (p) => (p ? p.data.title : "-"));
  return { dir: { input: "src" } };
};
