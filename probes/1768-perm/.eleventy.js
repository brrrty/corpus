module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("d/one.x", "1", { title: "T" });
  c.addTemplate("lay.x", "2", { title: "T", layout: "p.njk" });
  c.addTemplate("off.x", "3", { permalink: false });
  c.addTemplate("fn.x", "4", { title: "T", permalink: (d) => "/fn/" + d.title + "/{{ title }}.html" });
  c.addTemplate("comp.x", "5", { title: "T", eleventyComputed: { permalink: "/c/{{ title }}.html" } });
  c.addTemplate("compfn.x", "6", { title: "T", layout: "l.njk", eleventyComputed: { b: (d) => d.title + "{{ title }}", permalink: (d) => "/cf/" + d.title + ".html" } });
  c.addTemplate("dyn.x", "7", { title: "T", dynamicPermalink: false, permalink: "/dyn/{{ title }}.html" });
  c.addTemplate("slash.x", "8", { title: "T", permalink: "/sl/{{ title }}/" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
