let n = 0; const d = () => ++n;
module.exports = (c) => { c.addFilter("d", (x) => x + ":" + d()); return { dir: { input: "src" } }; };
