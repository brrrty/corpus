let n = 0;
module.exports = { eleventyComputed: { got: (d) => { d.m.o = { x: 0 }; globalThis.keep = d.m; return 1; } } };
