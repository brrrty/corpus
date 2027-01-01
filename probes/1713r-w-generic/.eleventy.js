const markdownIt = require("markdown-it"); const highlight = require("@11ty/eleventy-plugin-syntaxhighlight"); const Prism = require("prismjs"); const load = require("prismjs/components/");
module.exports = (c) => { c.addPlugin(highlight); c.setLibrary("md", markdownIt({ html: true }));
  c.addFilter("code", (s, lang) => { if (!Prism.languages[lang]) load([lang]); return Prism.highlight(s, Prism.languages[lang], lang); }); return { dir: { input: "src" } }; };
