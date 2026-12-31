const kept = { x: 0 };
module.exports = { eleventyComputed: { two: (d) => kept, got: (d) => { d.m.s = kept; return d.two.x; }, last: (d) => { d.m.s.x = 5; return d.got; } } };
