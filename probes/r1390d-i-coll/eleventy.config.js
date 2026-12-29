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
c.addCollection("x", (api) => api.getAll().filter((p) => p.data.objs).map((p) => p.data.objs[0]));c.addCollection("y", (api) => api.getAll().sort((a, b) => a.inputPath < b.inputPath ? -1 : 1).map((p) => p.data.box.in));
return { dir: { input: "src" } };
};
