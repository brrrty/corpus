module.exports = { eleventyComputed: { got: (d) => { d.m.o.x = "new"; return 1; }, m: { extra: (d) => d.m.o.x + d.got } } };
