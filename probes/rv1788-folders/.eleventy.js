module.exports = function (c) { let r = 0; c.addShortcode("n", () => String(++r));
  c.addTemplate("z/deep/m.md", "m {% n %}", {});
  c.addTemplate("top.md", "top {% n %}", {});
  c.addTemplate("b/x.njk", "x {% n %}", {});
  c.addTemplate("b/a.liquid", "a {% n %}", {});
  c.addTemplate("aa.html", "aa {% n %}", {});
  return { templateFormats: ["md", "njk", "liquid", "html", "11ty.js"], dir: { input: "src" } }; };
