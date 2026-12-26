module.exports = (c) => {
  c.addLiquidTag("ret", (engine) => ({ parse(t) { this.a = t.args; }, async render(ctx) {
    return { und: undefined, nul: null, num: 7, zero: 0, arr: [1, 2], obj: { a: 1 }, bool: false }[this.a]; } }));
  c.addLiquidTag("emit", () => ({ render(ctx, em) { em.write(3); em.write(null); em.write([1, 2]); } }));
  c.addLiquidTag("info", () => ({ render(ctx) {
    const all = ctx.getAll(); const d = ctx.getSync(["page", "date"]);
    return JSON.stringify([d instanceof Date, d.getTime && d.toISOString(), typeof all.pkg, Array.isArray(ctx.getSync(["list"])), Object.keys(ctx.getSync(["page"])), Object.keys(all).sort(), ctx.scopes.length, "nope" in ctx.environments]); } }));
  c.addLiquidTag("tok", () => ({ parse(t, r) { this.o = [t.name, t.args, t.getText(), t.kind, t.file, t.begin, r.length, t.trimLeft]; }, render() { return JSON.stringify(this.o); } }));
  c.addLiquidTag("assign", () => ({ parse(t) { this.x = t.args; }, render() { return `(assign ${this.x})`; } }));
  c.addShortcode("dup", () => "shortcode"); c.addLiquidTag("dup", () => ({ render: () => "tag" }));
  c.addLiquidFilter("af", async function (x) { return x + this.page.url + this.eleventy.version; });
  c.addLiquidFilter("raw_ctx", function () { return Object.keys(this).join(); });
  c.addLiquidShortcode("me", function (...a) { return JSON.stringify([a, Object.keys(this), this.ctx.getSync(["title"])]); });
  c.addPairedLiquidShortcode("pw", function (b, ...a) { return `<${b}|${JSON.stringify(a)}>`; });
};
