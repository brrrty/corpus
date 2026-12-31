module.exports = (c) => { c.addFilter("bump", (v) => { globalThis.keep.o.x++; return v; }); return { dir: { input: "src" } }; };
