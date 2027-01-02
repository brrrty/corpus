module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy").RenderPlugin);
  c.addAsyncFilter("up", async (s) => String(s).toUpperCase());
  c.addAsyncShortcode("sc", async function (s) { return "<" + s + this.page.fileSlug + ">"; });
  return { dir: { input: "src" } };
};
