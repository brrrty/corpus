module.exports = function (c) {
  c.addTemplate("y.css", "virtual{}", {});
  return { templateFormats: ["md", "css"], dir: { input: "src" } };
};
