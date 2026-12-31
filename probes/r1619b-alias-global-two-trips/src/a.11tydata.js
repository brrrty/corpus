module.exports = { eleventyComputed: { got: (d) => { d.m.s = d.site.o; return 1; }, mid: "{{ got }}", two: (d) => { d.m.s.x = "new"; return d.mid; } } };
