const kept = { n: 0 };
module.exports = { eleventyComputed: { got: (d) => { kept.n++; return kept; }, late: (d) => (d.collections.post || []).map((p) => p.data.got.n).join("-") } };
