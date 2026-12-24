const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight, { alwaysWrapLineHighlights: false, lineSeparator: "\n", preAttributes: { tabindex: 0 }, codeAttributes: { "data-lang": "x" }, trim: false, errorOnInvalidLanguage: false, languages: ["no-such-language"] });
  return { dir: { input: "src" } };
};
