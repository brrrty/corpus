const kept = { n: 0 };
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; return 1; }, late: (d) => { const n = (d.collections.post || []).length; kept.n += n; return n + ":" + d.m.s.n; } } };
