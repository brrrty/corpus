const kept = { x: 1 };
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; d.m.t = kept; return 1; }, mid: "{{ got }}", last: (d) => { if (d.m.s) d.m.s.x = 2; return d.mid; } } };
