const kept = { x: 0 };
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; return 1; }, last: (d) => { d.m.s.x++; return d.got; } } };
