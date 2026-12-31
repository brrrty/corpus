module.exports = { eleventyComputed: { got: (d) => { try { d.m.o.x = "new"; throw 1; } catch { } return d.m.o; } } };
