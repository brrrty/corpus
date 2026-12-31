const kept = { x: 0 }; globalThis.kept = kept;
module.exports = (c) => { c.addFilter("bump", (v) => { kept.x++; return v; }); return { dir: { input: "src" } }; };
