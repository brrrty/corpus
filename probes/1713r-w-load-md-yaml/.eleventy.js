const markdownIt = require("markdown-it"); const highlight = require("@11ty/eleventy-plugin-syntaxhighlight"); const Prism = require("prismjs"); const load = require("prismjs/components/");
require("prismjs/components/prism-markdown"); require("prismjs/components/prism-yaml");
module.exports = (c) => { c.addPlugin(highlight); c.setLibrary("md", markdownIt({ html: true })); return { dir: { input: "src" } }; };
