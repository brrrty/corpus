
module.exports = { eleventyComputed: { got: (d) => { d.m.s = { list: [1, { u: d.page.fileSlug }] }; return d.m.s.list.length; } } };
