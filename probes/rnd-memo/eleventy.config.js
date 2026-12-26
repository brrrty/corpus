let n = 0; const d = () => Math.floor(Math.random() * 1e6);
const m = new Map(); let t;
module.exports = (c) => { c.addFilter("id", (x) => { if (!m.has(x)) m.set(x, d()); return m.get(x); }); c.addFilter("once", (x) => (t ??= d())); c.addFilter("uniq", (x) => x + "-" + ++n + "-" + d()); return { dir: { input: "src" } }; };
