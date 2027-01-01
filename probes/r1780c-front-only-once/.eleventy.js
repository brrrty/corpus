const markdownIt = require("markdown-it");
const Prism = require("prismjs");
const load = require("prismjs/components/index.js");
const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  load(["markdown"]);
  c.setLibrary("md", markdownIt({ html: true }));
  c.addPlugin(highlight);
  c.addFilter("hl", (code, lang) => { if (!Prism.languages[lang]) load(["yaml", "php", "twig"]); return Prism.highlight(code, Prism.languages[lang], lang); });
  return { dir: { input: "src" } };
};
