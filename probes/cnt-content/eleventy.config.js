let n = 0; const d = () => ++n;
module.exports = (c) => { c.addFilter("d", (x) => x + ":" + d()); c.addShortcode("ds", () => "s" + d()); c.addPairedShortcode("dp", (b) => b + "p" + d());
c.addAsyncFilter("da", async (x) => { await null; return x + ":" + d(); });
return { dir: { input: "src" } }; };
