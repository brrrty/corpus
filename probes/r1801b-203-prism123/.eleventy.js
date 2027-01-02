const hl = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  c.addPlugin(hl, {});
  return { dir: { input: "src" } };
};
