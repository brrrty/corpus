const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  c.addPlugin(highlight);
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  return { dir: { input: "src" } };
};
