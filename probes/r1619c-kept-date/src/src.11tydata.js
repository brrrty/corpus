const kept = new Date(0);
module.exports = { eleventyComputed: { got: (d) => { d.m.s = kept; kept.setUTCFullYear(kept.getUTCFullYear() + 1); return 1; } } };
