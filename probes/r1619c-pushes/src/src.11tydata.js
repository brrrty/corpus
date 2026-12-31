
module.exports = { eleventyComputed: { got: (d) => { d.l[0].tags = [...d.l[0].tags, "x"]; return 1; } } };
