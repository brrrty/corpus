module.exports = { eleventyComputed: { t: (d) => { const l = d.collections.post; const a = l[0].data; l[0].data = l[1].data; l[1].data = a; return "x"; } } };
