module.exports = function (c) {
  c.addPassthroughCopy("src/assets");
  c.addTemplate("assets/y.css", "virtual{}", {});
  return { templateFormats: ["md", "css"], dir: { input: "src" } };
};
