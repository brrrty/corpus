module.exports = (c) => { c.addFilter("m", (l) => { l.push("new"); return "k"; }); c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join()); return { dir: { input: "src" } }; };
