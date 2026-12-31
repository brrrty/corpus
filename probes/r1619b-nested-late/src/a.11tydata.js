module.exports = { eleventyComputed: { m: { n: (d) => d.collections.all.length }, got: (d) => { d.m.o.x = "new"; return 1; } } };
