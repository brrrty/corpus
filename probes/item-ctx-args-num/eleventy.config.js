module.exports = function (c) {
  let kept;
  c.addCollection("posts", (col) => {
    kept = col.getFilteredByGlob("src/p/*.md");
    kept.forEach((p, i) => { p.data.n = i; });
    return kept;
  });
  c.addShortcode("ctx", function (n, posts) {
    const x = this.ctx;
    return [n === x.collections.posts[0], posts === x.collections.posts, posts.indexOf(x.collections.posts[0]), x.collections.posts.indexOf(n), kept.indexOf(n), kept.indexOf(x.collections.posts[0]), kept.indexOf(x.collections.posts[1]), x.collections.posts[0].data === n.data].join();
  });
  return { markdownTemplateEngine: "njk", dir: { input: "src" } };
};
