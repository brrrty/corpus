const kept = { x: 0 };
module.exports = { eleventyComputed: { two: (d) => kept, got: (d) => { d.m.s = kept; return d.two && 1; }, last: (d) => { if (d.m.s) d.m.s.x = 5; return d.got; } } };
