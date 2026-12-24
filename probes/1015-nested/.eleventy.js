const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (c) {
  c.addPlugin((c) => { c.addPlugin(highlight); c.addFilter("highlight", (a, b) => `<mine>${a}|${b}</mine>`); });
  return { dir: { input: "src" } };
};
