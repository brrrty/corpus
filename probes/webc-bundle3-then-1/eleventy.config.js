// Bundle 3, then WebC (which then doesn't add its own 1.x).
module.exports = async (c) => {
  c.addPlugin((await import("@11ty/eleventy-plugin-bundle")).default);
  c.addPlugin(require("@11ty/eleventy-plugin-webc"));
};
