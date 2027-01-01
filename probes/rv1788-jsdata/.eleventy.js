module.exports = function (c) { let r = 0; c.addShortcode("n", () => String(++r));
  c.addTemplate("d/m.md", "m {% n %} {{ who }}", {});
  c.addTemplate("d/c.md", "c {% n %} {{ who }}", {});
  return { templateFormats: ["md", "njk", "liquid", "html", "11ty.js"], dir: { input: "src" } }; };
