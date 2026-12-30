module.exports = { eleventyComputed: { t: async (d) => { const l = d.collections.post; await null; for (const p of l) { p.data = { ...p.data, dk: 1 }; } return "x"; } } };
