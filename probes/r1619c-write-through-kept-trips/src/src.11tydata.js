const kept = { x: 0 };
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; return 1; }, mid: "{{ got }}", last: (d) => { d.m.s.x++; return d.mid; } } };
