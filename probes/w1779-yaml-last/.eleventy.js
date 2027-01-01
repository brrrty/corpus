const markdownIt = require("markdown-it");
const Prism = require("prismjs");
const load = require("prismjs/components/index.js");
const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  const md = markdownIt({ html: true });
  c.setLibrary("md", md);
  c.addPlugin(highlight);
  c.addFilter("hl", () => { if (!Prism.languages.yaml) load(["yaml"]); return "hl"; });
  return { dir: { input: "src" } };
};
