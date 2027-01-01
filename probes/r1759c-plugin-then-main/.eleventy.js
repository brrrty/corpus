module.exports = function (c) {
  c.addPlugin((p) => { p.setTemplateFormats(["html"]); }); c.setTemplateFormats(["md"]); c.addFilter("sh", (s) => s + process.cwd());
  return { dir: { input: "src" } };
};
