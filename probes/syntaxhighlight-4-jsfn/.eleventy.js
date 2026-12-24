const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight, { alwaysWrapLineHighlights: true, lineSeparator: "\n", preAttributes: { tabindex: 0 } });
  return { dir: { input: "src" } };
};
