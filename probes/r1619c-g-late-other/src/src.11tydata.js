
module.exports = { eleventyComputed: { got: (d) => { d.m.s = { n: d.page.fileSlug }; return 1; }, late: (d) => (d.collections.post || []).map((p) => p.data.m.s ? p.data.m.s.n : "-").join("") + d.got } };
