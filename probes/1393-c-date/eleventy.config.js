module.exports = function (c) {
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("sortPosts", (l) => { l.sort((a, b) => (a.data.title < b.data.title ? 1 : -1)); return ""; });
  c.addFilter("objSort", (o) => o.list.sort().join());
  c.addFilter("two", (l, posts) => l.sort().join() + posts.length);
  c.addFilter("mixed", (l, p) => { l.push(9); return p.length; });
  c.addFilter("upx", (l) => { l.push(7); return 1; });
  c.addFilter("own", (l) => l.join());
  c.addFilter("ctxWithOwn", function (l) { this.ctx.collections.post.reverse(); return ""; });
  c.addFilter("ctxNumsWithObj", function (o) { this.ctx.nums.list.sort(); return ""; });
  c.addFilter("mk", () => [3, 1, 2]);
  return { dir: { input: "src" } };
};
