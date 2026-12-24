module.exports = function (c) {
  c.addCollection("w", (col) => {
    const posts = col.getFilteredByGlob("src/posts/*");
    posts.forEach((p, i) => {
      p.data.title = p.data.title + "!";
      p.data.n = i;
      p.data.nul = null;
      p.data.und = undefined;
      p.data.when = new Date(Date.UTC(2020, 0, 1 + i));
      p.data.deep = { a: [1, { b: p.data.title }], d: new Date(0) };
      p.data.fromLayout = "callback" + i;
      p.data.global1 = "callback" + i;
      p.data.eleventyNavigation = { key: p.data.title, order: 9 - i };
    });
    return posts;
  });
  c.addShortcode("ctx", function () { return `${this.ctx?.title}|${this.page.url}`; });
  c.addFilter("ti", function (x) { return `${this.ctx?.title}/${x}`; });
  c.addFilter("js", (x) => JSON.stringify(x));
  return { dir: { input: "src" } };
};
