const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight, {
    alwaysWrapLineHighlights: true,
    lineSeparator: "\n",
    preAttributes: { tabindex: 0, class: "mine", "data-a": "b" },
    codeAttributes: { "data-lang": "x" },
    errorOnInvalidLanguage: false,
    languages: ["no-such-language"],
  });
  return { dir: { input: "src" } };
};
