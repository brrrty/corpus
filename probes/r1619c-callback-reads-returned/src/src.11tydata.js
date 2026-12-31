const kept = { n: 0 };
module.exports = { eleventyComputed: { got: (d) => { kept.n++; return kept; } } };
