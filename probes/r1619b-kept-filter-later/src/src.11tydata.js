module.exports = { eleventyComputed: { got: (d) => { d.m.s = global.sharedOne; return 1; } } };
