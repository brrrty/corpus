let n = 0; const d = () => Math.floor(Math.random() * 1e6);
module.exports = (c) => { c.addFilter("d", (x) => x + ":" + d()); c.addShortcode("ds", () => "s" + d()); c.addPairedShortcode("dp", (b) => b + "p" + d());
c.addAsyncFilter("da", async (x) => { await null; return x + ":" + d(); });
return { dir: { input: "src" } }; };
