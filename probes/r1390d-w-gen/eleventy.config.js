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
c.addLiquidTag("push", (e) => ({ parse(t, rest) { this.e = t.args; this.tpls = []; const s = e.parser.parseStream(rest).on("tag:endpush", () => s.stop()).on("template", (x) => this.tpls.push(x)); s.start(); }, *render(ctx, em) { const o = yield ctx.get(this.e.split(".")); ctx.push(o); yield this.liquid.renderer.renderTemplates(this.tpls, ctx, em); ctx.pop(); } }));c.addLiquidTag("top", () => ({ parse(t) { [this.k, this.v] = t.args.split(" "); }, render(ctx) { ctx.scopes[ctx.scopes.length - 1][this.k] = this.v; return ""; } }));
return { dir: { input: "src" } };
};
