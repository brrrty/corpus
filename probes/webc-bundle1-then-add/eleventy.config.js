// WebC's nested bundle 1.x, then the config's own `addBundle` of the same name.
module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy-plugin-webc"));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
};
