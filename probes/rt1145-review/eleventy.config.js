module.exports = async function (c) {
  const { HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(HtmlBasePlugin);
  c.addTransform("mark", async function (content) {
    await new Promise((r) => setTimeout(r, 2));
    if (content.includes("BOOM")) throw new Error("boom");
    return content + `<!--t ${this.page.url} ${this.page.outputPath}-->`;
  });
  const early = c.getFilter("renderTransforms");
  c.addAsyncFilter("viaFilter", async function (s, base) {
    return await early.call(this, s, undefined, base);
  });
  c.addAsyncShortcode("viaShort", async function (s) {
    return await c.getFilter("renderTransforms").call(this, s, this.page, "https://e.com/");
  });
  return { dir: { input: "src" } };
};
