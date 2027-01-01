module.exports = function (c) { let r = 0; c.addShortcode("n", () => String(++r));
  c.addPlugin(function one(c) { c.addTemplate("m.md", "m {% n %}", {}); c.addTemplate("l.md", "l {% n %}", {}); });
  c.addTemplate("z.md", "z {% n %}", {});
  c.addPlugin(function two(c) { c.addTemplate("c.md", "c {% n %}", {}); });
  c.addTemplate("b.md", "b {% n %}", {});
  return { templateFormats: ["md", "njk", "liquid", "html", "11ty.js"], dir: { input: "src" } }; };
