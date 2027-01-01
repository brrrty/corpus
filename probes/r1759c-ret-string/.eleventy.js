module.exports = function (c) {
  c.setTemplateFormats("html,md"); c.addFilter("sh", (s) => s + process.cwd());
  return { dir: { input: "src" } };
};
