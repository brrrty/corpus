module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("fm.x", "---\ntitle: t\n---\nplain", {});
  c.addTemplate("lay.x", "plain", { layout: "l.njk", title: "T" });
  c.addTemplate("perm.x", "plain", { permalink: "/p/{{ title }}.html", title: "T" });
  c.addTemplate("nl.x", "a # b\n\n*c*\n", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
