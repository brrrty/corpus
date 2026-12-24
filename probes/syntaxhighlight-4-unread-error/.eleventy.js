const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight, { errorOnInvalidLanguage: false });
  return { dir: { input: "src" } };
};
