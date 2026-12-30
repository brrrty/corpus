module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) { Object.defineProperty(p, "data", { value: { ...p.data, dk: 1 } }); } return "x"; } } };
