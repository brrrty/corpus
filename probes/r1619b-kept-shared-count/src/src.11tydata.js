const shared = { n: 0 };
module.exports = { eleventyComputed: { got: (d) => { d.m.s = shared; shared.n++; return 1; } } };
