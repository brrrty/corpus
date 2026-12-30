module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) { p.data.dk = 1; p.data = { ...p.data }; } return "x"; } } };
