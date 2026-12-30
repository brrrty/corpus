module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) { p.data = { ...p.data, dk: 1 }; } if (d.nope) return 1; return "x"; } } };
