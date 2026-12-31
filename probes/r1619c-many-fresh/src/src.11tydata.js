
module.exports = { eleventyComputed: { got: (d) => { d.m.s = { list: [1, { u: d.page.fileSlug }] }; delete d.m.k; return d.m.s.list.length; }, two: (d) => d.m.s.list[1].u + d.got } };
