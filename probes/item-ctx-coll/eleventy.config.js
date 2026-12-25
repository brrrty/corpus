module.exports = function (c) {
  c.addCollection("posts", (col) => {
    const l = col.getFilteredByGlob("src/p/*.md");
    l.forEach((p, i) => { p.data.nextPost = l[i + 1]; });
    return l;
  });
  // No item is kept: both sides come from the page.
  c.addShortcode("ctx", function () { const { nextPost, collections } = this.ctx; return nextPost ? String(collections.posts.indexOf(nextPost)) : "none"; });
  return { markdownTemplateEngine: "njk", dir: { input: "src" } };
};
