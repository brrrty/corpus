module.exports = { eleventyComputed: { got: (d) => { d.m.o.x = "new"; return 1; }, n: (d) => d.collections.all.length + d.m.o.x + d.got } };
