class C { constructor() { this.x = 0; } }
const kept = new C();
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; kept.x++; return 1; } } };
