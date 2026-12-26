module.exports = (c) => { c.addFilter("up", (l) => l.sort().join()); return { dir: { input: "src" } }; };
