const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const markdownIt = require("markdown-it");
module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(highlight);
  eleventyConfig.setLibrary("md", markdownIt({ html: true }));
  return { dir: { input: "src" } };
};
