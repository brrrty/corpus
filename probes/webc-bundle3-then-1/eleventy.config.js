// Bundle 3, then WebC (which then doesn't add its own 1.x).
module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy-plugin-bundle"));
  c.addPlugin(require("@11ty/eleventy-plugin-webc"));
};
