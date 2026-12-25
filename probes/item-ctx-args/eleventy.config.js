module.exports = function (c) {
  let kept;
  c.addCollection("posts", (col) => {
    kept = col.getFilteredByGlob("src/p/*.md");
    kept.forEach((p, i) => { p.data.nextPost = kept[(i + 1) % 2]; });
    return kept;
  });
  c.addShortcode("ctx", function (n, posts) {
    const x = this.ctx;
    return [n === x.nextPost, posts === x.collections.posts, posts.indexOf(x.nextPost), x.collections.posts.indexOf(n), kept.indexOf(n), kept.indexOf(x.nextPost), kept.indexOf(x.collections.posts[1]), x.nextPost.data === n.data].join();
  });
  return { markdownTemplateEngine: "njk", dir: { input: "src" } };
};
