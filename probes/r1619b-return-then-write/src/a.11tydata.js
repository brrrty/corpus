module.exports = { eleventyComputed: { got: (d) => { d.m.o.x = "new"; return d.m.o; }, two: (d) => { d.m.o.x = "newer"; return d.got.x; } } };
