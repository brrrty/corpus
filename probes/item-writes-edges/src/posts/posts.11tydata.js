module.exports = { layout: "l.njk", eleventyComputed: {
  comp: (d) => `c:${d.title}:${d.n}`,
  late: (d) => `l:${d.title}:${d.n}:${d.collections.w ? d.collections.w.length : "none"}`,
} };
