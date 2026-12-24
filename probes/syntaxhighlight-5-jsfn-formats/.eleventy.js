const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight, { templateFormats: ["md"] });
  return { dir: { input: "src" } };
};
