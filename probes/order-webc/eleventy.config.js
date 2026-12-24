module.exports = function (c) {
  c.addPlugin(require("@11ty/eleventy-plugin-webc"));
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
