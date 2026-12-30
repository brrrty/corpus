module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) { delete p.data; } return "x"; } } };
