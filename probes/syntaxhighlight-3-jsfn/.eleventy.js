const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight);
  eleventyConfig.addJavaScriptFunction("highlight", (a, b) => `<mine>${a}|${b}</mine>`);
  return { dir: { input: "src" } };
};
