const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (c) {
  c.addPlugin(highlight, { trim: false, codeAttributes: { class: "x" } });
  return { dir: { input: "src" } };
};
