
module.exports = { eleventyComputed: { got: (d) => { d.m.s = { list: [1, { u: d.page.fileSlug }] }; delete d.m.k; return 2; }, two: (d) => (d.m.s ? d.m.s.list[1].u : "none") + d.got } };
