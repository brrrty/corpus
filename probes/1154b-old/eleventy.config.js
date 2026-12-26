module.exports = (c) => {
  c.addLiquidTag("info", (l) => ({ parse(t, r) { this.o = [t.name, t.args, r.length]; }, async render(ctx) { return JSON.stringify([this.o, await this.liquid.evalValue("title | upcase", ctx)]); } }));
  c.addShortcode("me", function (...a) { return JSON.stringify([a, Object.keys(this)]) + this.page.url; });
  c.addPairedShortcode("pw", function (b, ...a) { return `<${b}|${JSON.stringify(a)}>`; });
  c.addFilter("w", function (x) { return x + (this.page ? this.page.url : "none"); });
  c.addFilter("af", async (x) => x + "!");
  return { pathPrefix: "/pre/" };
};
