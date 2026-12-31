module.exports = { eleventyComputed: { m: { extra: (d) => d.m.k + "!" }, got: (d) => { d.m.o.x = "new"; return d.m.extra; } } };
