const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (c) {
  c.addPlugin(highlight);
  return { dir: { input: "src" } };
};
