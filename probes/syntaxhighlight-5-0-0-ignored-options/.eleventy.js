const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight, { languages: ["yaml"], errorOnInvalidLanguage: true, codeAttributes: { "data-c": "2" }, trim: false });
  return { dir: { input: "src" } };
};
