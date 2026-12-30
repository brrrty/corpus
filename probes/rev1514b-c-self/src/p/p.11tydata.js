module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) if (p.inputPath === d.page.inputPath) p.data = { ...p.data, dk: 1 }; return "x"; } } };
