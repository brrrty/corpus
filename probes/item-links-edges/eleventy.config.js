module.exports = function (c) {
  c.addCollection("before", (col) => {
    const l = col.getFilteredByGlob("src/posts/*");
    return [{ name: "x", posts: l, first: l[0] }];
  });
  c.addCollection("posts", (col) => {
    const l = col.getFilteredByGlob("src/posts/*");
    l.forEach((p, i) => {
      p.data.prevPost = l[i - 1] ?? null;
      p.data.nextPost = l[i + 1];
      p.data.nav = { prev: l[i - 1], next: l[i + 1] };
      p.data.siblings = l;
      p.data.self = p;
    });
    return l;
  });
  c.addCollection("nexts", (col) => col.getFilteredByGlob("src/posts/*").map((p) => p.data.nextPost).filter(Boolean));
  c.addCollection("pairs", (col) => col.getFilteredByGlob("src/posts/*").map((p) => ({ p, next: p.data.nextPost })));
  c.addCollection("datas", (col) => col.getFilteredByGlob("src/posts/*").map((p) => p.data));
  c.addFilter("at", (list, item) => list.indexOf(item));
  c.addFilter("same", (a, b) => a === b);
  c.addFilter("uniq", (list) => new Set(list).size);
  c.addFilter("keys", (o) => Object.keys(o).filter((k) => /Post|nav|sib|self|title/.test(k)).join());
  c.addShortcode("nexttitle", function () { return this.ctx ? String(this.ctx.nextPost && this.ctx.nextPost.data.title) : "noctx"; });
  return { dir: { input: "src" } };
};
