module.exports = function (c) {
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("ctxNumsSort", function () { this.ctx.nums.list.sort(); return ""; });
  c.addFilter("pushWith", (l, posts) => { l.push(9); return posts.length; });
  c.addFilter("retitle", (l) => { l[0].data.title = "x"; return ""; });
  c.addFilter("ownList", (l) => l[0].data.mine.sort().join());
  c.addFilter("showOwn", (l) => l[0].data.mine.join());
  c.addFilter("setDate", (d) => { d.setFullYear(1999); return ""; });
  c.addFilter("years", (l) => l.map((p) => p.date.getFullYear()).join());
  c.addFilter("nameIt", (o) => { o.name = "x"; return ""; });
  c.addFilter("nameFirst", (l) => { l[0].name = "x"; return ""; });
  return { dir: { input: "src" } };
};
