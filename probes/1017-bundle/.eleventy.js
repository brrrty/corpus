module.exports = function (c) {
  c.addPlugin(require("@11ty/eleventy-plugin-bundle"));
  return { dir: { input: "src" } };
};
