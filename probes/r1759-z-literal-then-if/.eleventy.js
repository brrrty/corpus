module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(["md"]); if (process.cwd()) c.setTemplateFormats(["njk", "html"]);
  return { dir: { input: "src" } };
};
