module.exports = function (c) {
  let kept;
  c.addCollection("posts", (col) => {
    kept = col.getFilteredByGlob("src/p/*.md");
    kept.forEach((p, i) => { p.data.nextPost = kept[i + 1]; });
    return kept;
  });
  c.addShortcode("ctx", function () { const n = this.ctx && this.ctx.nextPost; return n ? kept.indexOf(n) + "," + (n === kept[kept.findIndex((p) => p.url === this.page.url) + 1]) : "none"; });
  return { markdownTemplateEngine: "njk", dir: { input: "src" } };
};
