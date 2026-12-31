module.exports = (c) => { c.addFilter("bump", (v) => v + 1); return { dir: { input: "src" } }; };
