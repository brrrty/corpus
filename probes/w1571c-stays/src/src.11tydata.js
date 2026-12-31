const kept = { n: 1 };
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; d.m.o.x = 1; return 1; }, two: (d) => { d.m.o.y = 2; return d.got; }, mid: "{{ two }}", three: (d) => { d.m.o.z = 3; return d.two; }, m: { extra: (d) => d.three + 3 } } };
