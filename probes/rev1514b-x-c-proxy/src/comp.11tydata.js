module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; for (const p of l) { p.data = new Proxy({ ...p.data }, { get: (t, k) => k === "dk" ? 1 : t[k] }); } return "x"; } } };
