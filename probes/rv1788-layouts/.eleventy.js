module.exports = function (c) { let r = 0; c.addShortcode("n", () => String(++r));
  c.addTemplate("_includes/v.njk", "[v {% n %}]{{ content | safe }}", {});
  c.addTemplate("m.md", "m {% n %}", { layout: "v.njk" });
  c.addTemplate("k.md", "k {% n %}", {});
  c.addTemplate("c.md", "c {% n %}", { layout: "l.njk" });
  c.addTemplate("b.md", "b {% n %}", { layout: "v.njk" });
  c.addTemplate("a1.md", "a1 {% n %}", {});
  return { templateFormats: ["md", "njk", "liquid", "html", "11ty.js"], dir: { input: "src" } }; };
