class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
 c.addGlobalData("store", { p: "p", u: new Set(["x"]), list: [new Store(), 2] });
 c.addFilter("f", function (x) { const d = { ...this.ctx }; return x + d.title + typeof d.store; });
 c.addShortcode("s", function (x) { const { store, title } = this.ctx; return x + title + (store ? 1 : 0); });
 c.addPairedShortcode("ps", function (x, y) { return x + Object.keys(this.ctx).includes("store"); });
 c.addFilter("has", (v) => v ? "y" : "n"); c.addFilter("ty", (v) => typeof v); c.addFilter("id", (v) => v);
 c.addAsyncFilter("af", async (v, w) => w);
 return { dir: { input: "src" } };
};
