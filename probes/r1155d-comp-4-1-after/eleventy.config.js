module.exports = function (c) {
c.addLiquidTag("set", () => ({ parse(t) { this.p = t.args.trim().split(" "); }, render(ctx) { const [o, k, v] = this.p; let x = ctx.getSync([o]); x[k] = v; return ""; } })); const get = () => String(Object.values(globalThis.K ?? {}).at(-1)); c.addFilter("kg", get); c.on("eleventy.after", () => require("fs").writeFileSync("_site/after.txt", get()));
return { dir: { input: "src" } };
};
