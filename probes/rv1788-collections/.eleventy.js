module.exports = function (c) { let r = 0; c.addShortcode("n", () => String(++r));
  c.addTemplate("list.njk", "{% n %}{% for p in collections.t %} {{ p.url }}{% endfor %}", {});
  c.addTemplate("m.md", "m {% n %}", { tags: ["t"], date: "2020-01-02" });
  c.addTemplate("c.md", "c {% n %}", { tags: ["t"], date: "2020-01-02" });
  c.addTemplate("pg.njk", "{% n %} {{ i }}", { pagination: { data: "xs", size: 1, alias: "i" }, xs: [1,2], permalink: "pg/{{ i }}/" });
  c.addTemplate("b.md", "b {% n %}", { tags: ["t"], date: "2021-01-02" });
  return { templateFormats: ["md", "njk", "liquid", "html", "11ty.js"], dir: { input: "src" } }; };
