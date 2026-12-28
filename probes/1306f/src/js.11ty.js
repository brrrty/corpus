exports.data = { pagination: { data: "list", size: 1, alias: "it" }, title: "own", keep: ["k"], layout: "l.njk", permalink: (d) => `/js/${d.it}/`,
  eleventyComputed: { title: (d) => `T ${d.it}`, ltitle: (d) => d.ltitle, keep: (d) => d.keep } };
exports.render = (d) => `[${d.title}][${d.keep}]`;
