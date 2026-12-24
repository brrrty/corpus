const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight, { languages: () => {}, errorOnInvalidLanguage: false, lineSeparator: "\n", trim: false });
  return { dir: { input: "src" } };
};
