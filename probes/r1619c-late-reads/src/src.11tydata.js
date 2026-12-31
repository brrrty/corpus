const kept = { n: 0 };
module.exports = { eleventyComputed: { got: (d) => { if (!d.m) return 0; d.m.s = kept; kept.n++; return 1; }, late: (d) => (d.collections.post || []).map((p) => p.data.m.s && p.data.m.s.n).join("-") } };
