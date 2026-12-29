module.exports = function (c) {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
const all = new Set(), wm = new WeakMap(); let n = 0;
c.addFilter("seen", (o) => { const h = all.has(o); all.add(o); return String(h); });
c.addFilter("is", (a, b) => String(a === b));
c.addFilter("idx", (l, o) => l.indexOf(o) + "/" + l.includes(o));
c.addFilter("rev", (l) => [...l].reverse());
c.addFilter("flt", (l) => l.filter((o) => o.a > 1));
c.addFilter("nxt", (l, o) => { const i = l.findIndex((x) => x === o); return JSON.stringify(l[i + 1] ?? null); });
c.addFilter("js", (o) => JSON.stringify(o));
c.addFilter("ks", (o) => Object.keys(o).join());
c.addLiquidTag("slow", () => ({ parse(t) { this.v = t.args; }, async render(ctx) { const b = await ctx.get(["box"]); await new Promise((r) => setTimeout(r, 5)); b.seen = (b.seen ?? "") + this.v; return b.seen; } }));
return { dir: { input: "src" } };
};
