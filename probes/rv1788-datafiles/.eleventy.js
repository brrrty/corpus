module.exports = function (c) { let r = 0; c.addShortcode("n", () => String(++r));
  c.addTemplate("d/m.md", "m {% n %} {{ who }}", {});
  c.addTemplate("z.md", "z {% n %}", {});
  c.addTemplate("d/c.md", "c {% n %} {{ who }}", {});
  c.addTemplate("b.md", "b {% n %}", {});
  return { templateFormats: ["md", "njk", "liquid", "html", "11ty.js"], dir: { input: "src" } }; };
