const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = function (c) {
  c.addPlugin((c) => c.addJavaScriptFunction("highlight", (a, b) => `<mine>${a}|${b}</mine>`));
  c.addPlugin(highlight);
  return { dir: { input: "src" } };
};
