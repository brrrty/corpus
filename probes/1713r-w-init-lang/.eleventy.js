const markdownIt = require("markdown-it"); const highlight = require("@11ty/eleventy-plugin-syntaxhighlight"); const Prism = require("prismjs"); const load = require("prismjs/components/");
module.exports = (c) => { c.addPlugin(highlight, { init({ Prism }) { Prism.languages.mine = Prism.languages.extend("javascript", { foo: /foo/ }); } });
  c.setLibrary("md", markdownIt({ html: true })); return { dir: { input: "src" } }; };
