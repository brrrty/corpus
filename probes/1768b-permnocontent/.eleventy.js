module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("op.x", "", { title: "D", templateEngineOverride: "njk", permalink: "/op/{{ title }}.html" });
  c.addTemplate("lay.x", "plain", { title: "D", templateEngineOverride: "njk", layout: "l.njk", permalink: "/lay/{{ title }}.html" });
  c.addTemplate("pg.x", "plain", { title: "D", templateEngineOverride: "njk", list: [1, 2], pagination: { data: "list", size: 1, alias: "i" }, permalink: "/pg/{{ i }}.html" });
  c.addTemplate("fn.x", "plain", { title: "D", templateEngineOverride: "njk", permalink: (d) => "/fn/{{ title }}.html" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
