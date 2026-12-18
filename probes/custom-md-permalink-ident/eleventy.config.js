module.exports = function (eleventyConfig) {
  eleventyConfig.addExtension("vto", { key: "vto", compile: (c) => (d) => c });
  return { markdownTemplateEngine: "vto", dir: { input: "src" } };
};
