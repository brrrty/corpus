const markdownIt = require("markdown-it");
const Prism = require("prismjs");
const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const load = require("prismjs/components/index.js");
module.exports = (c) => {
  c.addPlugin(highlight);
  const md = markdownIt({ html: true });
  c.setLibrary("md", md);
  c.addFilter("md", (s) => md.render(s));
  c.addFilter("own", () => { if (!Prism.languages.regex) load(["regex"]); return "own"; });
  return { dir: { input: "src" } };
};
