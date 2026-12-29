module.exports = function (c) {
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("upq", (l) => { l.sort(); return ""; });
  c.addFilter("setX", (o) => { o.x = "new"; return ""; });
  c.addFilter("mapSet", (m) => { m.set("k", "new"); return ""; });
  c.addFilter("mapGet", (m) => m.get("k"));
  c.addFilter("inMapSet", (o) => { o.map.set("k", "new"); return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("inSetYear", (o) => { o.when.setUTCFullYear(1999); return ""; });
  c.addFilter("year", (d) => d.getUTCFullYear());
  c.addFilter("ctxNums", function () { return this.ctx.nums.list.join(); });
  c.addFilter("ctxVia", function (k) { const { [k]: v } = this.ctx; return v.list.join(); });
  c.addFilter("lqCtx", function () { return this.context.getSync(["nums", "list"]).join(); });
  c.addAsyncFilter("actxNums", async function (x) { await null; return this.ctx.nums.list.join(); });
  c.addShortcode("scNums", function () { return this.ctx.nums.list.join(); });
  c.addShortcode("lateCtx", async function () { const t = this; await new Promise((r) => setTimeout(r, 5)); return t.ctx.nums.list.join(); });
  c.addPairedShortcode("pair", function (b) { return "[" + b + "]"; });
  c.addNunjucksGlobal("gnums", function () { return this.ctx.nums.list.join(); });
  c.addCollection("byKey", () => ({ one: [3, 1, 2], two: [5, 4] }));
  c.addCollection("rows", () => [{ t: "x", list: [3, 1, 2] }, { t: "y", list: [9, 8] }]);
  
  return { dir: { input: "src" } };
};
