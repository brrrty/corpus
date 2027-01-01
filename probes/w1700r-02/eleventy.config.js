module.exports = function (c) {
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("lists", function () { return Object.keys(this).includes("mine") + "" + ("mine" in { ...this }); });
  c.addFilter("drops", function () { return String(delete this.mine); });
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("ifNot", function (v) { if (!this.fmt) this.fmt = new Intl.NumberFormat("en-US"); return this.fmt.format(v); });
  c.addFilter("or", function (v) { this.opts = this.opts || { seen: [] }; this.opts.seen.push(v); return this.opts.seen.join("+"); });
  c.addFilter("nullish", function (v) { this.sum ??= new Map(); this.sum.set(v, 1); return this.sum.size; });
  c.addFilter("created", function (v) {
    const o = Object.create(this);
    o.label = v;
    return [Object.keys(o).join(), "label" in this].join("/");
  });
  c.addFilter("vars", function () { return [this.ctx.who, this.getVariables().who, this.page.url].join(); });
  c.addFilter("contents", function (items) { return items.map((i) => i.content.trim()).join(); });
  c.addNunjucksAsyncFilter("later", function (v, cb) {
    setTimeout(() => { this.late = (this.late || 0) + v; cb(null, this.late); }, 1);
  });
  c.addNunjucksShortcode("setsS", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  return { dir: { input: "src" } };
};
