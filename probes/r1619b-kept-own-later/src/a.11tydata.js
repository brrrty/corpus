let kept;
module.exports = { eleventyComputed: { got: (d) => { kept = { x: 1 }; d.m.s = kept; return 1; }, two: (d) => { kept.x = 2; return d.got; } } };
