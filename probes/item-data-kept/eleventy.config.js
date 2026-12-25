module.exports = function (c) {
  let keptData;
  c.addCollection("posts", (col) => {
    const l = col.getFilteredByGlob("src/p/*.md");
    keptData = l.map((p) => p.data);
    l.forEach((p, i) => { p.data.nextPost = l[i + 1]; });
    return l;
  });
  c.addFilter("dpos", (d) => keptData.indexOf(d));
  return { dir: { input: "src" } };
};
