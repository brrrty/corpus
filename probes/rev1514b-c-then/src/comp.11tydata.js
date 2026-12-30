module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) { p.data = { ...p.data }; p.data.meta.n = 9; p.data.dk = 1; } return "x"; } } };
