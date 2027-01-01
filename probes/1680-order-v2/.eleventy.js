const bundle = require("@11ty/eleventy-plugin-bundle");
module.exports = (c) => {
  c.addFilter("a", (x) => x);
  c.addPlugin(bundle);
  c.addShortcode("b", () => "b");
  c.addPlugin((c2) => { c2.addShortcode("after", () => ""); });
};
