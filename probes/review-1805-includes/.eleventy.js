module.exports = function (c) {
  c.addTemplate("_includes/y.css", "virtual{}", {});
  return { templateFormats: ["md", "css"], dir: { input: "src" } };
};
