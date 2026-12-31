const kept = { n: 0 };
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; kept.n++; return 1; }, late: (d) => (d.collections.post || []).length + ":" + (d.m.s ? d.m.s.n : "") + ":" + d.got } };
