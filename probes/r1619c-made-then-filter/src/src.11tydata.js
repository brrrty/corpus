
module.exports = { eleventyComputed: { got: (d) => { const o = { x: 0 }; globalThis.o = o; d.m.s = o; return 1; } } };
