module.exports = (c) => {
  c.addPlugin(c.resolvePlugin("@11ty/eleventy/html-base-plugin"));
  c.addTransform("w", function (content, out) {
    return `${content}{${typeof content}|${this.url}|${this.inputPath}|${typeof this.outputPath}|${typeof out}|${typeof this.baseHref}:${this.baseHref}|${this.page && this.page.fileSlug}}`;
  });
  c.addFilter("viaGet", async function (s, page) { return c.getFilter("renderTransforms").call(this, s, page); });
  c.addShortcode("sc", async function (s) { return c.getFilter("renderTransforms").call(this, s); });
  c.addFilter("num", (s) => 7);
  return { pathPrefix: "/blog/", dir: { input: "src" } };
};
