module.exports = (c) => { c.addPairedShortcode("block", (b, n) => `[${n}:${b}]`); c.addShortcode("layout", (n) => `L${n}`); return { dir: { input: "src" } }; };
