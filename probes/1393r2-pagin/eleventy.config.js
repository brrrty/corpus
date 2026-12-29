const path = require("path");
module.exports = function (c) {
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("sortPosts", (l) => { l.sort((a, b) => (a.data.title < b.data.title ? 1 : -1)); return ""; });
  c.addFilter("viaRequire", () => require(path.resolve("src/_data/site.js")).list.join());
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setK", (o) => { o.k = "x"; return ""; });
  c.addFilter("setDeep", (o) => { o.in.k = "x"; return ""; });
  c.addFilter("itemMine", (l) => l[0].data.mine.join());
  c.addFilter("sortItemMine", (l) => l[0].data.mine.sort().join());
  c.addShortcode("ctxMine", function () { return this.ctx.mine.join(); });
  c.addShortcode("ctxUp", function () { this.ctx.nums.list.sort(); return ""; });
  c.addGlobalData("conf", { list: [3, 1, 2] });
  c.addGlobalData("fn", () => ({ list: [3, 1, 2] }));
  c.addCollection("mypost", (api) => api.getFilteredByTag("post"));
  return { dir: { input: "src" } };
};
