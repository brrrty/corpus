const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (c) {
  c.addPlugin(highlight);
  c.addGlobalData("eleventyComputed", { shown: function () { return this.highlight("yaml", "a: 1"); } });
  return { dir: { input: "src" } };
};
