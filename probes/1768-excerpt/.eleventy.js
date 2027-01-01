module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.setFrontMatterParsingOptions({ excerpt: true });
  c.addTemplate("e.x", "---\ntitle: t\n---\nintro\n---\nrest {{ page.excerpt }}", { layout: "l.njk" });
  c.addTemplate("crlf.x", "---\r\ntitle: t\r\n---\r\nrest\r\n", {});
  c.addTemplate("bad.x", "---\n: [ bad\n---\nrest\n", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
