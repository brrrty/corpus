const markdownIt = require("markdown-it");
const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const Prism = require("prismjs");
const load = require("prismjs/components/");
load(["markdown"]); require("prismjs/components/prism-yaml");
module.exports = (c) => {
  c.addPlugin(highlight);
  const md = markdownIt({ html: true });
  c.setLibrary("md", md);
  c.addFilter("md", (s) => md.render(s));
  c.addPairedShortcode("box", (s) => `<div>${md.render(s)}</div>`);
  c.addFilter("hl", (s) => { if (!Prism.languages.yaml) load(["yaml"]); return Prism.highlight(s, Prism.languages.yaml, "yaml"); });
  return { dir: { input: "src" } };
};
