module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats([]); c.addPassthroughCopy("src/img");
  return { dir: { input: "src" } };
};
