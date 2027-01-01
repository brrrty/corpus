const markdownIt = require("markdown-it"); const highlight = require("@11ty/eleventy-plugin-syntaxhighlight"); const Prism = require("prismjs"); const load = require("prismjs/components/");
module.exports = (c) => { c.addPlugin(highlight); const md = markdownIt({ html: true }); c.setLibrary("md", md); c.addFilter("md", (s) => md.renderInline(s)); return { dir: { input: "src" } }; };
