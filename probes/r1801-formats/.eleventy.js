const hl = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  c.addPlugin(hl, { templateFormats: ["md"] });
  return { dir: { input: "src" } };
};
