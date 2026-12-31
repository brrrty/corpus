let prev = null;
module.exports = { eleventyComputed: { got: (d) => { const p = prev; prev = d.m; if (p) p.k = "changed"; d.m.z = 1; return 1; } } };
