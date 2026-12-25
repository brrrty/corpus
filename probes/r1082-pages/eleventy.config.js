module.exports = function (c) {
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_separator: "<!-- more -->", excerpt_alias: "ex" });
  c.addPreprocessor("up", "md", (data, content) => content.replace("PRE", "[pre " + data.ex + "]"));
  c.addTemplate("v.njk", "---\nex: front\nlayout: base.njk\n---\nV {{ 1 + 1 }}\n<!-- more -->\nrest {{ ex }}", { v: 1 });
  c.addTemplate("w.md", "W in\n<!-- more -->\nrest {{ ex }}", { ex: "virtual" });
};
