let n = 0; const d = () => ++n;
module.exports = (c) => { c.addFilter("d", (x) => x + ":" + d()); c.addGlobalData("eleventyComputed", () => ({ r: () => d(), s: (data) => data.r + "-" + d() })); return { dir: { input: "src" } }; };
