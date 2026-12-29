module.exports = (c) => { c.addFilter("m", (l) => { l.reverse(); return "k"; }); c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join()); return { dir: { input: "src" } }; };
