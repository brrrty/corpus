module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) { p.data = { ...p.data, title: "new" }; } return "x"; } } };
