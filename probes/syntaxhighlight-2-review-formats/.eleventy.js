const hl = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  c.addPlugin(hl, { templateFormats: "md" });
  c.addPairedNunjucksShortcode("highlight", (s, a) => `own ${a}: ${s.trim()}`);
  return { dir: { input: "src" } };
};
