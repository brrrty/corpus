module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let items, k;
c.addFilter("keep", (o) => { k ??= o; return ""; });
c.addCollection("x", (api) => { items = api.getAll(); return []; });
c.on("eleventy.after", () => require("fs").writeFileSync("_site/after.txt", items.map((p) => String(p.data.box.seen)).join() + "|" + k.seen));
};
