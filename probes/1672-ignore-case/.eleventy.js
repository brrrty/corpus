module.exports = function (eleventyConfig) {
  if (eleventyConfig.ignores) eleventyConfig.ignores.add("CHANGELOG.md");
  eleventyConfig.addPassthroughCopy("files");
};
