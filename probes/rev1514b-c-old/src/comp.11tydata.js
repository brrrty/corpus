module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) { const o = p.data; p.data = { ...o }; o.dk = 1; } return "x"; } } };
