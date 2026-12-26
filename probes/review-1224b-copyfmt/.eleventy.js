module.exports = function (c) {
  // css is listed, and no engine builds it.
  c.addTemplate("x.css", "virtual{}", {});
  c.addTemplate("y.css", "virtual{}", {});
  return { templateFormats: ["md", "css"], dir: { input: "src" } };
};
