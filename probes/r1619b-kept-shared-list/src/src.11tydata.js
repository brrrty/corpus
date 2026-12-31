const all = [];
module.exports = { eleventyComputed: { got: (d) => { all.push(d.page.fileSlug); d.m.all = all; return 1; } } };
