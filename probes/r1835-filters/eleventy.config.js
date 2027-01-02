module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy").RenderPlugin);
  c.addFilter("up", (s) => String(s).toUpperCase());
  c.addShortcode("sc", function (s) { return "<" + s + this.page.fileSlug + ">"; });
  return { dir: { input: "src" } };
};
