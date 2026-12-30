module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("rev", (l) => { l.reverse(); return "k"; });
  c.addFilter("srt", (l) => { l.sort(); return "k"; });
  c.addFilter("setK", (o) => { o.k = "x"; return "k"; });
  c.addFilter("setItem", (l) => { l[0].data.title = "x"; return "k"; });
  c.addFilter("pushTag", (l) => { l[0].data.mine.push("new"); return "k"; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return "k"; });
  c.addFilter("year", (d) => new Date(d).getUTCFullYear());
  c.addFilter("titles", (l) => l.map((p) => p.data.title || "-").join());
  c.addFilter("urls", (l) => l.map((p) => p.url).join());
  c.addFilter("lookCols", (l) => { const n = Object.keys(l[0].data.collections).length > 0; return n ? "y" : "n"; });
  c.addFilter("colsRev", (l) => { l[0].data.collections.post.reverse(); return "k"; });
  c.addShortcode("scPush", function (l) { l.push(9); return "k"; });
  c.addShortcode("ctxPush", function () { this.ctx.nums.list.push(9); return "k"; });
  c.addFilter("ap", async (l) => { l.push(9); return "k"; });
  c.addFilter("last9", (l) => l.join("-"));

  return { dir: { input: "src" } };
};
