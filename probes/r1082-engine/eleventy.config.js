module.exports = function (c) {
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_alias: "ex" });
  c.setFrontMatterParsingOptions({ excerpt_separator: "~~", engines: { yaml: (s, o) => ({ raw: s, sep: o.excerpt_separator, exc: o.excerpt, layout: "base.njk", excerpt_separator: s.includes("own") ? "@@" : undefined }) } });
};
