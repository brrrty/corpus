const markdownIt = require("markdown-it");
const Prism = require("prismjs");
const load = require("prismjs/components/index.js");
const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  load(["markdown"]);
  c.setLibrary("md", markdownIt({ html: true }));
  c.addPlugin(highlight);
  
  return { dir: { input: "src" } };
};
