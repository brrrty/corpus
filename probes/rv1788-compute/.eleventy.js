module.exports = function (c) { let r = 0; c.addShortcode("n", () => String(++r));
  let f = 0; c.addFilter("k", (s) => s + ++f);
  c.addTemplate("m.md", "{{ title }} {% n %}", { title: "m", permalink: "{{ 'm' | k }}/" });
  c.addTemplate("c.md", "{{ title }} {% n %}", { title: "c", permalink: "{{ 'c' | k }}/" });
  c.addTemplate("a0.njk", "{{ title }} {% n %}", { title: "a0", permalink: "{{ 'a0' | k }}/" });
  return { templateFormats: ["md", "njk", "liquid", "html", "11ty.js"], dir: { input: "src" } }; };
