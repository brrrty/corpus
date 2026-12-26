module.exports = function (c) {
  c.addTemplate("x.css", "x{}", {});
  return { templateFormats: ["md", "css"], dir: { input: "src" } };
};
