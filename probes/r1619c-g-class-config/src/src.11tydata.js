const kept = { d: new Date(0) };
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; return 1; } } };
