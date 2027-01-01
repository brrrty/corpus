const markdownIt = require("markdown-it");
const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");

module.exports = (c) => {
  c.addPlugin(highlight);
  const md = markdownIt({ html: true });
  c.setLibrary("md", md);
  c.addFilter("md", (s) => md.render(s));
  c.addPairedShortcode("box", (s) => `<div>${md.render(s)}</div>`);
  c.addCollection("x", (api) => { md.render("```yaml\na: 1\n```\n"); return api.getAll(); });
  return { dir: { input: "src" } };
};
