let n = 0;
module.exports = (c) => { c.addFilter("d", (x) => x + ":" + ++n); return { dir: { input: "src" } }; };
