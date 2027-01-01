module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("p.x", "---\nq: 1\n---\n{{ item }}", { layout: "l.njk", title: "T", list: ["a", "b"], pagination: { data: "list", size: 1, alias: "item" }, permalink: (d) => "/pg/" + d.item + "/{{ title }}/" });
  c.addTemplate("q.x", "{{ item }}", { list: ["a", "b"], pagination: { data: "list", size: 1, alias: "item" } });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
