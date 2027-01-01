module.exports = function (c) {
  c.addPassthroughCopy("src/y.css");
  c.addTemplate("y.css", "virtual{}", {});
  return { templateFormats: ["md"], dir: { input: "src" } };
};
