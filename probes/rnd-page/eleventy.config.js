let n = 0; const d = () => Math.floor(Math.random() * 1e6);
module.exports = (c) => { c.addFilter("d", (x) => x + ":" + d()); return { dir: { input: "src" } }; };
