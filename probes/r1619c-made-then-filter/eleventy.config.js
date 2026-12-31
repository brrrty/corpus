module.exports = (c) => { c.addFilter("bump", (v) => { globalThis.o.x++; return v; }); return { dir: { input: "src" } }; };
