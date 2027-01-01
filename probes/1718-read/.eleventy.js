module.exports = function (c) {
  c.addTemplateFormats("r");
  c.addExtension("r", { read: false, compile: (s, p) => (d) => "R[" + s + "]" + p });
  c.addTemplate("v.r", "virt {{ page.url }}", {});
  c.addTemplate("w.r", "plain", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
