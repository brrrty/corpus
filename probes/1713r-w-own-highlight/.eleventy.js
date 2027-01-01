const markdownIt = require("markdown-it"); const highlight = require("@11ty/eleventy-plugin-syntaxhighlight"); const Prism = require("prismjs"); const load = require("prismjs/components/");
module.exports = (c) => { c.addPlugin(highlight);
  c.setLibrary("md", markdownIt({ html: true, highlight: (s, l) => { if (!Prism.languages[l]) load([l]); return Prism.highlight(s, Prism.languages[l], l); } })); return { dir: { input: "src" } }; };
