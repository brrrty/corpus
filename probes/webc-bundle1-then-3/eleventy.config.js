// WebC's nested bundle 1.x, then bundle 3.
module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy-plugin-webc"));
  c.addPlugin(require("@11ty/eleventy-plugin-bundle"));
};
