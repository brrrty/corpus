const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight, { languages: ["yaml"], errorOnInvalidLanguage: true, trim: false });
  return { dir: { input: "src" } };
};
