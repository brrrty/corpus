module.exports = function (c) {
  c.addCollection("posts", (col) => {
    const l = col.getFilteredByGlob("src/p/*.md");
    l.forEach((p, i) => { p.data.nextPost = l[i + 1]; });
    return l;
  });
  c.addCollection("again", (col) => {
    const l = col.getFilteredByGlob("src/p/*.md");
    l.forEach((p, i) => { p.data.prevPost = l[i - 1]; });
    return l;
  });
  c.addFilter("at", (list, item) => list.indexOf(item));
  return { dir: { input: "src" } };
};
