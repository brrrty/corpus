const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (c) {
  c.addPlugin(highlight);
  c.addPlugin((c) => c.addJavaScriptFunction("highlight", (a, b) => `<mine>${a}|${b}</mine>`));
  return { dir: { input: "src" } };
};
