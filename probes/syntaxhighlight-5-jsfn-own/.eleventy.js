const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addJavaScriptFunction("highlight", (a, b) => `<mine>${a}|${b}</mine>`);
  eleventyConfig.addPlugin(highlight);
  eleventyConfig.addPairedShortcode("highlight", (a, b) => `<mine>${a}|${b}</mine>`);
  return { dir: { input: "src" } };
};
